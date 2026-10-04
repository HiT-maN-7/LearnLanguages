import { ALL_KANA, kanaByChar, matchesRomaji, soundsSame, type Kana } from '../data/kana'
import { toRomaji } from './romaji'
import type { QuizMode } from './types'

export type KanaMode = Extract<QuizMode, 'read' | 'listen' | 'pick' | 'twin'>

export interface Question {
  kana: Kana
  mode: KanaMode
  /** Multiple-choice options (every mode except 'read'). */
  options: Kana[]
}

export const shuffle = <T,>(xs: T[]): T[] => {
  const a = [...xs]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

const fake = (w: Kana, text: string): Kana => ({ id: `fake:${text}`, deck: w.deck, kind: 'word', kana: text, romaji: toRomaji(text), row: w.row, mnemonic: '' })

const VOWEL_KANA = 'あいうえお'
/**
 * Near-miss spellings of a word: drop or add the small っ / a long vowel.
 * Hearing コーヒー and rejecting コヒー is exactly the skill this row trains.
 */
function minimalPairs(w: Kana): Kana[] {
  const t = w.kana
  const out = new Set<string>()
  const tsu = w.deck === 'katakana' ? 'ッ' : 'っ'
  for (let i = 0; i < t.length; i++) {
    if (t[i] === tsu || t[i] === 'ー') out.add(t.slice(0, i) + t.slice(i + 1))
    // hiragana long vowels: か+あ, き+い, こ+う, せ+い …
    if (w.deck === 'hiragana' && i > 0 && VOWEL_KANA.includes(t[i])) {
      const prev = toRomaji(t[i - 1]).slice(-1)
      const v = toRomaji(t[i])
      if (prev === v || (prev === 'o' && v === 'u') || (prev === 'e' && v === 'i')) out.add(t.slice(0, i) + t.slice(i + 1))
    }
  }
  // Add a stray っ or ー where there isn't one.
  const chars = [...t]
  const at = chars.findIndex((c, i) => i > 0 && c !== tsu && c !== 'ー' && chars[i - 1] !== tsu && /^[kstpc]/.test(toRomaji(c)))
  if (at > 0) out.add(chars.slice(0, at).join('') + tsu + chars.slice(at).join(''))
  if (w.deck === 'katakana' && !t.includes('ー')) out.add(chars[0] + 'ー' + chars.slice(1).join(''))
  out.delete(t)
  return [...out].map(x => fake(w, x))
}

/**
 * Distractors: known look-alikes first (that's the whole point), then other learned items of the same
 * script and kind, then anything from the same row. Never something that sounds identical to the answer.
 */
function distractors(answer: Kana, learned: Set<string>, n = 3): Kana[] {
  const ok = (k: Kana | undefined): k is Kana => !!k && k.id !== answer.id && k.deck === answer.deck && k.kind === answer.kind && !soundsSame(k, answer)
  const picked: Kana[] = []
  const add = (ks: (Kana | undefined)[]) => {
    for (const k of shuffle(ks.filter(ok))) {
      if (picked.length >= n) return
      if (!picked.some(p => p.id === k.id || soundsSame(p, k))) picked.push(k)
    }
  }
  if (answer.kind === 'word') add(minimalPairs(answer).slice(0, 2))
  add((answer.confusables ?? []).map(kanaByChar))
  add(ALL_KANA.filter(k => learned.has(k.id)))
  add(ALL_KANA.filter(k => k.row === answer.row || k.kana.length === answer.kana.length))
  return picked
}

/** Modes a card can be asked in. "twin" (hiragana → katakana) needs the hiragana twin to be learned. */
export function modesFor(k: Kana, learned: Set<string>): KanaMode[] {
  const modes: KanaMode[] = ['read', 'listen', 'pick']
  if (k.twin && learned.has(`hira:${k.twin}`)) modes.push('twin')
  return modes
}

export function makeQuestion(kana: Kana, learned: Set<string>, mode?: KanaMode): Question {
  const modes = modesFor(kana, learned)
  const m = mode ?? modes[Math.floor(Math.random() * modes.length)]
  const options = m === 'read' ? [] : shuffle([kana, ...distractors(kana, learned)])
  return { kana, mode: m, options }
}

export function checkTyped(kana: Kana, input: string): { correct: boolean; matched?: Kana } {
  if (matchesRomaji(kana, input)) return { correct: true }
  const matched = ALL_KANA.find(k => k.id !== kana.id && k.deck === kana.deck && k.kind === kana.kind && matchesRomaji(k, input))
  return { correct: false, matched }
}

export function isConfusable(answer: Kana, given: Kana | undefined): boolean {
  if (!given) return false
  return !!(answer.confusables?.includes(given.kana) || given.confusables?.includes(answer.kana))
}
