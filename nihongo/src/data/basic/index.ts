import { toRomaji } from '../../lib/romaji'
import { INTERMEDIATE_UNITS } from '../intermediate'
import type { BasicItem, BasicLesson, Part, Sentence, Unit, UnitLevel } from './types'
import { UNIT1 } from './unit1'
import { UNIT2 } from './unit2'
import { UNIT3 } from './unit3'
import { UNIT4 } from './unit4'
import { UNIT5 } from './unit5'
import { UNIT6 } from './unit6'
import { UNIT7 } from './unit7'
import { UNIT8 } from './unit8'

export type * from './types'

/**
 * Every unit of every unit-based level, in study order: Basic 1–8, then Intermediate.
 * Unlocking chains through this list, so Intermediate Unit 1 opens when the last Basic test is passed.
 * (BASIC_LESSONS / BASIC_ITEMS keep their old names but cover all of these levels.)
 */
export const UNITS: Unit[] = [UNIT1, UNIT2, UNIT3, UNIT4, UNIT5, UNIT6, UNIT7, UNIT8, ...INTERMEDIATE_UNITS]
export const BASIC_LESSONS: BasicLesson[] = UNITS.flatMap(u => u.lessons)
export const BASIC_ITEMS: BasicItem[] = BASIC_LESSONS.flatMap(l => l.items)

export const LEVELS: UnitLevel[] = ['basic', 'intermediate']
export const LEVEL_NAME: Record<UnitLevel, string> = { basic: 'Basic', intermediate: 'Intermediate' }
export const unitsOf = (level: UnitLevel) => UNITS.filter(u => u.level === level)
export const itemsOf = (level: UnitLevel) => unitsOf(level).flatMap(u => u.lessons.flatMap(l => l.items))
/** "Unit 3" in Basic (as it always was), "Intermediate Unit 1" after that. */
export const unitLabel = (u: Unit) => (u.level === 'basic' ? `Unit ${u.n}` : `${LEVEL_NAME[u.level]} Unit ${u.n}`)

/** Units still to be written, per level, in order. The first one is teased on Home as "coming next". */
export const PLANNED_UNITS: Record<UnitLevel, { title: string; blurb: string }[]> = {
  basic: [],
  intermediate: [
    { title: 'Plain forms', blurb: 'The three verb groups, dictionary form, ない and た forms, plain だ: the forms behind everything else.' },
    { title: 'Casual speech', blurb: 'Talking to friends: no です / ます, よ / ね, casual questions and dropped particles.' },
    { title: 'Rules & permission', blurb: '〜てもいい, 〜てはいけない, 〜なければならない, 〜なくてもいい.' },
    { title: 'Experiences', blurb: '〜たことがある, 〜たり〜たり, before and after.' },
    { title: 'Comparisons', blurb: 'より, のほうが, いちばん, and "which is more…?".' },
    { title: 'Reasons & opinions', blurb: 'から / ので, 〜とおもう, 〜といった.' },
    { title: 'Ability & change', blurb: 'ことができる, the potential form, 〜になる / 〜くなる.' },
    { title: 'Giving & receiving', blurb: 'あげる / もらう / くれる, with て-forms, and 〜とき.' },
  ].slice(INTERMEDIATE_UNITS.length),
}
export const comingNext = (level: UnitLevel) => PLANNED_UNITS[level][0]
/** A level's modules on the journey map: the real units, then up to `planned` of the ones still to come. */
export const roadmap = (level: UnitLevel, planned = 2) => [
  ...unitsOf(level).map(u => ({ label: `Unit ${u.n}: ${u.title}`, unit: u.id })),
  ...PLANNED_UNITS[level].slice(0, planned).map(p => ({ label: p.title, unit: '' })),
]
/** Every unit of the level is written and its test passed. */
export const levelDone = (level: UnitLevel, passedTests: Set<string>) =>
  !comingNext(level) && unitsOf(level).length > 0 && unitsOf(level).every(u => passedTests.has(unitTestId(u)))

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

/**
 * Written (kanji) form for each builder tile of a sentence, including decoy words from its lesson.
 * Tiles are compared as kana; this is only what they look like in kanji mode. The sentence's own parts win.
 */
export function tileWritten(s: Sentence): Map<string, string> {
  const map = new Map<string, string>()
  const siblings = basicLesson(s.lesson)?.items.filter((i): i is Sentence => i.type === 'sentence') ?? []
  for (const p of [s, ...siblings].flatMap(x => x.parts)) {
    const t = tileText(p)
    if (p.written && !map.has(t)) map.set(t, p.written.replace(/[、。]$/, ''))
  }
  return map
}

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

/**
 * Audio key for a word. Clips are keyed by kana, so a word that sounds like an earlier, different word
 * (二本 after 日本, 箸 after 橋) gets its own key "にほん@二本", recorded from the kanji for the right pitch.
 * The first word with a given kana keeps the plain kana key.
 */
const audioKeyBySpelling = (() => {
  const first = new Map<string, string>()
  const keys = new Map<string, string>()
  for (const i of BASIC_ITEMS) {
    if (i.type !== 'word') continue
    const spell = i.written ?? i.kana
    if (!first.has(i.kana)) first.set(i.kana, spell)
    const k = `${i.kana}|${spell}`
    if (!keys.has(k)) keys.set(k, spell !== first.get(i.kana) && /[一-龯]/.test(spell) ? `${i.kana}@${spell}` : i.kana)
  }
  return keys
})()
export const wordAudioKey = (kana: string, written?: string) => audioKeyBySpelling.get(`${kana}|${written ?? kana}`) ?? kana

/** The audio key(s) an item plays. */
export function itemAudio(i: BasicItem): string[] {
  if (i.type === 'word') return [wordAudioKey(i.kana, i.written)]
  if (i.type === 'sentence') return [sentenceKana(i)]
  return i.words.map(w => wordAudioKey(w.kana, w.written))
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
export const PARTICLE_LESSON: Record<string, string> = { は: 'u1-wa', か: 'u1-ka', の: 'u1-no', を: 'u2-wo', に: 'u2-ni', へ: 'u2-ni', で: 'u2-de', から: 'u4-kara', まで: 'u4-kara', が: 'u6-aru', と: 'u7-to', より: 'i5-yori' }
export function knownParticles(learned: Set<string>): string[] {
  return Object.entries(PARTICLE_LESSON)
    .filter(([, lesson]) => basicLesson(lesson)?.items.some(i => learned.has(i.id)))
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

