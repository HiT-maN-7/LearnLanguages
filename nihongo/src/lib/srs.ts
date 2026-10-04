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

/** [fast, slow] answer times per mode: typing is slower than clicking, building a sentence slower still. */
const SPEED: Record<QuizMode, [number, number]> = {
  read: [2500, 8000], listen: [1500, 6000], pick: [1500, 6000], twin: [1500, 6000],
  meaning: [2500, 9000], recall: [2500, 9000], hear: [3000, 10000], reading: [2500, 9000], particle: [3000, 10000], build: [7000, 25000],
}

/**
 * Fast + correct → Easy, slow + correct → Hard. `extraMs` stretches both limits for long answers
 * (typing "yoroshiku onegaishimasu" takes longer than "a").
 */
export function ratingFor(correct: boolean, ms: number, mode: QuizMode, reps: number, extraMs = 0): Grade {
  if (!correct) return Rating.Again
  const [fast, slow] = SPEED[mode].map(t => t + extraMs)
  if (ms > slow) return Rating.Hard
  if (ms < fast && reps >= 2) return Rating.Easy
  return Rating.Good
}
