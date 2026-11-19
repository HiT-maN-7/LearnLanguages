import { BASIC_LESSONS, basicItem, basicLesson, itemAudio, itemJp, itemMeaning, itemRomaji, unitOf, type BasicItem } from './basic'
import { ALL_ROWS, kanaById, rowOf, type Kana } from './kana'

/**
 * One registry over every level, so reviews, Home and Stats can treat a kana, a word, a sentence
 * and a kanji the same way. Card ids tell them apart: "hira:あ", "w:watashi", "s:u1-wa-1", "kj:日".
 */
export type StudyItem = { type: 'kana'; id: string; kana: Kana } | BasicItem

export function studyItem(id: string): StudyItem | undefined {
  const k = kanaById(id)
  return k ? { type: 'kana', id, kana: k } : basicItem(id)
}

export type Level = 'beginner' | 'basic' | 'intermediate'

export interface LessonRef {
  id: string
  title: string
  level: Level
  ids: string[]
}

export const ALL_LESSONS: LessonRef[] = [
  ...ALL_ROWS.map((r): LessonRef => ({ id: r.id, title: r.title, level: 'beginner', ids: r.kana.map(k => k.id) })),
  ...BASIC_LESSONS.map((l): LessonRef => ({ id: l.id, title: l.title, level: unitOf(l.unit)!.level, ids: l.items.map(i => i.id) })),
]
const lessonMap = new Map(ALL_LESSONS.map(l => [l.id, l]))
const lessonOfItem = new Map(ALL_LESSONS.flatMap(l => l.ids.map(id => [id, l.id] as const)))

export const lessonRef = (id: string) => lessonMap.get(id)
export const lessonOfCard = (cardId: string) => lessonOfItem.get(cardId)
export const isBasicLesson = (id: string) => !!basicLesson(id)
export const deckOf = (lessonId: string) => rowOf(lessonId)?.deck ?? lessonMap.get(lessonId)?.level ?? 'basic'

/** Everything an item can play, for preloading. */
export function audioFor(i: StudyItem): string[] {
  if (i.type !== 'kana') return itemAudio(i)
  const k = i.kana
  return [k.kana, ...(k.confusables ?? []), ...(k.example ? [k.example.kana] : [])]
}

/** Display bits for lists: the Japanese, its romaji, and what it means. */
export function itemLabel(i: StudyItem): { jp: string; romaji: string; meaning: string } {
  if (i.type === 'kana') return { jp: i.kana.kana, romaji: i.kana.romaji, meaning: i.kana.meaning ?? '' }
  return { jp: itemJp(i), romaji: itemRomaji(i), meaning: itemMeaning(i) }
}
