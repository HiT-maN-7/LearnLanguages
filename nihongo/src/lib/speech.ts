import { audioFile, RECORDED_VOICES, spokenText, type RecordedVoice } from './audioKeys'
import { getSettings, type VoiceEngine } from './settings'

/*
 * Playback goes through Web Audio rather than <audio> elements:
 *  - clips are decoded once, cached, and can be preloaded, so playback starts instantly
 *  - each clip is trimmed of leading/trailing silence (the TTS pads ~200ms up front)
 *  - each clip is normalized to the same loudness (the two voices differ by ~8 dB)
 *  - short fades + a gentle limiter, so nothing pops, clicks or blasts
 */

// ---------- Web Audio plumbing ----------

let ctx: AudioContext | null = null
let master: GainNode | null = null

function audio(): { ctx: AudioContext; out: GainNode } {
  if (!ctx) {
    ctx = new AudioContext({ latencyHint: 'interactive' })
    const limiter = ctx.createDynamicsCompressor()
    limiter.threshold.value = -9
    limiter.knee.value = 8
    limiter.ratio.value = 6
    limiter.attack.value = 0.003
    limiter.release.value = 0.15
    master = ctx.createGain()
    master.gain.value = 1
    master.connect(limiter).connect(ctx.destination)
  }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {})
  return { ctx, out: master! }
}

/** Decoding happens in an offline context so preloading never needs a user gesture. */
const decoder = new OfflineAudioContext(1, 1, 48000)

const TARGET_RMS_DB = -22
const PEAK_CEILING = 0.75 // ≈ -2.5 dBFS; the limiter rounds off anything hotter
const PAD_BEFORE = 0.02
const PAD_AFTER = 0.08
const FADE_IN = 0.008
const FADE_OUT = 0.03

/**
 * Trim silence, normalize loudness, apply fades. Returns a new mono buffer.
 * `speech` = [startMs, endMs] from the TTS word boundaries: anything outside it (plus a margin for
 * the final vowel to decay) is dropped, which removes the junk noise tail some clips carry.
 */
function polish(src: AudioBuffer, speech?: [number, number]): AudioBuffer {
  const d = src.getChannelData(0)
  const sr = src.sampleRate
  const lo = speech ? Math.max(0, Math.round(((speech[0] - 60) / 1000) * sr)) : 0
  const hi = speech ? Math.min(d.length - 1, Math.round(((speech[1] + 360) / 1000) * sr)) : d.length - 1
  let peak = 0
  for (let i = lo; i <= hi; i++) peak = Math.max(peak, Math.abs(d[i]))
  if (peak === 0) return src
  const thr = peak * 0.02
  let s = lo
  while (s < hi && Math.abs(d[s]) < thr) s++
  let e = hi
  while (e > s && Math.abs(d[e]) < thr) e--
  s = Math.max(0, s - Math.round(PAD_BEFORE * sr))
  e = Math.min(d.length - 1, e + Math.round(PAD_AFTER * sr))

  let sum = 0
  peak = 0
  for (let i = s; i <= e; i++) {
    sum += d[i] * d[i]
    peak = Math.max(peak, Math.abs(d[i]))
  }
  const rms = Math.sqrt(sum / (e - s + 1))
  const gain = Math.min(10 ** (TARGET_RMS_DB / 20) / rms, PEAK_CEILING / peak)

  const len = e - s + 1
  const out = new AudioBuffer({ length: len, sampleRate: sr, numberOfChannels: 1 })
  const o = out.getChannelData(0)
  const fi = Math.round(FADE_IN * sr)
  const fo = Math.round(FADE_OUT * sr)
  for (let i = 0; i < len; i++) {
    let g = gain
    if (i < fi) g *= i / fi
    if (i > len - fo) g *= (len - i) / fo
    o[i] = d[s + i] * g
  }
  return out
}

const buffers = new Map<string, Promise<AudioBuffer>>()

function loadBuffer(key: string, fetchBytes: () => Promise<ArrayBuffer>, speech?: () => Promise<[number, number] | undefined>): Promise<AudioBuffer> {
  let p = buffers.get(key)
  if (!p) {
    p = Promise.all([fetchBytes().then(b => decoder.decodeAudioData(b)), speech?.()]).then(([buf, win]) => polish(buf, win))
    p.catch(() => buffers.delete(key)) // allow a retry after a failure
    buffers.set(key, p)
  }
  return p
}

type Outcome = 'ended' | 'stopped'
let current: { src: AudioBufferSourceNode; gain: GainNode; settle: (o: Outcome) => void } | null = null

export function stopSpeech() {
  if (current && ctx) {
    const { src, gain, settle } = current
    const t = ctx.currentTime
    // Quick fade instead of a hard cut, so interrupting never clicks.
    gain.gain.cancelScheduledValues(t)
    gain.gain.setValueAtTime(gain.gain.value, t)
    gain.gain.linearRampToValueAtTime(0, t + 0.04)
    src.stop(t + 0.05)
    settle('stopped')
  }
  current = null
  if ('speechSynthesis' in window) speechSynthesis.cancel()
}

function playBuffer(buf: AudioBuffer): Promise<Outcome> {
  stopSpeech()
  const { ctx: c, out } = audio()
  const src = c.createBufferSource()
  src.buffer = buf
  const gain = c.createGain()
  src.connect(gain).connect(out)
  return new Promise(resolve => {
    let done = false
    const settle = (o: Outcome) => {
      if (done) return
      done = true
      if (current?.src === src) current = null
      resolve(o)
    }
    current = { src, gain, settle }
    src.onended = () => settle('ended')
    src.start()
  })
}

const pause = (ms: number) => new Promise(r => setTimeout(r, ms))
const isSingleSound = (t: string) => /^[ぁ-ゖァ-ヺ][ゃゅょャュョ]?$/.test(t)

// ---------- 1. Pre-recorded neural voices (public/audio, made by `npm run audio`) ----------

let manifest: Promise<Set<string>> | null = null
const recordedKeys = () =>
  (manifest ??= fetch('/audio/manifest.json')
    .then(r => (r.ok ? r.json() : []))
    .then((items: { key: string }[]) => new Set(items.map(i => i.key)))
    .catch(() => new Set<string>()))

let lastMix: RecordedVoice = 'keita'
function pickVoice(): RecordedVoice {
  const v = getSettings().voice
  if (v !== 'mix') return v
  // Alternate rather than random so you reliably hear both.
  lastMix = lastMix === 'nanami' ? 'keita' : 'nanami'
  return lastMix
}

/** Speech start/end per clip, written by scripts/gen_audio.py. Keyed "nanami/3042.mp3". */
let timing: Promise<Record<string, [number, number]>> | null = null
const speechTiming = () =>
  (timing ??= fetch('/audio/timing.json')
    .then(r => (r.ok ? r.json() : {}))
    .catch(() => ({})) as Promise<Record<string, [number, number]>>)

const recordedUrl = (text: string, voice: RecordedVoice, slow: boolean) => `/audio/${voice}${slow ? '-slow' : ''}/${audioFile(text)}`
const loadRecorded = (url: string) =>
  loadBuffer(
    url,
    () => fetch(url).then(r => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(`${r.status} ${url}`)))),
    () => speechTiming().then(t => t[url.replace('/audio/', '')]),
  )

async function speakRecorded(text: string, slow: boolean, voice?: RecordedVoice): Promise<Outcome | null> {
  if (!(await recordedKeys()).has(text)) return null
  const v = voice ?? pickVoice()
  // Lets browser tests check which voice spoke (e.g. dialogue characters). Stripped from production builds.
  if (import.meta.env.DEV) ((window as unknown as { __voiceLog?: string[] }).__voiceLog ??= []).push(`${v}:${text}`)
  let buf: AudioBuffer
  try {
    buf = await loadRecorded(recordedUrl(text, v, slow))
  } catch (e) {
    if (!slow) throw e
    buf = await loadRecorded(recordedUrl(text, v, false)) // slow clip missing: use the normal one
  }
  const first = await playBuffer(buf)
  // A lone sound (あ, きゃ) is over in ~150ms even when spoken slowly, so "slow" also repeats it once.
  if (slow && first === 'ended' && isSingleSound(text)) {
    await pause(350)
    if (!current) return playBuffer(buf)
  }
  return first
}

export const hasRecording = async (text: string) => (await recordedKeys()).has(text)
export { RECORDED_VOICES }

/** Decode clips ahead of time (a whole lesson or quiz) so the first play is instant. */
export async function preload(texts: string[]) {
  const s = getSettings()
  if (s.engine === 'browser') return
  const keys = await recordedKeys()
  const voices: RecordedVoice[] = s.voice === 'mix' ? ['nanami', 'keita'] : [s.voice]
  for (const t of texts) {
    if (!keys.has(t)) continue
    for (const v of voices) loadRecorded(recordedUrl(t, v, s.slow)).catch(() => {})
  }
}

// ---------- 2. VOICEVOX-compatible local engines (AivisSpeech, VOICEVOX) ----------

export type EngineId = Extract<VoiceEngine, 'aivis' | 'voicevox'>
export const ENGINES: Record<EngineId, { base: string; name: string; url: string; port: number }> = {
  aivis: { base: '/aivis', name: 'AivisSpeech', url: 'https://aivis-project.com/', port: 10101 },
  voicevox: { base: '/voicevox', name: 'VOICEVOX', url: 'https://voicevox.hiroshiba.jp/', port: 50021 },
}

export interface EngineSpeaker {
  name: string
  styles: { name: string; id: number }[]
}

export async function engineSpeakers(engine: EngineId): Promise<EngineSpeaker[]> {
  const r = await fetch(`${ENGINES[engine].base}/speakers`)
  if (!r.ok) throw new Error(`speakers ${r.status}`)
  return r.json()
}

async function speakEngine(engine: EngineId, text: string, slow: boolean): Promise<Outcome> {
  const s = getSettings()
  let speaker = engine === 'aivis' ? s.aivisSpeaker : s.speaker
  if (speaker < 0) speaker = (await engineSpeakers(engine))[0]?.styles[0]?.id ?? 0
  const base = ENGINES[engine].base
  const buf = await loadBuffer(`${engine}|${speaker}|${slow}|${text}`, async () => {
    const q = await fetch(`${base}/audio_query?text=${encodeURIComponent(text)}&speaker=${speaker}`, { method: 'POST' })
    if (!q.ok) throw new Error(`audio_query ${q.status}`)
    const query = await q.json()
    if (slow) query.speedScale = 0.75
    const syn = await fetch(`${base}/synthesis?speaker=${speaker}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(query),
    })
    if (!syn.ok) throw new Error(`synthesis ${syn.status}`)
    return syn.arrayBuffer()
  })
  return playBuffer(buf)
}

// ---------- 3. Browser speechSynthesis (last resort) ----------

export function japaneseVoices(): SpeechSynthesisVoice[] {
  if (!('speechSynthesis' in window)) return []
  return speechSynthesis.getVoices().filter(v => v.lang.replace('_', '-').toLowerCase().startsWith('ja'))
}

export function onVoicesChanged(cb: () => void): () => void {
  if (!('speechSynthesis' in window)) return () => {}
  speechSynthesis.addEventListener('voiceschanged', cb)
  return () => speechSynthesis.removeEventListener('voiceschanged', cb)
}

function speakBrowser(text: string, slow: boolean): Promise<void> {
  return new Promise(resolve => {
    if (!('speechSynthesis' in window)) return resolve()
    stopSpeech()
    const u = new SpeechSynthesisUtterance(text)
    u.lang = 'ja-JP'
    u.rate = slow ? 0.6 : 0.9
    const { voiceURI } = getSettings()
    const voices = japaneseVoices()
    const v = voices.find(x => x.voiceURI === voiceURI) ?? voices.find(x => /natural|online|google/i.test(x.name)) ?? voices[0]
    if (v) u.voice = v
    u.onend = () => resolve()
    u.onerror = () => resolve()
    speechSynthesis.speak(u)
  })
}

// ---------- Public API: what the rest of the app calls ----------

let last = { key: '', at: 0 }

/**
 * Speak Japanese with the chosen engine. Falls back: chosen engine → pre-recorded neural → browser voice,
 * so there's always sound even when a local engine isn't running.
 */
export async function speak(text: string, opts: { slow?: boolean; voice?: RecordedVoice; engine?: VoiceEngine } = {}): Promise<void> {
  const s = getSettings()
  const engine = opts.engine ?? s.engine
  const slow = opts.slow ?? s.slow

  // Ignore an identical request within 150ms (double effects, double taps) instead of restarting the clip.
  const key = `${text}|${slow}|${opts.voice ?? ''}|${engine}`
  const now = performance.now()
  if (key === last.key && now - last.at < 150) return
  last = { key, at: now }
  // Lets browser tests answer "which one did you hear?" questions. Stripped from production builds.
  if (import.meta.env.DEV) (window as unknown as { __lastSpoken: string }).__lastSpoken = text

  if (engine === 'aivis' || engine === 'voicevox') {
    try {
      await speakEngine(engine, spokenText(text), slow)
      return
    } catch (e) {
      console.warn(`${ENGINES[engine].name} unavailable, falling back`, e)
    }
  }
  if (engine !== 'browser') {
    try {
      if ((await speakRecorded(text, slow, opts.voice)) !== null) return
    } catch (e) {
      console.warn('Recorded clip failed, falling back', e)
    }
  }
  await speakBrowser(spokenText(text), slow)
}
