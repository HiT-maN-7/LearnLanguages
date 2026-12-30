/**
 * Basic level (初級 shokyū) content: words, sentences and kanji, grouped into lessons and units.
 * Text fields may use inline markup, rendered by <Rich>: {日本|nihon|Japan} for Japanese with romaji
 * and meaning, and *stars* for emphasis.
 */

/** Words of the same group are used as each other's wrong answers (greetings vs greetings). */
export type WordGroup = 'greeting' | 'person' | 'number' | 'country' | 'answer' | 'phrase' | 'food' | 'verb' | 'place' | 'time' | 'thing' | 'pointer' | 'shop' | 'clock' | 'day' | 'adjective' | 'degree' | 'position' | 'furniture' | 'animal' | 'question' | 'family' | 'counter' | 'hobby' | 'feeling' | 'teform'
  // Intermediate
  | 'dictform' | 'naiform' | 'taform' | 'casual' | 'expression' | 'adverb' | 'noun' | 'nature' | 'body' | 'transport'
  | 'potential' | 'giving' | 'rule' | 'compare' | 'opinion' | 'event'
  // N4 vocabulary top-up
  | 'color' | 'health' | 'work' | 'study' | 'town' | 'calendar' | 'tech' | 'clothes'

export interface Word {
  /** "w:watashi". Romaji-based so homophones (さん "Mr." / さん "three") get separate cards. */
  id: string
  type: 'word'
  /** How it's read, in kana. Also the audio key. */
  kana: string
  /** Usual written form if it differs (kanji). Shown with furigana. */
  written?: string
  /** Text the voice reads, when the written form would be ambiguous (人 alone: ひと or じん?). */
  tts?: string
  romaji: string
  /** Other spellings accepted when typing. */
  alt?: string[]
  meaning: string
  /** Shown big instead of the meaning when asking "which word is this?" (7 → なな). */
  cue?: string
  group: WordGroup
  note: string
  lesson: string
}

export interface Part {
  /** Kana, including trailing punctuation (はい、). */
  jp: string
  written?: string
  /** Needed where the spelling lies: particle は is "wa". */
  romaji?: string
  /** Short English label shown under the part. */
  gloss: string
  particle?: boolean
  /** Other particles that are equally correct in this slot (に / へ). Never used as wrong answers. */
  alt?: string[]
}

export interface Sentence {
  /** "s:u1-wa-1" */
  id: string
  type: 'sentence'
  parts: Part[]
  en: string
  note?: string
  lesson: string
  /** Other correct word orders, as indexes into parts. */
  orders?: number[][]
  /** Final punctuation when it isn't 。: a question without か, or a sentence that trails off (ちょっと…). */
  end?: '？' | '…'
  /** Particles left out on purpose (casual speech: コーヒー のむ？). Never offered as builder decoys, since adding one back is still right. */
  dropped?: string[]
}

export interface KanjiWord {
  written: string
  kana: string
  meaning: string
}

export interface KanjiItem {
  /** "kj:日" */
  id: string
  type: 'kanji'
  char: string
  meaning: string
  /** Readings as they appear in the words below: "に (in 日本)". */
  readings: { kana: string; where: string }[]
  words: KanjiWord[]
  mnemonic: string
  lesson: string
}

export type BasicItem = Word | Sentence | KanjiItem

export interface GrammarPoint {
  /** The pattern as labelled blocks: X は Y です. */
  pattern: { jp: string; gloss: string; particle?: boolean }[]
  points: string[]
  /** Optional short conversation built from the lesson's items: [speaker, item id]. Speakers alternate voices. */
  dialogue?: [speaker: string, sentenceId: string][]
}

export type LessonKind = 'vocab' | 'grammar' | 'kanji'

export interface BasicLesson {
  /** "u1-hello". Short: stored as lesson_results.row_id (max 32). */
  id: string
  unit: string
  kind: LessonKind
  title: string
  intro: string
  grammar?: GrammarPoint
  items: BasicItem[]
}

/** Which level a unit belongs to. Both levels run on the same engine; ids start u… (Basic) or i… (Intermediate). */
export type UnitLevel = 'basic' | 'intermediate'

export interface Unit {
  /** "u1" (Basic) or "i1" (Intermediate). */
  id: string
  level: UnitLevel
  /** Number within its level: Intermediate starts again at 1. */
  n: number
  title: string
  /** "You can now ..." — shown when the unit test is passed. */
  canDo: string
  jp: string
  romaji: string
  meaning: string
  blurb: string
  lessons: BasicLesson[]
  test: { size: number; pass: number }
}
