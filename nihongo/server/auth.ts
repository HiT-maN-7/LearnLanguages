import { randomBytes, scrypt as scryptCb, timingSafeEqual, type ScryptOptions } from 'node:crypto'
import type { IncomingMessage } from 'node:http'
import type { Pool, RowDataPacket } from 'mysql2/promise'
import type { UserDTO } from '../src/lib/types.ts'

const scrypt = (pw: string, salt: Buffer, len: number, opts: ScryptOptions) =>
  new Promise<Buffer>((resolve, reject) => scryptCb(pw, salt, len, opts, (err, key) => (err ? reject(err) : resolve(key))))

const N = 16384

/** Stored as "scrypt$N$salt$hash" (hex). Plain passwords never touch the database. */
export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16)
  const key = await scrypt(password, salt, 64, { N, r: 8, p: 1 })
  return `scrypt$${N}$${salt.toString('hex')}$${key.toString('hex')}`
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const [algo, n, saltHex, hashHex] = stored.split('$')
  if (algo !== 'scrypt' || !saltHex || !hashHex) return false
  const expected = Buffer.from(hashHex, 'hex')
  const key = await scrypt(password, Buffer.from(saltHex, 'hex'), expected.length, { N: Number(n), r: 8, p: 1 })
  return timingSafeEqual(key, expected)
}

export function validateUsername(u: unknown): string {
  const name = String(u ?? '').trim().toLowerCase()
  if (!/^[a-z0-9_.-]{3,32}$/.test(name)) {
    throw Object.assign(new Error('Usernames are 3–32 characters: letters, numbers, dot, dash or underscore.'), { status: 400 })
  }
  return name
}

export function validatePassword(p: unknown): string {
  const pw = String(p ?? '')
  if (pw.length < 6 || pw.length > 200) throw Object.assign(new Error('Passwords need at least 6 characters.'), { status: 400 })
  return pw
}

// ---------- sessions ----------

export const SESSION_COOKIE = 'nihongo_session'
const SESSION_DAYS = 30

export function cookieHeader(token: string | null): string {
  // Not "Secure": this runs over plain http on localhost / your Wi-Fi.
  return token
    ? `${SESSION_COOKIE}=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${SESSION_DAYS * 86400}`
    : `${SESSION_COOKIE}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0`
}

export function sessionToken(req: IncomingMessage): string | null {
  const raw = req.headers.cookie ?? ''
  for (const part of raw.split(';')) {
    const [k, v] = part.trim().split('=')
    if (k === SESSION_COOKIE && /^[0-9a-f]{64}$/.test(v ?? '')) return v
  }
  return null
}

export async function createSession(db: Pool, userId: number): Promise<string> {
  const token = randomBytes(32).toString('hex')
  const now = new Date()
  await db.query('INSERT INTO sessions (token, user_id, created_at, expires_at) VALUES (?, ?, ?, ?)', [
    token, userId, now, new Date(+now + SESSION_DAYS * 86_400_000),
  ])
  // Housekeeping: drop expired sessions.
  await db.query('DELETE FROM sessions WHERE expires_at < ?', [now])
  return token
}

export const toUser = (r: RowDataPacket): UserDTO => ({
  id: r.id,
  username: r.username,
  displayName: r.display_name,
  createdAt: new Date(r.created_at).toISOString(),
})

export async function userForToken(db: Pool, token: string | null): Promise<UserDTO | null> {
  if (!token) return null
  const [rows] = await db.query<RowDataPacket[]>(
    'SELECT u.* FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token = ? AND s.expires_at > ?',
    [token, new Date()],
  )
  return rows.length ? toUser(rows[0]) : null
}

/** Keep active users logged in: each visit pushes the expiry out again. */
export async function touchSession(db: Pool, token: string) {
  await db.query('UPDATE sessions SET expires_at = ? WHERE token = ?', [new Date(Date.now() + SESSION_DAYS * 86_400_000), token])
}
