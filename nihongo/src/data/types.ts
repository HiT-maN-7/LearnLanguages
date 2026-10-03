export type Deck = 'hiragana' | 'katakana'

/** basic = gojūon, dakuten = ゛゜, combo = yōon, extended = katakana-only foreign sounds, special = small っ + long vowels */
export type RowGroup = 'basic' | 'dakuten' | 'combo' | 'extended' | 'special'

export interface Example {
  /** Kana reading, also the audio key. */
  kana: string
  /** Usual written form (kanji). Fed to the voice so pitch accent comes out right. */
  written?: string
  meaning: string
}

export interface Kana {
  /** e.g. "hira:あ", "kata:ア", "kata:コーヒー" */
  id: string
  deck: Deck
  /** 'kana' = one sound (あ, きゃ); 'word' = a whole word drilled for っ / long vowels. */
  kind: 'kana' | 'word'
  kana: string
  romaji: string
  /** Other romanizations we accept when typing (Kunrei, IME habits, etc.). */
  alt?: string[]
  row: string
  mnemonic: string
  /** Kana that learners mix this one up with. Used for distractors and targeted roasts. */
  confusables?: string[]
  example?: Example
  /** Word items: meaning, and kanji form if it has one. */
  meaning?: string
  written?: string
  /** Katakana only: the hiragana with the same sound (ア → あ). */
  twin?: string
}

export interface KanaRow {
  id: string
  deck: Deck
  title: string
  group: RowGroup
  intro: string
  kana: Kana[]
}
