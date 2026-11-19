import { useSyncExternalStore } from 'react'
import { api } from './api'
import type { RecordedVoice } from './audioKeys'
import type { RoastLevel } from './sensei'

export type VoiceEngine = 'recorded' | 'aivis' | 'voicevox' | 'browser'
export type Theme = 'system' | 'light' | 'dark'
export type KanaFont = 'textbook' | 'mincho' | 'gothic'

export interface Settings {
  roast: RoastLevel
  engine: VoiceEngine
  /** Pre-recorded neural voice, or 'mix' to alternate (trains your ear on both). */
  voice: RecordedVoice | 'mix'
  /** Browser speechSynthesis voice; empty = auto-pick. */
  voiceURI: string
  /** Use the slowly-spoken recordings everywhere. */
  slow: boolean
  /** Style id for VOICEVOX / AivisSpeech; -1 = engine's first voice. */
  speaker: number
  aivisSpeaker: number
  autoplay: boolean
  theme: Theme
  kanaFont: KanaFont
  /** Show quiz kana in a random typeface, so you learn the shape, not one font. */
  fontRoulette: boolean
  /** Beginner graduation exam: when it was passed, and the best score (0..1). */
  beginnerPassedAt: string | null
  beginnerBest: number
  /** Last-picked lessons tab on Home: a kana script, or a unit-based level. */
  homeDeck: 'hiragana' | 'katakana' | 'basic' | 'intermediate'
  /** New-account welcome card on Home has been closed. */
  welcomeDismissed: boolean
  /** Romaji in lessons and quizzes. 'auto' = shown in Basic, tap-to-reveal from Intermediate. Kana lessons always show it. */
  romaji: 'auto' | 'show' | 'tap' | 'hide'
  /** How sentences are written. 'auto' = kana in Basic, kanji with furigana from Intermediate. */
  script: 'auto' | 'kana' | 'kanji'
}

const KEY = 'nihongo.settings'
export const DEFAULTS: Settings = {
  roast: 2,
  engine: 'recorded',
  voice: 'mix',
  voiceURI: '',
  slow: false,
  speaker: 3,
  aivisSpeaker: -1,
  autoplay: true,
  theme: 'system',
  kanaFont: 'textbook',
  fontRoulette: true,
  beginnerPassedAt: null,
  beginnerBest: 0,
  homeDeck: 'hiragana',
  welcomeDismissed: false,
  romaji: 'auto',
  script: 'auto',
}

/** Settings are cached per account on this device; before login only the theme matters. */
let storageKey = KEY

function loadLocal(): Settings {
  try {
    const raw = localStorage.getItem(storageKey)
    return raw ? { ...DEFAULTS, ...JSON.parse(raw) } : DEFAULTS
  } catch {
    return DEFAULTS
  }
}

let current = loadLocal()
let signedIn = false
const listeners = new Set<() => void>()

function commit(next: Settings) {
  current = next
  try {
    localStorage.setItem(storageKey, JSON.stringify(current))
  } catch {
    // storage unavailable; MySQL still has it
  }
  listeners.forEach(l => l())
}

export const getSettings = (): Settings => current

/** Local cache updates instantly; MySQL is written in the background. */
export function updateSettings(patch: Partial<Settings>) {
  commit({ ...current, ...patch })
  if (signedIn) api.putSettings(patch).catch(() => {})
}

/**
 * Switch to an account's settings: local cache first (instant), then MySQL wins so phone and PC agree.
 * Nothing carries over between accounts; a new account starts from the defaults.
 */
export async function loadSettingsFor(userId: number | null) {
  signedIn = userId !== null
  storageKey = userId === null ? KEY : `${KEY}.u${userId}`
  commit(loadLocal())
  if (userId === null) return
  try {
    const remote = (await api.settings()) as Partial<Settings>
    const known = Object.fromEntries(Object.entries(remote).filter(([k]) => k in DEFAULTS))
    commit({ ...DEFAULTS, ...known })
    if (!Object.keys(known).length) await api.putSettings({ ...current })
  } catch {
    // offline: keep the local cache
  }
}

export function useSettings(): Settings {
  return useSyncExternalStore(l => (listeners.add(l), () => listeners.delete(l)), getSettings)
}
