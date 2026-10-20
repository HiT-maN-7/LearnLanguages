import { toRomaji } from '../../lib/romaji'
import type { BasicItem, BasicLesson, Part, Sentence, Unit } from './types'
import { UNIT1 } from './unit1'
import { UNIT2 } from './unit2'
import { UNIT3 } from './unit3'
import { UNIT4 } from './unit4'
import { UNIT5 } from './unit5'
import { UNIT6 } from './unit6'
import { UNIT7 } from './unit7'
import { UNIT8 } from './unit8'

export type * from './types'

export const UNITS: Unit[] = [UNIT1, UNIT2, UNIT3, UNIT4, UNIT5, UNIT6, UNIT7, UNIT8]
export const BASIC_LESSONS: BasicLesson[] = UNITS.flatMap(u => u.lessons)

/** Units still to be written, in order. The first one is teased on Home as "coming next". */
// All of Basic (N5) is written. Add entries here to tease the next unit on Home.
export const PLANNED_UNITS: { title: string; blurb: string }[] = []
export const COMING_NEXT: { title: string; blurb: string } | undefined = PLANNED_UNITS[0]
/** Basic modules on the journey map: the real units, then the next two planned ones. */
export const BASIC_ROADMAP = [
  ...UNITS.map(u => ({ label: `Unit ${u.n}: ${u.title}`, unit: u.id })),
  ...PLANNED_UNITS.slice(0, 2).map(p => ({ label: p.title, unit: '' })),
]
export const BASIC_ITEMS: BasicItem[] = BASIC_LESSONS.flatMap(l => l.items)

const itemById = new Map(BASIC_ITEMS.map(i => [i.id, i]))
const lessonById = new Map(BASIC_LESSONS.map(l => [l.id, l]))
const unitById = new Map(UNITS.map(u => [u.id, u]))

export const basicItem = (id: string) => itemById.get(id)
export const basicLesson = (id: string) => lessonById.get(id)
export const unitOf = (id: string) => unitById.get(id)
export const unitTestId = (u: Unit) => `${u.id}-test`

export const KIND_LABEL = { vocab: 'Vocabulary', grammar: 'Grammar', kanji: 'Kanji' } as const

// ---------- sentences ----------

const PUNCT = /[、。？]/g

/** Kana text with final punctuation: the audio key, and what quizzes compare against. */
export function sentenceKana(s: Sentence): string {
  const t = s.parts.map(p => p.jp).join('')
  return /[。？…]$/.test(t) ? t : t + (s.end ?? '。')
}

/** What the voice reads: kanji where it helps the pitch, and a real question mark for questions. */
export function sentenceTts(s: Sentence): string {
  const t = s.parts.map(p => p.written ?? p.jp).join('')
  if (/[。？…]$/.test(t)) return t
  if (s.end === '…') return t + '…'
  return s.end === '？' || s.parts.at(-1)?.jp === 'か' ? t + '？' : t + '。'
}

export function partRomaji(p: Part): string {
  const r = p.romaji ?? toRomaji(p.jp.replace(PUNCT, ''))
  return p.jp.endsWith('、') ? r + ',' : p.jp.endsWith('。') ? r + '.' : r
}

export const sentenceRomaji = (s: Sentence) => s.parts.map(partRomaji).join(' ') + (s.end === '？' ? '?' : s.end === '…' ? '…' : '')

/** Tiles for the sentence builder: each part without its trailing comma. */
export const tileText = (p: Part) => p.jp.replace(/[、。]$/, '')

/** Every tile sequence that counts as correct: the extra word orders × the interchangeable particles. */
export function acceptedTiles(s: Sentence): string[][] {
  const orders = [s.parts.map((_, i) => i), ...(s.orders ?? [])]
  return orders.flatMap(order =>
    order.reduce<string[][]>((seqs, i) => {
      const p = s.parts[i]
      return seqs.flatMap(seq => [tileText(p), ...(p.alt ?? [])].map(t => [...seq, t]))
    }, [[]]))
}

// ---------- what to say and show for any basic item ----------

/** The audio key(s) an item plays. */
export function itemAudio(i: BasicItem): string[] {
  if (i.type === 'word') return [i.kana]
  if (i.type === 'sentence') return [sentenceKana(i)]
  return i.words.map(w => w.kana)
}

/** Short Japanese label (lists, stats, missed-items grids). */
export function itemJp(i: BasicItem): string {
  return i.type === 'word' ? i.kana : i.type === 'kanji' ? i.char : sentenceKana(i)
}

export function itemMeaning(i: BasicItem): string {
  return i.type === 'sentence' ? i.en : i.meaning
}

export function itemRomaji(i: BasicItem): string {
  if (i.type === 'word') return i.romaji
  if (i.type === 'sentence') return sentenceRomaji(i)
  return i.readings.map(r => toRomaji(r.kana)).join(' / ')
}

/** Particles taught so far: a particle counts once its lesson has been started. */
export const PARTICLE_LESSON: Record<string, string> = { は: 'u1-wa', か: 'u1-ka', の: 'u1-no', を: 'u2-wo', に: 'u2-ni', へ: 'u2-ni', で: 'u2-de', から: 'u4-kara', まで: 'u4-kara', が: 'u6-aru', と: 'u7-to' }
export function knownParticles(learned: Set<string>): string[] {
  return Object.entries(PARTICLE_LESSON)
    .filter(([, lesson]) => basicLesson(lesson)!.items.some(i => learned.has(i.id)))
    .map(([p]) => p)
}

// ---------- progression ----------

const lessonDone = (l: BasicLesson, learned: Set<string>) => l.items.every(i => learned.has(i.id))

/** Lessons open in order inside a unit; the first unit opens when Beginner is passed. */
export function basicLessonUnlocked(l: BasicLesson, learned: Set<string>, beginnerPassed: boolean, passedTests: Set<string>): boolean {
  if (!beginnerPassed) return false
  const u = unitOf(l.unit)!
  const ui = UNITS.indexOf(u)
  if (ui > 0 && !passedTests.has(unitTestId(UNITS[ui - 1]))) return false
  const li = u.lessons.indexOf(l)
  return u.lessons.slice(0, li).every(p => lessonDone(p, learned))
}

export function nextBasicLesson(learned: Set<string>, beginnerPassed: boolean, passedTests: Set<string>): BasicLesson | undefined {
  return BASIC_LESSONS.find(l => !lessonDone(l, learned) && basicLessonUnlocked(l, learned, beginnerPassed, passedTests))
}

export const unitLessonsDone = (u: Unit, learned: Set<string>) => u.lessons.every(l => lessonDone(l, learned))

