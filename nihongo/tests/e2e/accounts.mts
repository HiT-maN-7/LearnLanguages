// Throwaway test accounts: "e2e" + 8 digits, never anything else. Every account a run makes is written to
// .accounts.json first, and only accounts in that file (or named on the command line) are ever deleted.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import mysql, { type Connection, type ResultSetHeader, type RowDataPacket } from 'mysql2/promise'
import { loadEnv } from 'vite'

const LEDGER = fileURLToPath(new URL('.accounts.json', import.meta.url))
export const TEST_ACCOUNT = /^e2e[0-9]{8}$/
/** Children first; `users` goes last. */
const TABLES = ['sessions', 'cards', 'reviews', 'settings', 'lesson_results'] as const

export const readLedger = (): string[] => (existsSync(LEDGER) ? (JSON.parse(readFileSync(LEDGER, 'utf8')) as string[]) : [])
const writeLedger = (names: string[]) => writeFileSync(LEDGER, JSON.stringify([...new Set(names)], null, 1) + '\n')

/** Same database settings as vite.config.ts. Run from the nihongo folder. */
export function connect(): Promise<Connection> {
  const env = loadEnv('development', process.cwd(), 'DB_')
  return mysql.createConnection({
    host: env.DB_HOST || '127.0.0.1',
    port: Number(env.DB_PORT || 3306),
    user: env.DB_USER || 'root',
    password: env.DB_PASSWORD || '',
    database: env.DB_NAME || 'nihongo',
  })
}

export interface TestAccount { id: number; username: string; createdAt: Date; cards: number }

/** Every account in the database whose name is exactly e2e + 8 digits, whoever made it. */
export async function listTestAccounts(db: Connection): Promise<TestAccount[]> {
  const [rows] = await db.query<RowDataPacket[]>(
    `SELECT u.id, u.username, u.created_at, (SELECT COUNT(*) FROM cards c WHERE c.user_id = u.id) AS cards
     FROM users u WHERE u.username LIKE 'e2e%' ORDER BY u.id`,
  )
  return rows
    .filter(r => TEST_ACCOUNT.test(r.username))
    .map(r => ({ id: r.id, username: r.username, createdAt: r.created_at, cards: Number(r.cards) }))
}

/** A free username, noted in the ledger before the account exists, so a crash can't leave one untracked. */
export async function reserveUsername(db: Connection): Promise<string> {
  for (;;) {
    const name = 'e2e' + String(Math.floor(Math.random() * 1e8)).padStart(8, '0')
    const [rows] = await db.query<RowDataPacket[]>('SELECT id FROM users WHERE username = ?', [name])
    if (rows.length) continue
    writeLedger([...readLedger(), name])
    return name
  }
}

/** Deletes these accounts and all their rows. Refuses any name that isn't exactly e2e + 8 digits. */
export async function deleteAccounts(db: Connection, usernames: string[]): Promise<{ username: string; rows: number }[]> {
  const bad = usernames.filter(n => !TEST_ACCOUNT.test(n))
  if (bad.length) throw new Error(`Not test accounts, refusing to delete anything: ${bad.join(', ')}`)
  const done: { username: string; rows: number }[] = []
  for (const username of usernames) {
    const [found] = await db.query<RowDataPacket[]>('SELECT id, username FROM users WHERE username = ?', [username])
    const user = found.find(r => r.username === username)
    if (user) {
      let rows = 0
      await db.beginTransaction()
      try {
        for (const t of TABLES) {
          const [r] = await db.query<ResultSetHeader>(`DELETE FROM ${t} WHERE user_id = ?`, [user.id])
          rows += r.affectedRows
        }
        const [r] = await db.query<ResultSetHeader>('DELETE FROM users WHERE id = ? AND username = ?', [user.id, username])
        rows += r.affectedRows
        await db.commit()
      } catch (e) {
        await db.rollback()
        throw e
      }
      done.push({ username, rows })
    }
    writeLedger(readLedger().filter(n => n !== username))
  }
  return done
}
