import { acceptedTiles, BASIC_ITEMS, basicLesson, itemAudio, knownParticles, sentenceKana, tileText, wordAudioKey, type BasicItem, type KanjiItem, type KanjiWord, type Part, type Sentence, type Word } from '../data/basic'
import { shuffle } from './quiz'
import { normalizeRomaji } from './romaji'
import type { QuizMode } from './types'

export type BasicMode = Extract<QuizMode, 'meaning' | 'recall' | 'hear' | 'read' | 'build' | 'particle' | 'reading'>

export interface Option {
  id: string
  label: string
  /** Japanese text (gets the Japanese font) or English. */
  jp: boolean
}

export interface Tile {
  id: string
  text: string
}

export interface BasicQuestion {
  item: BasicItem
  mode: BasicMode
  options: Option[]
  answerId: string
  /** reading: the kanji word being asked. */
  word?: KanjiWord
  /** particle: index of the blanked part. */
  blank?: number
  /** build: shuffled tiles (including decoys), the main correct order, and every accepted sequence. */
  tiles?: Tile[]
  answer?: string[]
  accepted?: string[]
}

const WORDS = BASIC_ITEMS.filter((i): i is Word => i.type === 'word')
const SENTENCES = BASIC_ITEMS.filter((i): i is Sentence => i.type === 'sentence')
const KANJI = BASIC_ITEMS.filter((i): i is KanjiItem => i.type === 'kanji')

/** Take up to n from the pools in order, skipping anything `clash` rejects or already taken. */
function pickFrom<T>(pools: T[][], n: number, clash: (a: T, b: T) => boolean, answer: T): T[] {
  const out: T[] = []
  for (const pool of pools) {
    for (const x of shuffle(pool)) {
      if (out.length >= n) return out
      if (x !== answer && !clash(x, answer) && !out.some(o => o === x || clash(o, x))) out.push(x)
    }
  }
  return out
}

const sameUnit = (a: BasicItem, b: BasicItem) => basicLesson(a.lesson)?.unit === basicLesson(b.lesson)?.unit

/** Learned first (fair), then same unit (still plausible). */
function pools<T extends BasicItem>(all: T[], answer: T, learned: Set<string>, prefer?: (x: T) => boolean): T[][] {
  const known = all.filter(x => learned.has(x.id))
  return [
    ...(prefer ? [known.filter(prefer), all.filter(x => prefer(x) && sameUnit(x, answer))] : []),
    known,
    all.filter(x => sameUnit(x, answer)),
  ]
}

/** "what (before です)" and "what", "that (near you)" and "that … (near you)" are the same answer. */
const core = (meaning: string) => meaning.replace(/\(.*?\)/g, '').replace(/…/g, '').replace(/\s+/g, ' ').trim().toLowerCase()
const wordClash = (a: Word, b: Word) => a.kana === b.kana || core(a.meaning) === core(b.meaning)

/** Words that could be slipped into almost any sentence without making it wrong. */
const NEVER_DECOY = new Set(['わたし', 'あなた', 'でも', ...WORDS.filter(w => w.group === 'time' || w.group === 'degree').map(w => w.kana)])

/**
 * Particles that would sound acceptable in another particle's slot, so they can't be the "wrong" option:
 * "コーヒーは のみます" (contrast) is fine Japanese, so は is never the wrong answer for a を blank.
 */
const PARTICLE_NOT_WRONG: Record<string, string[]> = { は: ['が'], が: ['は', 'か'], を: ['は', 'か'], に: ['は', 'か'], へ: ['は', 'か'], で: ['は', 'か'], の: ['は'], から: ['は', 'か'], まで: ['は', 'か'], と: ['は', 'か'], より: ['は', 'か'] }

/** Known particles that are definitely wrong in this slot. */
const wrongParticles = (p: Part, known: string[]) => {
  const ruledOut = new Set([p.jp, ...(p.alt ?? []), ...(PARTICLE_NOT_WRONG[p.jp] ?? [])])
  return known.filter(k => !ruledOut.has(k))
}

/** Parts that can be blanked: a known particle with at least one definitely-wrong alternative. */
const particleBlanks = (s: Sentence, known: string[]) =>
  s.parts.map((p, i) => (p.particle && known.includes(p.jp) && wrongParticles(p, known).length ? i : -1)).filter(i => i >= 0)

export function modesForBasic(item: BasicItem, learned: Set<string>): BasicMode[] {
  if (item.type === 'word') return ['meaning', 'recall', 'hear', 'read']
  if (item.type === 'kanji') return ['meaning', 'reading']
  const modes: BasicMode[] = ['build', 'hear', 'meaning']
  if (particleBlanks(item, knownParticles(learned)).length) modes.push('particle')
  return modes
}

const opt = (id: string, label: string, jp: boolean): Option => ({ id, label, jp })

export function makeBasicQuestion(item: BasicItem, learned: Set<string>, mode?: BasicMode): BasicQuestion {
  const modes = modesForBasic(item, learned)
  const m = mode && modes.includes(mode) ? mode : modes[Math.floor(Math.random() * modes.length)]

  if (item.type === 'word') {
    if (m === 'read') return { item, mode: m, options: [], answerId: item.id }
    const others = pickFrom(pools(WORDS, item, learned, w => w.group === item.group), 3, wordClash, item)
    const jp = m === 'recall'
    const options = shuffle([item, ...others]).map(w => opt(w.id, jp ? w.kana : w.meaning, jp))
    return { item, mode: m, options, answerId: item.id }
  }

  if (item.type === 'kanji') {
    if (m === 'reading') {
      const word = item.words[Math.floor(Math.random() * item.words.length)]
      const readings = new Set([word.kana])
      const candidates = [...KANJI.flatMap(k => k.words.map(w => w.kana)), ...WORDS.filter(w => w.group === 'person' || w.group === 'country').map(w => w.kana)]
      for (const r of shuffle(candidates)) if (readings.size < 4) readings.add(r)
      const options = shuffle([...readings]).map(r => opt(r, r, true))
      return { item, mode: m, options, answerId: word.kana, word }
    }
    const others = pickFrom(pools(KANJI, item, learned), 3, (a, b) => a.meaning === b.meaning, item)
    return { item, mode: m, options: shuffle([item, ...others]).map(k => opt(k.id, k.meaning, false)), answerId: item.id }
  }

  // sentences
  if (m === 'build') {
    const answer = item.parts.map(tileText)
    const allowed = new Set([...item.parts.flatMap(p => p.alt ?? []), ...(item.dropped ?? [])])
    const decoys: string[] = []
    const missingParticle = shuffle(knownParticles(learned)).find(p => !answer.includes(p) && !allowed.has(p))
    if (missingParticle) decoys.push(missingParticle)
    // A word from a sibling sentence, but never one that could be added and still match the English
    // ("my friend" for "friend", "every day" for nothing at all).
    const sameLesson = SENTENCES.filter(s => s.lesson === item.lesson && s !== item).flatMap(s => s.parts.filter(p => !p.particle).map(tileText))
    const extra = shuffle(sameLesson.filter(t => !answer.includes(t) && !decoys.includes(t) && !NEVER_DECOY.has(t)))[0]
    if (extra) decoys.push(extra)
    const tiles = shuffle([...answer, ...decoys]).map((text, i) => ({ id: `t${i}`, text }))
    return { item, mode: m, options: [], answerId: item.id, tiles, answer, accepted: acceptedTiles(item).map(t => t.join('')) }
  }
  if (m === 'particle') {
    const known = knownParticles(learned)
    const blanks = particleBlanks(item, known)
    const blank = blanks[Math.floor(Math.random() * blanks.length)]
    const answer = item.parts[blank]
    const wrong = shuffle(wrongParticles(answer, known)).slice(0, 3)
    return { item, mode: m, options: shuffle([answer.jp, ...wrong]).map(p => opt(p, p, true)), answerId: answer.jp, blank }
  }
  const others = pickFrom(pools(SENTENCES, item, learned, s => s.lesson === item.lesson), 3, (a, b) => a.en === b.en, item)
  return { item, mode: m, options: shuffle([item, ...others]).map(s => opt(s.id, s.en, false)), answerId: item.id }
}

/** Typed romaji for a word. Also reports which other word the answer would have been, if any. */
export function checkWordTyped(w: Word, input: string): { correct: boolean; matched?: Word } {
  const n = normalizeRomaji(input)
  const ok = (x: Word) => n.length > 0 && [x.romaji, ...(x.alt ?? [])].some(r => normalizeRomaji(r) === n)
  if (ok(w)) return { correct: true }
  return { correct: false, matched: WORDS.find(x => x !== w && x.kana !== w.kana && ok(x)) }
}

export const builtCorrectly = (q: BasicQuestion, placed: string[]) => !!q.accepted?.includes(placed.join(''))

const PROMPTS = {
  meaning: { word: 'What does this mean?', sentence: 'What does this sentence mean?', kanji: 'What does this kanji mean?' },
  recall: 'Which word is it?',
  hear: 'What did you hear?',
  read: 'Type the romaji',
  build: 'Build it in Japanese',
  particle: 'Which particle fills the gap?',
  reading: 'How is this read?',
} as const

export const basicPrompt = (q: BasicQuestion) => (q.mode === 'meaning' ? PROMPTS.meaning[q.item.type] : PROMPTS[q.mode])

/** What the voice says for this question: the asked kanji word, or the item itself. */
export function questionAudio(q: BasicQuestion): string {
  if (q.word) return wordAudioKey(q.word.kana, q.word.written)
  const i = q.item
  return i.type === 'sentence' ? sentenceKana(i) : itemAudio(i)[0]
}
