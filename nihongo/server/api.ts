import type { IncomingMessage, ServerResponse } from 'node:http'
import type { Pool, RowDataPacket } from 'mysql2/promise'
import { createEmptyCard, fsrs, type Card, type Grade } from 'ts-fsrs'
import type { BackupDTO, CardDTO, DayStat, LessonResultDTO, ReviewDTO, ReviewInput, StatsDTO, UserDTO } from '../src/lib/types.ts'
import {
  cookieHeader, createSession, hashPassword, sessionToken, touchSession, toUser, userForToken,
  validatePassword, validateUsername, verifyPassword,
} from './auth.ts'
import { getPool, type DbConfig } from './db.ts'

const scheduler = fsrs({ enable_fuzz: true, request_retention: 0.9 })

interface Ctx {
  db: Pool
  body: any
  query: URLSearchParams
  token: string | null
  setCookie: (token: string | null) => void
}
type PublicHandler = (ctx: Ctx) => Promise<unknown>
type UserHandler = (ctx: Ctx & { user: UserDTO; uid: number }) => Promise<unknown>

const fail = (status: number, message: string) => Object.assign(new Error(message), { status })

// ---------- row mapping ----------

const iso = (d: Date | null) => (d ? d.toISOString() : null)

function toDTO(r: RowDataPacket): CardDTO {
  return {
    id: r.id, deck: r.deck, due: iso(r.due)!, stability: r.stability, difficulty: r.difficulty,
    elapsed_days: r.elapsed_days, scheduled_days: r.scheduled_days, learning_steps: r.learning_steps,
    reps: r.reps, lapses: r.lapses, state: r.state, last_review: iso(r.last_review), added_at: iso(r.added_at)!,
  }
}

function toCard(r: RowDataPacket | CardDTO): Card {
  return {
    due: new Date(r.due), stability: r.stability, difficulty: r.difficulty, elapsed_days: r.elapsed_days,
    scheduled_days: r.scheduled_days, learning_steps: r.learning_steps, reps: r.reps, lapses: r.lapses,
    state: r.state, last_review: r.last_review ? new Date(r.last_review) : undefined,
  }
}

const CARD_COLS = 'id, deck, due, stability, difficulty, elapsed_days, scheduled_days, learning_steps, reps, lapses, state, last_review, added_at'

function cardValues(uid: number, id: string, deck: string, c: Card, addedAt: Date) {
  return [uid, id, deck, c.due, c.stability, c.difficulty, c.elapsed_days, c.scheduled_days, c.learning_steps,
    c.reps, c.lapses, c.state, c.last_review ?? null, addedAt]
}

const settingsRows = (uid: number, obj: Record<string, unknown>) => Object.entries(obj).map(([k, v]) => [uid, k, JSON.stringify(v)])

// ---------- stats helpers ----------

const pad = (n: number) => String(n).padStart(2, '0')
const dayKey = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

function streaks(days: Set<string>): { streak: number; best: number } {
  const d = new Date()
  if (!days.has(dayKey(d))) d.setDate(d.getDate() - 1)
  let streak = 0
  while (days.has(dayKey(d))) { streak++; d.setDate(d.getDate() - 1) }

  let best = 0, run = 0, prev: Date | null = null
  for (const k of [...days].sort()) {
    const [y, m, dd] = k.split('-').map(Number)
    const cur = new Date(y, m - 1, dd)
    run = prev && Math.round((+cur - +prev) / 86_400_000) === 1 ? run + 1 : 1
    best = Math.max(best, run)
    prev = cur
  }
  return { streak, best }
}

// ---------- public routes: accounts ----------

const publicRoutes: Record<string, PublicHandler> = {
  'POST /auth/register': async ({ db, body, setCookie }) => {
    const username = validateUsername(body.username)
    const password = validatePassword(body.password)
    const displayName = String(body.displayName ?? '').trim().slice(0, 48) || username
    const [exists] = await db.query<RowDataPacket[]>('SELECT id FROM users WHERE username = ?', [username])
    if (exists.length) throw fail(409, 'That username is taken. Sensei suggests something less common.')
    const [res] = await db.query('INSERT INTO users (username, display_name, password_hash, created_at) VALUES (?, ?, ?, ?)', [
      username, displayName, await hashPassword(password), new Date(),
    ])
    const id = (res as { insertId: number }).insertId
    setCookie(await createSession(db, id))
    const [rows] = await db.query<RowDataPacket[]>('SELECT * FROM users WHERE id = ?', [id])
    return toUser(rows[0])
  },

  'POST /auth/login': async ({ db, body, setCookie }) => {
    const username = String(body.username ?? '').trim().toLowerCase()
    const [rows] = await db.query<RowDataPacket[]>('SELECT * FROM users WHERE username = ?', [username])
    const ok = rows.length > 0 && (await verifyPassword(String(body.password ?? ''), rows[0].password_hash))
    if (!ok) {
      await new Promise(r => setTimeout(r, 400)) // slow down guessing a little
      throw fail(401, 'Wrong username or password.')
    }
    setCookie(await createSession(db, rows[0].id))
    return toUser(rows[0])
  },

  'POST /auth/logout': async ({ db, token, setCookie }) => {
    if (token) await db.query('DELETE FROM sessions WHERE token = ?', [token])
    setCookie(null)
    return { ok: true }
  },

  'GET /auth/me': async ({ db, token }) => {
    const user = await userForToken(db, token)
    if (!user) throw fail(401, 'Not logged in')
    await touchSession(db, token!)
    return user
  },

  'GET /health': async ({ db }) => {
    const [rows] = await db.query<RowDataPacket[]>('SELECT DATABASE() AS db, VERSION() AS version')
    return rows[0]
  },
}

// ---------- user routes: everything below only sees the logged-in user's rows ----------

const userRoutes: Record<string, UserHandler> = {
  'PUT /auth/password': async ({ db, body, uid, token }) => {
    const [rows] = await db.query<RowDataPacket[]>('SELECT password_hash FROM users WHERE id = ?', [uid])
    if (!(await verifyPassword(String(body.current ?? ''), rows[0].password_hash))) throw fail(400, 'Current password is wrong.')
    await db.query('UPDATE users SET password_hash = ? WHERE id = ?', [await hashPassword(validatePassword(body.next)), uid])
    // Log out every other device.
    await db.query('DELETE FROM sessions WHERE user_id = ? AND token <> ?', [uid, token])
    return { ok: true }
  },

  'PUT /auth/profile': async ({ db, body, uid }) => {
    const displayName = String(body.displayName ?? '').trim().slice(0, 48)
    if (!displayName) throw fail(400, 'Display name can\'t be empty.')
    await db.query('UPDATE users SET display_name = ? WHERE id = ?', [displayName, uid])
    const [rows] = await db.query<RowDataPacket[]>('SELECT * FROM users WHERE id = ?', [uid])
    return toUser(rows[0])
  },

  /** ?deck=hiragana for one deck; no deck = every deck. */
  'GET /cards': async ({ db, query, uid }) => {
    const deck = query.get('deck')
    const [rows] = await db.query<RowDataPacket[]>(
      `SELECT ${CARD_COLS} FROM cards WHERE user_id = ? ${deck ? 'AND deck = ?' : ''}`,
      deck ? [uid, deck] : [uid],
    )
    return rows.map(toDTO)
  },

  'POST /cards': async ({ db, body, uid }) => {
    const { ids, deck } = body as { ids: string[]; deck: string }
    if (!ids?.length) return { added: 0 }
    const now = new Date()
    const values = ids.map(id => cardValues(uid, id, deck, createEmptyCard(now), now))
    const [res] = await db.query(`INSERT IGNORE INTO cards (user_id, ${CARD_COLS}) VALUES ?`, [values])
    return { added: (res as { affectedRows: number }).affectedRows }
  },

  'GET /due': async ({ db, query, uid }) => {
    const limit = Math.min(Number(query.get('limit') ?? 25), 200)
    const deck = query.get('deck')
    // New cards first (so a fresh lesson gets drilled), then oldest-due.
    const [rows] = await db.query<RowDataPacket[]>(
      `SELECT ${CARD_COLS} FROM cards WHERE user_id = ? AND due <= ? ${deck ? 'AND deck = ?' : ''} ORDER BY (reps = 0) DESC, due ASC LIMIT ?`,
      deck ? [uid, new Date(), deck, limit] : [uid, new Date(), limit],
    )
    return rows.map(toDTO)
  },

  'POST /review': async ({ db, body, uid }) => {
    const r = body as ReviewInput
    const [rows] = await db.query<RowDataPacket[]>(`SELECT ${CARD_COLS} FROM cards WHERE user_id = ? AND id = ?`, [uid, r.cardId])
    if (!rows.length) throw fail(404, 'card not found')
    const now = new Date()
    const { card } = scheduler.next(toCard(rows[0]), now, r.grade as Grade)
    const conn = await db.getConnection()
    try {
      await conn.beginTransaction()
      await conn.query(
        `UPDATE cards SET due=?, stability=?, difficulty=?, elapsed_days=?, scheduled_days=?, learning_steps=?, reps=?, lapses=?, state=?, last_review=? WHERE user_id=? AND id=?`,
        [card.due, card.stability, card.difficulty, card.elapsed_days, card.scheduled_days, card.learning_steps, card.reps, card.lapses, card.state, card.last_review ?? now, uid, r.cardId],
      )
      await conn.query(
        'INSERT INTO reviews (user_id, card_id, rating, correct, mode, ms, given, at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        [uid, r.cardId, r.grade, r.correct, r.mode, Math.round(r.ms), String(r.given ?? '').slice(0, 64), now],
      )
      await conn.commit()
    } catch (e) {
      await conn.rollback()
      throw e
    } finally {
      conn.release()
    }
    return { due: card.due.toISOString(), scheduled_days: card.scheduled_days }
  },

  'GET /stats': async ({ db, uid }) => {
    const [rows] = await db.query<RowDataPacket[]>('SELECT at, correct FROM reviews WHERE user_id = ? ORDER BY at', [uid])
    const byDay = new Map<string, DayStat>()
    let totalCorrect = 0
    for (const r of rows) {
      const k = dayKey(r.at)
      const s = byDay.get(k) ?? { day: k, count: 0, correct: 0 }
      s.count++
      if (r.correct) { s.correct++; totalCorrect++ }
      byDay.set(k, s)
    }
    const { streak, best } = streaks(new Set(byDay.keys()))
    const [weak] = await db.query<RowDataPacket[]>(
      `SELECT card_id, SUM(correct = 0) AS misses, COUNT(*) AS total FROM reviews WHERE user_id = ?
       GROUP BY card_id HAVING misses > 0 ORDER BY misses / total DESC, misses DESC LIMIT 12`,
      [uid],
    )
    const stats: StatsDTO = {
      streak, bestStreak: best, totalReviews: rows.length, totalCorrect,
      days: [...byDay.values()],
      weakest: weak.map(w => ({ cardId: w.card_id, misses: Number(w.misses), total: Number(w.total) })),
    }
    return stats
  },

  'GET /lessons': async ({ db, uid }) => {
    const [rows] = await db.query<RowDataPacket[]>('SELECT row_id, best, last, attempts, updated_at FROM lesson_results WHERE user_id = ?', [uid])
    return rows.map((r): LessonResultDTO => ({ rowId: r.row_id, best: r.best, last: r.last, attempts: r.attempts, updatedAt: iso(r.updated_at)! }))
  },

  /** Score = share right on the first try in the quiz right after a lesson (0..1). Keeps the best. */
  'POST /lessons/result': async ({ db, body, uid }) => {
    const rowId = String(body.rowId ?? '').slice(0, 32)
    const score = Math.max(0, Math.min(1, Number(body.score)))
    if (!rowId || Number.isNaN(score)) throw fail(400, 'rowId and score required')
    await db.query(
      `INSERT INTO lesson_results (user_id, row_id, best, last, attempts, updated_at) VALUES (?, ?, ?, ?, 1, ?)
       ON DUPLICATE KEY UPDATE best = GREATEST(best, VALUES(best)), last = VALUES(last), attempts = attempts + 1, updated_at = VALUES(updated_at)`,
      [uid, rowId, score, score, new Date()],
    )
    const [rows] = await db.query<RowDataPacket[]>('SELECT best, attempts FROM lesson_results WHERE user_id = ? AND row_id = ?', [uid, rowId])
    return { rowId, best: rows[0].best, last: score, attempts: rows[0].attempts }
  },

  'GET /settings': async ({ db, uid }) => {
    const [rows] = await db.query<RowDataPacket[]>('SELECT k, v FROM settings WHERE user_id = ?', [uid])
    return Object.fromEntries(rows.map(r => [r.k, r.v]))
  },

  'PUT /settings': async ({ db, body, uid }) => {
    const rows = settingsRows(uid, body as Record<string, unknown>)
    if (rows.length) await db.query('INSERT INTO settings (user_id, k, v) VALUES ? ON DUPLICATE KEY UPDATE v = VALUES(v)', [rows])
    return { ok: true }
  },

  'GET /export': async ({ db, uid }) => {
    const [cards] = await db.query<RowDataPacket[]>(`SELECT ${CARD_COLS} FROM cards WHERE user_id = ?`, [uid])
    const [reviews] = await db.query<RowDataPacket[]>('SELECT * FROM reviews WHERE user_id = ? ORDER BY id', [uid])
    const [settings] = await db.query<RowDataPacket[]>('SELECT k, v FROM settings WHERE user_id = ?', [uid])
    const backup: BackupDTO = {
      version: 1,
      exportedAt: new Date().toISOString(),
      cards: cards.map(toDTO),
      reviews: reviews.map(r => ({ id: r.id, cardId: r.card_id, rating: r.rating, correct: !!r.correct, mode: r.mode, ms: r.ms, given: r.given, at: iso(r.at)! })),
      settings: Object.fromEntries(settings.map(r => [r.k, r.v])),
    }
    return backup
  },

  /** mode=replace wipes this account's progress first (restore a backup); mode=merge keeps existing cards. */
  'POST /import': async ({ db, body, query, uid }) => {
    const data = body as Pick<BackupDTO, 'cards' | 'reviews'> & { settings?: Record<string, unknown> }
    const replace = query.get('mode') === 'replace'
    const conn = await db.getConnection()
    try {
      await conn.beginTransaction()
      if (replace) {
        await conn.query('DELETE FROM reviews WHERE user_id = ?', [uid])
        await conn.query('DELETE FROM cards WHERE user_id = ?', [uid])
      }
      if (data.cards?.length) {
        await conn.query(`INSERT IGNORE INTO cards (user_id, ${CARD_COLS}) VALUES ?`, [
          data.cards.map(c => cardValues(uid, c.id, c.deck, toCard(c), new Date(c.added_at))),
        ])
      }
      if (data.reviews?.length) {
        await conn.query('INSERT INTO reviews (user_id, card_id, rating, correct, mode, ms, given, at) VALUES ?', [
          data.reviews.map((r: ReviewDTO) => [uid, r.cardId, r.rating, r.correct, r.mode, r.ms, r.given ?? '', new Date(r.at)]),
        ])
      }
      if (replace && data.settings) {
        const rows = settingsRows(uid, data.settings)
        if (rows.length) await conn.query('INSERT INTO settings (user_id, k, v) VALUES ? ON DUPLICATE KEY UPDATE v = VALUES(v)', [rows])
      }
      await conn.commit()
    } catch (e) {
      await conn.rollback()
      throw e
    } finally {
      conn.release()
    }
    return { cards: data.cards?.length ?? 0, reviews: data.reviews?.length ?? 0 }
  },

  'POST /reset': async ({ db, uid }) => {
    await db.query('DELETE FROM reviews WHERE user_id = ?', [uid])
    await db.query('DELETE FROM cards WHERE user_id = ?', [uid])
    await db.query('DELETE FROM lesson_results WHERE user_id = ?', [uid])
    await db.query("DELETE FROM settings WHERE user_id = ? AND k IN ('beginnerPassedAt', 'beginnerBest')", [uid])
    return { ok: true }
  },

  /** Progress saved before accounts existed (user_id 0). */
  'GET /legacy': async ({ db }) => {
    const [[c]] = await db.query<RowDataPacket[]>('SELECT COUNT(*) AS n FROM cards WHERE user_id = 0')
    const [[r]] = await db.query<RowDataPacket[]>('SELECT COUNT(*) AS n FROM reviews WHERE user_id = 0')
    return { cards: Number(c.n), reviews: Number(r.n) }
  },

  'POST /legacy/claim': async ({ db, uid }) => {
    const [c] = await db.query('UPDATE IGNORE cards SET user_id = ? WHERE user_id = 0', [uid])
    const [r] = await db.query('UPDATE reviews SET user_id = ? WHERE user_id = 0', [uid])
    return { cards: (c as { affectedRows: number }).affectedRows, reviews: (r as { affectedRows: number }).affectedRows }
  },
}

// ---------- connect-style middleware ----------

function readBody(req: IncomingMessage): Promise<unknown> {
  return new Promise((resolve, reject) => {
    let data = ''
    req.setEncoding('utf8')
    req.on('data', c => (data += c))
    req.on('end', () => {
      try { resolve(data ? JSON.parse(data) : {}) } catch (e) { reject(e) }
    })
    req.on('error', reject)
  })
}

export function apiMiddleware(cfg: DbConfig) {
  return async (req: IncomingMessage, res: ServerResponse, next: (err?: unknown) => void) => {
    const url = new URL(req.url ?? '/', 'http://local')
    const key = `${req.method} ${url.pathname}`
    const pub = publicRoutes[key]
    const priv = userRoutes[key]
    if (!pub && !priv) return next()
    res.setHeader('Content-Type', 'application/json; charset=utf-8')
    res.setHeader('Cache-Control', 'no-store')
    try {
      const db = await getPool(cfg)
      const body = req.method === 'GET' ? {} : await readBody(req)
      const token = sessionToken(req)
      const ctx: Ctx = { db, body, query: url.searchParams, token, setCookie: t => res.setHeader('Set-Cookie', cookieHeader(t)) }
      let out: unknown
      if (pub) out = await pub(ctx)
      else {
        const user = await userForToken(db, token)
        if (!user) throw fail(401, 'Not logged in')
        out = await priv!({ ...ctx, user, uid: user.id })
      }
      res.end(JSON.stringify(out))
    } catch (e) {
      const err = e as Error & { status?: number; code?: string }
      res.statusCode = err.status ?? 500
      res.end(JSON.stringify({ error: err.message, code: err.code }))
      if (!err.status || err.status >= 500) console.error('[api]', req.method, url.pathname, err.message)
    }
  }
}
