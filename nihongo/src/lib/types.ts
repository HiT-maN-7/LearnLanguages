/** Shared between the browser and the API server (server/). Dates travel as ISO strings. */

/**
 * Kana: read (type romaji), listen, pick, twin.
 * Basic: meaning (Japanese → English), recall (English → Japanese), hear (audio → English), read (type the
 * word's romaji), build (arrange sentence tiles), particle (fill the blank), reading (kanji word → kana).
 */
export type QuizMode = 'read' | 'listen' | 'pick' | 'twin' | 'meaning' | 'recall' | 'hear' | 'build' | 'particle' | 'reading'

export interface CardDTO {
  id: string
  deck: string
  due: string
  stability: number
  difficulty: number
  elapsed_days: number
  scheduled_days: number
  learning_steps: number
  reps: number
  lapses: number
  state: number
  last_review: string | null
  added_at: string
}

export interface ReviewInput {
  cardId: string
  /** ts-fsrs Grade: 1 Again, 2 Hard, 3 Good, 4 Easy */
  grade: 1 | 2 | 3 | 4
  correct: boolean
  mode: QuizMode
  ms: number
  given: string
}

export interface ReviewDTO extends Omit<ReviewInput, 'grade'> {
  id: number
  rating: number
  at: string
}

export interface DayStat {
  /** YYYY-MM-DD, server-local */
  day: string
  count: number
  correct: number
}

export interface StatsDTO {
  streak: number
  bestStreak: number
  totalReviews: number
  totalCorrect: number
  days: DayStat[]
  /** Most-missed cards, worst first. */
  weakest: { cardId: string; misses: number; total: number }[]
}

export interface BackupDTO {
  version: 1
  exportedAt: string
  cards: CardDTO[]
  reviews: ReviewDTO[]
  settings: Record<string, unknown>
}

export interface LessonResultDTO {
  rowId: string
  /** Best first-try accuracy in the post-lesson quiz, 0..1. */
  best: number
  last: number
  attempts: number
  updatedAt: string
}

export interface EngineStatus {
  installed: boolean
  running: boolean
  starting: boolean
  version?: string
}

export interface UserDTO {
  id: number
  username: string
  displayName: string
  createdAt: string
}
