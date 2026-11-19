import { toRomaji } from '../../lib/romaji'
import type { BasicLesson, GrammarPoint, KanjiItem, LessonKind, Part, Sentence, Word, WordGroup } from './types'

/** Tiny builders so unit files read like content, not code. */

export type W = { id: string; kana: string; meaning: string; note: string; written?: string; tts?: string; romaji?: string; alt?: string[]; cue?: string }

/**
 * Spellings people actually type for a word, besides the canonical one: unmarked long u / o
 * ("sanjuyon" for sanjuuyon, "arigato") and Hepburn's m before b / p / m ("sambyaku").
 * Long a / i / e stay strict: いいえ "iie" is not いえ "ie" (house).
 */
export function lenient(romaji: string): string[] {
  const short = romaji.replace(/uu/g, 'u').replace(/o[ou]/g, 'o')
  const m = romaji.replace(/n(?=[bpm])/g, 'm')
  return [...new Set([short, m, short.replace(/n(?=[bpm])/g, 'm')])].filter(r => r !== romaji)
}

export const words = (lesson: string, group: WordGroup, ws: W[]): Word[] =>
  ws.map(w => {
    const romaji = w.romaji ?? toRomaji(w.kana)
    const alt = [...new Set([...(w.alt ?? []), ...lenient(romaji)])]
    return { ...w, id: `w:${w.id}`, type: 'word', romaji, group, lesson, ...(alt.length ? { alt } : {}) }
  })

/**
 * Sentence part shorthand: [kana, gloss, written?, romaji?, alt?].
 * `alt` = other particles that are just as correct in this slot (に / へ for "go to").
 */
export type P = [jp: string, gloss: string, written?: string, romaji?: string, alt?: string[]]

/** Particles say how they sound, not how they're spelled: は is "wa", を is "o", へ is "e". */
export const PARTICLE_ROMAJI: Record<string, string> = { は: 'wa', の: 'no', か: 'ka', を: 'o', に: 'ni', へ: 'e', で: 'de', から: 'kara', まで: 'made', が: 'ga', と: 'to', より: 'yori' }

export const part = ([jp, gloss, written, romaji, alt]: P): Part =>
  PARTICLE_ROMAJI[jp]
    ? { jp, gloss, romaji: PARTICLE_ROMAJI[jp], particle: true, ...(alt ? { alt } : {}) }
    : { jp, gloss, ...(written ? { written } : {}), ...(romaji ? { romaji } : {}) }

/** The same particle part, but another particle is also correct here. */
export const or = (p: P, ...alt: string[]): P => [p[0], p[1], p[2], p[3], alt]

export interface S {
  parts: P[]
  en: string
  note?: string
  /** Other correct word orders, as indexes into parts (e.g. place-で and thing-を can swap). */
  orders?: number[][]
  /** Ends in ？ instead of 。 (questions without か). */
  question?: boolean
  /** Trails off with … instead of 。 (the polite unfinished refusal: ちょっと…). */
  trails?: boolean
  /** Particles dropped on purpose in casual speech: never used as builder decoys. */
  dropped?: string[]
}

export const sentences = (lesson: string, ss: S[]): Sentence[] =>
  ss.map((s, i) => ({
    id: `s:${lesson}-${i + 1}`,
    type: 'sentence',
    parts: s.parts.map(part),
    en: s.en,
    lesson,
    ...(s.note ? { note: s.note } : {}),
    ...(s.orders ? { orders: s.orders } : {}),
    ...(s.dropped ? { dropped: s.dropped } : {}),
    ...(s.question ? { end: '？' as const } : s.trails ? { end: '…' as const } : {}),
  }))

/** Swap two adjacent chunks: for "[place で] [thing を] verb" both orders are fine. */
export const swap = (n: number, a: [number, number], b: [number, number]): number[] => {
  const idx = [...Array(n).keys()]
  const A = idx.slice(a[0], a[1] + 1)
  const B = idx.slice(b[0], b[1] + 1)
  return [...idx.slice(0, a[0]), ...B, ...A, ...idx.slice(b[1] + 1)]
}

export const lessonsFor = (unit: string) =>
  (id: string, kind: LessonKind, title: string, intro: string, items: BasicLesson['items'], grammar?: GrammarPoint): BasicLesson =>
    ({ id, unit, kind, title, intro, items, grammar })

export const kanjiFor = (lesson: string) =>
  (char: string, meaning: string, readings: KanjiItem['readings'], wordsUsing: KanjiItem['words'], mnemonic: string): KanjiItem =>
    ({ id: `kj:${char}`, type: 'kanji', char, meaning, readings, words: wordsUsing, mnemonic, lesson })

// Parts that keep coming back.
export const WATASHI: P = ['わたし', 'I', '私']
export const WA: P = ['は', 'topic']
export const DESU: P = ['です', 'is / am']
export const KA: P = ['か', '?']
export const NO: P = ['の', "'s / of"]
export const WO: P = ['を', 'object']
export const NI: P = ['に', 'to']
export const HE: P = ['へ', 'to']
export const DE: P = ['で', 'at']
export const TANAKA: P = ['たなかさん', 'Mr./Ms. Tanaka', '田中さん', 'Tanaka-san']
export const MARIA: P = ['マリアさん', 'Maria', undefined, 'Maria-san']
