import mysql, { type Pool, type RowDataPacket } from 'mysql2/promise'

export interface DbConfig {
  host: string
  port: number
  user: string
  password: string
  database: string
}

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS cards (
    id             VARCHAR(64)  NOT NULL PRIMARY KEY,
    deck           VARCHAR(32)  NOT NULL,
    due            DATETIME(3)  NOT NULL,
    stability      DOUBLE       NOT NULL,
    difficulty     DOUBLE       NOT NULL,
    elapsed_days   INT          NOT NULL,
    scheduled_days INT          NOT NULL,
    learning_steps INT          NOT NULL,
    reps           INT          NOT NULL,
    lapses         INT          NOT NULL,
    state          TINYINT      NOT NULL,
    last_review    DATETIME(3)  NULL,
    added_at       DATETIME(3)  NOT NULL,
    INDEX idx_deck_due (deck, due)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin`,
  `CREATE TABLE IF NOT EXISTS reviews (
    id       BIGINT       NOT NULL AUTO_INCREMENT PRIMARY KEY,
    card_id  VARCHAR(64)  NOT NULL,
    rating   TINYINT      NOT NULL,
    correct  BOOLEAN      NOT NULL,
    mode     VARCHAR(16)  NOT NULL,
    ms       INT          NOT NULL,
    given    VARCHAR(64)  NOT NULL DEFAULT '',
    at       DATETIME(3)  NOT NULL,
    INDEX idx_card (card_id),
    INDEX idx_at (at)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin`,
  `CREATE TABLE IF NOT EXISTS settings (
    k  VARCHAR(64) NOT NULL PRIMARY KEY,
    v  JSON        NOT NULL
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
]

/**
 * v2: accounts. Adds users + sessions, and scopes cards/reviews/settings by user_id.
 * Rows that predate accounts get user_id 0 and can be claimed by an account (POST /legacy/claim).
 * Each step checks first, so this is safe to run on every start.
 */
async function migrateAccounts(p: Pool) {
  const hasColumn = async (table: string, col: string) => {
    const [r] = await p.query<RowDataPacket[]>(
      'SELECT COUNT(*) AS n FROM information_schema.columns WHERE table_schema = DATABASE() AND table_name = ? AND column_name = ?',
      [table, col],
    )
    return Number(r[0].n) > 0
  }
  await p.query(`CREATE TABLE IF NOT EXISTS users (
    id            INT          NOT NULL AUTO_INCREMENT PRIMARY KEY,
    username      VARCHAR(32)  NOT NULL UNIQUE,
    display_name  VARCHAR(48)  NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at    DATETIME(3)  NOT NULL
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin`)
  await p.query(`CREATE TABLE IF NOT EXISTS sessions (
    token      CHAR(64)    NOT NULL PRIMARY KEY,
    user_id    INT         NOT NULL,
    created_at DATETIME(3) NOT NULL,
    expires_at DATETIME(3) NOT NULL,
    INDEX idx_user (user_id)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`)
  if (!(await hasColumn('cards', 'user_id'))) {
    await p.query(`ALTER TABLE cards ADD COLUMN user_id INT NOT NULL DEFAULT 0 FIRST,
      DROP PRIMARY KEY, ADD PRIMARY KEY (user_id, id),
      DROP INDEX idx_deck_due, ADD INDEX idx_user_deck_due (user_id, deck, due)`)
  }
  if (!(await hasColumn('reviews', 'user_id'))) {
    await p.query(`ALTER TABLE reviews ADD COLUMN user_id INT NOT NULL DEFAULT 0 AFTER id,
      ADD INDEX idx_user_at (user_id, at), ADD INDEX idx_user_card (user_id, card_id)`)
  }
  // v3: best quiz score per lesson, so lessons can be retried until they're perfect.
  await p.query(`CREATE TABLE IF NOT EXISTS lesson_results (
    user_id    INT          NOT NULL,
    row_id     VARCHAR(32)  NOT NULL,
    best       DOUBLE       NOT NULL,
    last       DOUBLE       NOT NULL,
    attempts   INT          NOT NULL,
    updated_at DATETIME(3)  NOT NULL,
    PRIMARY KEY (user_id, row_id)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin`)
  if (!(await hasColumn('settings', 'user_id'))) {
    await p.query('ALTER TABLE settings ADD COLUMN user_id INT NOT NULL DEFAULT 0 FIRST, DROP PRIMARY KEY, ADD PRIMARY KEY (user_id, k)')
  }
}

let pool: Promise<Pool> | null = null

/**
 * Creates the app's own database (only that one) on first use, then a pool scoped to it.
 * utf8mb4_bin collation matters: kana ids like "hira:は" and "hira:ば" must not compare equal.
 */
export function getPool(cfg: DbConfig): Promise<Pool> {
  pool ??= (async () => {
    if (!/^[A-Za-z0-9_]+$/.test(cfg.database)) throw new Error(`Invalid DB_NAME "${cfg.database}"`)
    const bootstrap = await mysql.createConnection({ host: cfg.host, port: cfg.port, user: cfg.user, password: cfg.password })
    await bootstrap.query(`CREATE DATABASE IF NOT EXISTS \`${cfg.database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_bin`)
    await bootstrap.end()

    const p = mysql.createPool({
      ...cfg,
      connectionLimit: 5,
      timezone: 'Z',
      dateStrings: false,
      charset: 'utf8mb4',
    })
    for (const sql of SCHEMA) await p.query(sql)
    await migrateAccounts(p)
    return p
  })().catch(e => {
    pool = null
    throw e
  })
  return pool
}
