/** Pre-recorded voices (see scripts/gen_audio.py). Folder name → display name. */
export const RECORDED_VOICES = {
  nanami: 'Nanami (female, neural)',
  keita: 'Keita (male, neural)',
} as const

export type RecordedVoice = keyof typeof RECORDED_VOICES

/** Extra lines worth recording besides kana and example words. */
export const PHRASES = ['こんにちは。にほんごを べんきょう しましょう。']

/**
 * A word that sounds like an earlier word but is a different one (二本 vs 日本, 橋 vs 箸) has its own clip,
 * keyed "にほん@二本" and spoken from the kanji so the pitch is right. Engines and the browser voice read
 * the part after @.
 */
export const spokenText = (key: string) => (key.includes('@') ? key.slice(key.indexOf('@') + 1) : key)

/** Deterministic, filesystem-safe name: code points in hex. "きゃ" → "304d-3083.mp3" */
export function audioFile(key: string): string {
  return [...key].map(c => c.codePointAt(0)!.toString(16)).join('-') + '.mp3'
}
