import { normalizeRomaji, toHiragana } from '../lib/romaji'
import { HIRAGANA_ROWS } from './hiragana'
import { KATAKANA_ROWS } from './katakana'
import type { Deck, Kana, KanaRow, RowGroup } from './types'

export type { Deck, Example, Kana, KanaRow, RowGroup } from './types'

export const DECKS: Record<Deck, { title: string; jp: string; rows: KanaRow[] }> = {
  hiragana: { title: 'Hiragana', jp: 'ひらがな', rows: HIRAGANA_ROWS },
  katakana: { title: 'Katakana', jp: 'カタカナ', rows: KATAKANA_ROWS },
}
export const DECK_ORDER: Deck[] = ['hiragana', 'katakana']

export const ALL_ROWS: KanaRow[] = DECK_ORDER.flatMap(d => DECKS[d].rows)
export const ALL_KANA: Kana[] = ALL_ROWS.flatMap(r => r.kana)

const byId = new Map(ALL_KANA.map(k => [k.id, k]))
const byChar = new Map(ALL_KANA.map(k => [k.kana, k]))
const rowById = new Map(ALL_ROWS.map(r => [r.id, r]))

// Katakana single sounds get their hiragana twin (ア → あ), used for the "twin" quiz and lesson hints.
for (const k of ALL_KANA) {
  if (k.deck !== 'katakana' || k.kind !== 'kana') continue
  const h = byChar.get(toHiragana(k.kana))
  if (h?.deck === 'hiragana') k.twin = h.kana
}

export const kanaById = (id: string) => byId.get(id)
export const kanaByChar = (ch: string) => byChar.get(ch)
export const rowOf = (id: string) => rowById.get(id)
export const deckKana = (deck: Deck) => ALL_KANA.filter(k => k.deck === deck)

export const GROUP_LABELS: Record<RowGroup, string> = {
  basic: 'Basic',
  dakuten: 'Dakuten ゛゜',
  combo: 'Combos',
  extended: 'Foreign sounds',
  special: 'っ & long vowels',
}

export function acceptedRomaji(k: Kana): string[] {
  return [k.romaji, ...(k.alt ?? [])]
}

export function matchesRomaji(k: Kana, input: string): boolean {
  const n = normalizeRomaji(input)
  return n.length > 0 && acceptedRomaji(k).some(r => normalizeRomaji(r) === n)
}

/** Kana that are pronounced identically (じ/ぢ, ず/づ, お/を) must never appear as each other's distractors. */
export function soundsSame(a: Kana, b: Kana): boolean {
  const sa = new Set(acceptedRomaji(a).map(normalizeRomaji))
  return acceptedRomaji(b).some(r => sa.has(normalizeRomaji(r)))
}

// ---------- progression ----------

/** Katakana opens once the 46 basic hiragana are learned; the sounds carry over, only the shapes are new. */
export function isRowUnlocked(row: KanaRow, learned: Set<string>): boolean {
  const rows = DECKS[row.deck].rows
  const i = rows.indexOf(row)
  const prevDone = rows.slice(0, i).every(r => r.kana.every(k => learned.has(k.id)))
  if (!prevDone) return false
  if (row.deck === 'katakana') return katakanaUnlocked(learned)
  return true
}

export function katakanaUnlocked(learned: Set<string>): boolean {
  return HIRAGANA_ROWS.filter(r => r.group === 'basic').every(r => r.kana.every(k => learned.has(k.id)))
}

/** Next lesson to suggest: finish hiragana first, then katakana. */
export function nextRow(learned: Set<string>): KanaRow | undefined {
  return ALL_ROWS.find(r => r.kana.some(k => !learned.has(k.id)) && isRowUnlocked(r, learned))
}

export const deckComplete = (deck: Deck, learned: Set<string>) => deckKana(deck).every(k => learned.has(k.id))
export const beginnerComplete = (learned: Set<string>) => DECK_ORDER.every(d => deckComplete(d, learned))
