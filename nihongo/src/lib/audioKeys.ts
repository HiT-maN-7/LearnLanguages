/** Pre-recorded voices (see scripts/gen_audio.py). Folder name → display name. */
export const RECORDED_VOICES = {
  nanami: 'Nanami (female, neural)',
  keita: 'Keita (male, neural)',
} as const

export type RecordedVoice = keyof typeof RECORDED_VOICES

/** Extra lines worth recording besides kana and example words. */
export const PHRASES = ['こんにちは。にほんごを べんきょう しましょう。']

/** Deterministic, filesystem-safe name: code points in hex. "きゃ" → "304d-3083.mp3" */
export function audioFile(key: string): string {
  return [...key].map(c => c.codePointAt(0)!.toString(16)).join('-') + '.mp3'
}
