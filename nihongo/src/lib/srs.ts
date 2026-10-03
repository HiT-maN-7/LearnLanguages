import { Rating, type Grade } from 'ts-fsrs'
import { api, invalidate } from './api'
import type { QuizMode, ReviewInput } from './types'

// Scheduling itself runs on the server (server/api.ts) so MySQL is the single source of truth.

export async function addCards(ids: string[], deck: string) {
  await api.addCards(ids, deck)
  invalidate()
}

export async function gradeCard(r: ReviewInput) {
  await api.review(r)
  invalidate()
}

/** Fast + correct → Easy, slow + correct → Hard. Thresholds are per mode since typing is slower than clicking. */
export function ratingFor(correct: boolean, ms: number, mode: QuizMode, reps: number): Grade {
  if (!correct) return Rating.Again
  const fast = mode === 'read' ? 2500 : 1500
  const slow = mode === 'read' ? 8000 : 6000
  if (ms > slow) return Rating.Hard
  if (ms < fast && reps >= 2) return Rating.Easy
  return Rating.Good
}
