import { createContext, useContext } from 'react'
import { basicLesson, unitOf, type BasicItem, type UnitLevel } from '../data/basic'
import type { Settings } from './settings'

/**
 * How Japanese is shown in lessons and quizzes: romaji (shown / tap to reveal / hidden) and script
 * (all kana, or kanji with furigana). Both default to 'auto', which follows the level: Basic keeps the
 * kana + romaji it was written for; Intermediate switches to kanji and puts romaji behind a tap.
 */
export type RomajiMode = 'show' | 'tap' | 'hide'
export type ScriptMode = 'kana' | 'kanji'

export interface Reading {
  romaji: RomajiMode
  script: ScriptMode
  /** Kanji the learner knows well (their kanji card is in long-term review): furigana goes behind a tap. */
  solid: Set<string>
}

/** Outside a lesson or quiz (Home, Guide, kana lessons): everything shown, as before. */
export const ReadingContext = createContext<Reading>({ romaji: 'show', script: 'kana', solid: new Set() })
export const useReading = () => useContext(ReadingContext)

export function resolveReading(s: Pick<Settings, 'romaji' | 'script'>, level: UnitLevel | undefined): { romaji: RomajiMode; script: ScriptMode } {
  const intermediate = level === 'intermediate'
  return {
    romaji: s.romaji === 'auto' ? (intermediate ? 'tap' : 'show') : s.romaji,
    script: s.script === 'auto' ? (intermediate ? 'kanji' : 'kana') : s.script,
  }
}

export const levelOfItem = (i: BasicItem): UnitLevel | undefined => unitOf(basicLesson(i.lesson)?.unit ?? '')?.level

// ---------- furigana ----------

const KANJI = /[一-龯々]/
const PUNCT_END = /[、。？…]+$/

/**
 * Words that Japanese normally writes in kana, even though the data stores a kanji spelling (kept for the
 * voice, where it helps the pitch). Shown as kana in kanji mode.
 */
export const KANA_PREFERRED = new Set(['鞄', '綺麗', '美味しい', '誰', '皆さん', '良く', '下さい', '有難う'])

export interface Segment {
  text: string
  /** Reading over a kanji run; absent for kana. */
  rt?: string
}

/**
 * Splits a written form into kanji runs with their readings and kana in between, by matching it
 * against the kana reading: 食べる / たべる → 食(た) べる; お土産 / おみやげ → お 土産(みやげ).
 * Falls back to one ruby over the whole word when the two don't line up.
 */
export function splitFurigana(written: string, reading: string): Segment[] {
  const runs = written.match(/[一-龯々]+|[^一-龯々]+/g) ?? [written]
  const pattern = runs.map(r => (KANJI.test(r) ? '(.+?)' : r.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))).join('')
  const m = reading.match(new RegExp(`^${pattern}$`))
  if (!m) return [{ text: written, rt: reading }]
  let g = 1
  return runs.map(r => (KANJI.test(r) ? { text: r, rt: m[g++] } : { text: r }))
}

/** What to display for a block: segments with readings in kanji mode, or the plain kana. */
export function displaySegments(jp: string, written: string | undefined, script: ScriptMode): Segment[] {
  if (script !== 'kanji' || !written || !KANJI.test(written)) return [{ text: jp }]
  const tail = jp.match(PUNCT_END)?.[0] ?? ''
  const w = written.replace(PUNCT_END, '')
  if (KANA_PREFERRED.has(w)) return [{ text: jp }]
  return [...splitFurigana(w, jp.replace(PUNCT_END, '')), ...(tail ? [{ text: tail }] : [])]
}
