import { toRomaji } from '../lib/romaji'
import type { Deck, Example, Kana, KanaRow, RowGroup } from './types'

/** [kana, romaji, mnemonic, confusables?, alt?] */
export type Raw = [kana: string, romaji: string, mnemonic: string, confusables?: string[], alt?: string[]]

/** A whole word drilled for small っ / long vowels. Romaji is derived from the kana unless given. */
export interface WordRaw {
  word: string
  meaning: string
  note: string
  written?: string
  romaji?: string
}

export type ExampleTable = Record<string, [kana: string, written: string, meaning: string]>

const PREFIX: Record<Deck, string> = { hiragana: 'hira', katakana: 'kata' }

export function deckBuilder(deck: Deck, examples: ExampleTable) {
  const example = (kana: string): Example | undefined => {
    const e = examples[kana]
    return e && { kana: e[0], written: e[1] || undefined, meaning: e[2] }
  }
  const row = (id: string, title: string, group: RowGroup, intro: string, items: (Raw | WordRaw)[]): KanaRow => ({
    id,
    deck,
    title,
    group,
    intro,
    kana: items.map((it): Kana => {
      if (Array.isArray(it)) {
        const [kana, romaji, mnemonic, confusables, alt] = it
        return { id: `${PREFIX[deck]}:${kana}`, deck, kind: 'kana', kana, romaji, alt, row: id, mnemonic, confusables, example: example(kana) }
      }
      return {
        id: `${PREFIX[deck]}:${it.word}`,
        deck,
        kind: 'word',
        kana: it.word,
        romaji: it.romaji ?? toRomaji(it.word),
        row: id,
        mnemonic: it.note,
        meaning: it.meaning,
        written: it.written,
      }
    }),
  })
  return { row }
}

/** Dakuten (゛) / handakuten (゜) kana are mechanical, so the mnemonic writes itself. */
export function voiced(base: string, kana: string, romaji: string, from: string, mark: '゛' | '゜', extra = '', alt?: string[]): Raw {
  const how = mark === '゛'
    ? `${base} + ゛ (ten-ten) = ${kana}. Two little ticks turn "${from}" into "${romaji}". That's the whole trick.`
    : `${base} + ゜ (maru) = ${kana}. A tiny circle turns "${from}" into "${romaji}". Like a cartoon "pop".`
  return [kana, romaji, `${how}${extra ? ' ' + extra : ''}`, undefined, alt]
}

/** Combo (yōon) kana: big kana + small ya/yu/yo squashed into one syllable. */
export function combo(base: string, small: string, romaji: string, alt?: string[]): Raw {
  return [
    base + small,
    romaji,
    `${base} + small ${small} = ${base + small} ("${romaji}"). Small ${small} means "squash these into ONE beat". Size matters here. Write it big and you've said two syllables, and you're wrong.`,
    undefined,
    alt,
  ]
}

/** Katakana-only foreign sounds: a kana + a small vowel. */
export function foreign(base: string, small: string, romaji: string, note: string, confusables?: string[]): Raw {
  return [
    base + small,
    romaji,
    `${base} + small ${small} = ${base + small} ("${romaji}"). Japanese didn't have this sound, so katakana built one for loanwords. ${note}`,
    confusables,
  ]
}
