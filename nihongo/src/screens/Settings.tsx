import { Check, Database, Download, KeyRound, Loader, LogOut, Play, Power, Trash2, Upload, UserRound } from 'lucide-react'
import { signOut } from '../lib/session'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Glyph, SectionHead, Segmented, Sensei } from '../components/ui'
import { api, invalidate, setAuth } from '../lib/api'
import { RECORDED_VOICES, type RecordedVoice } from '../lib/audioKeys'
import { ROAST_LABELS, say, type RoastLevel } from '../lib/sensei'
import { updateSettings, useSettings, type KanaFont, type VoiceEngine } from '../lib/settings'
import { ENGINES, engineSpeakers, japaneseVoices, onVoicesChanged, speak, type EngineId, type EngineSpeaker } from '../lib/speech'
import type { BackupDTO, EngineStatus, UserDTO } from '../lib/types'
import { speakerLabel, styleLabel } from '../lib/engineNames'

const SAMPLE = 'こんにちは。にほんごを べんきょう しましょう。'

const ENGINE_OPTIONS: { value: VoiceEngine; label: string; desc: string }[] = [
  { value: 'recorded', label: 'Natural (recorded)', desc: 'Neural voices pre-recorded into the project. Natural, instant, works offline.' },
  { value: 'aivis', label: 'AivisSpeech', desc: 'Free local engine with very natural, expressive voices. Runs on your PC; start it below.' },
  { value: 'voicevox', label: 'VOICEVOX', desc: 'Free local engine with dozens of anime-style character voices. Runs on your PC; start it below.' },
  { value: 'browser', label: 'Browser', desc: 'Your browser\'s built-in voice. The robotic fallback.' },
]

const FONTS: { value: KanaFont; label: string }[] = [
  { value: 'textbook', label: 'Textbook' },
  { value: 'mincho', label: 'Mincho' },
  { value: 'gothic', label: 'Gothic' },
]

function EngineVoices({ engine }: { engine: EngineId }) {
  const s = useSettings()
  const [speakers, setSpeakers] = useState<EngineSpeaker[] | 'error' | null>(null)
  useEffect(() => {
    engineSpeakers(engine).then(setSpeakers, () => setSpeakers('error'))
  }, [engine])
  const e = ENGINES[engine]
  const value = engine === 'aivis' ? s.aivisSpeaker : s.speaker

  if (speakers === 'error') return <p className="note warn">{e.name} stopped answering. Start it again above; until then the recorded voices are used.</p>
  if (!speakers) return <p className="muted small">Connecting to {e.name}…</p>
  return (
    <label className="field">
      <span>Speaker · style</span>
      <select value={value} onChange={ev => updateSettings(engine === 'aivis' ? { aivisSpeaker: Number(ev.target.value) } : { speaker: Number(ev.target.value) })}>
        {engine === 'aivis' && <option value={-1}>Default</option>}
        {speakers.flatMap(sp => sp.styles.map(st => <option key={st.id} value={st.id}>{speakerLabel(sp.name)} · {styleLabel(st.name)}</option>))}
      </select>
    </label>
  )
}

function AccountSection({ user }: { user: UserDTO }) {
  const [name, setName] = useState(user.displayName)
  const [cur, setCur] = useState('')
  const [next, setNext] = useState('')
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)

  const saveName = async () => {
    try {
      const u = await api.updateProfile(name)
      setAuth({ status: 'in', user: u })
      setMsg({ ok: true, text: 'Name saved.' })
    } catch (e) {
      setMsg({ ok: false, text: (e as Error).message })
    }
  }
  const changePw = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await api.changePassword(cur, next)
      setCur('')
      setNext('')
      setMsg({ ok: true, text: 'Password changed. Other devices were logged out.' })
    } catch (err) {
      setMsg({ ok: false, text: (err as Error).message })
    }
  }

  return (
    <section className="card pad">
      <SectionHead
        title="Account"
        sub={<>Logged in as <strong>@{user.username}</strong> · member since {new Date(user.createdAt).toLocaleDateString()}</>}
        right={<button className="btn secondary sm" onClick={signOut}><LogOut size={15} /> Log out</button>}
      />
      <div className="field-row">
        <label className="field">
          <span><UserRound size={13} className="inline-icon" /> Display name</span>
          <input value={name} onChange={e => setName(e.target.value)} maxLength={48} />
        </label>
        <button className="btn secondary" onClick={saveName} disabled={!name.trim() || name.trim() === user.displayName}>Save</button>
      </div>
      <form className="field-row" onSubmit={changePw}>
        <label className="field">
          <span><KeyRound size={13} className="inline-icon" /> Current password</span>
          <input type="password" value={cur} onChange={e => setCur(e.target.value)} autoComplete="current-password" required />
        </label>
        <label className="field">
          <span>New password</span>
          <input type="password" value={next} onChange={e => setNext(e.target.value)} autoComplete="new-password" minLength={6} required />
        </label>
        <button className="btn secondary" type="submit">Change password</button>
      </form>
      {msg && <p className={msg.ok ? 'muted small' : 'error-text'} role="status">{msg.text}</p>}
    </section>
  )
}

type Engines = { aivis: EngineStatus; voicevox: EngineStatus }

/** Status line + Start button for a local engine. Engines started here stop when the app server stops. */
function engineState(st?: EngineStatus): { label: string; tone: 'ok' | 'idle' | 'off' } {
  if (!st) return { label: 'Checking…', tone: 'idle' }
  if (st.running) return { label: 'Running', tone: 'ok' }
  if (st.starting) return { label: 'Starting…', tone: 'idle' }
  if (st.installed) return { label: 'Installed · not running', tone: 'idle' }
  return { label: 'Not installed', tone: 'off' }
}

export function Settings({ user }: { user: UserDTO }) {
  const s = useSettings()
  const [engines, setEngines] = useState<Engines | null>(null)
  const refreshEngines = () => api.engines().then(setEngines, () => {})
  useEffect(() => {
    refreshEngines()
    // Poll while anything is starting up (first start downloads a voice model and can take a minute).
    const t = window.setInterval(refreshEngines, 3000)
    return () => window.clearInterval(t)
  }, [])
  const startEngine = async (id: EngineId) => {
    await api.startEngine(id).catch(() => {})
    refreshEngines()
  }
  const [legacy, setLegacy] = useState<{ cards: number; reviews: number } | null>(null)
  const [voices, setVoices] = useState(japaneseVoices)
  const [db, setDb] = useState<{ ok: boolean; text: string } | null>(null)
  const [msg, setMsg] = useState<string | null>(null)
  const file = useRef<HTMLInputElement>(null)
  const sample = useMemo(() => say('wrong', s.roast, { answer: 'あ (a)' }), [s.roast])

  useEffect(() => onVoicesChanged(() => setVoices(japaneseVoices())), [])
  useEffect(() => {
    api.legacy().then(setLegacy, () => {})
  }, [])

  const claim = async () => {
    const r = await api.claimLegacy()
    invalidate()
    setLegacy({ cards: 0, reviews: 0 })
    setMsg(`Moved ${r.cards} cards and ${r.reviews} reviews into your account.`)
  }
  useEffect(() => {
    fetch('/api/health').then(r => r.json()).then(
      h => setDb(h.error ? { ok: false, text: h.error } : { ok: true, text: `MySQL ${h.version} · database "${h.db}"` }),
      () => setDb({ ok: false, text: 'App server not reachable' }),
    )
  }, [])

  const exportBackup = async () => {
    const data = await api.exportAll()
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' }))
    const a = Object.assign(document.createElement('a'), { href: url, download: `nihongo-backup-${new Date().toISOString().slice(0, 10)}.json` })
    a.click()
    URL.revokeObjectURL(url)
    setMsg(`Exported ${data.cards.length} cards and ${data.reviews.length} reviews.`)
  }

  const importBackup = async (f: File) => {
    try {
      const data = JSON.parse(await f.text()) as BackupDTO
      if (data.version !== 1 || !Array.isArray(data.cards)) throw new Error('Not a nihongo backup file')
      if (!confirm(`Replace ALL current progress with this backup (${data.cards.length} cards, ${data.reviews.length} reviews)?`)) return
      const r = await api.importAll(data, 'replace')
      invalidate()
      setMsg(`Restored ${r.cards} cards and ${r.reviews} reviews.`)
    } catch (e) {
      setMsg(`Import failed: ${(e as Error).message}`)
    }
  }

  const reset = async () => {
    if (!confirm(`Delete ALL progress for @${user.username}? Sensei will forget you ever existed. (Sensei is fine with that.)\n\nOther accounts are not affected. Tip: export a backup first.`)) return
    await api.reset()
    invalidate()
    setMsg('Progress wiped. Fresh start.')
  }

  const engine = ENGINE_OPTIONS.find(e => e.value === s.engine)!

  return (
    <div className="page settings">
      <div className="page-title">
        <span className="eyebrow">Make it yours</span>
        <h1>Settings</h1>
      </div>

      <AccountSection user={user} />

      <section className="card pad">
        <SectionHead title="Sensei's attitude" sub="How much emotional damage per wrong answer." />
        <div className="choice-grid">
          {([1, 2, 3] as RoastLevel[]).map(l => (
            <button key={l} className={`choice ${s.roast === l ? 'on' : ''}`} onClick={() => updateSettings({ roast: l })} aria-pressed={s.roast === l}>
              <strong>{ROAST_LABELS[l]}</strong>
              <span className="muted small">{['Supportive. Suspiciously nice.', 'Dry, judgy, still fair.', 'No mercy. You asked for this.'][l - 1]}</span>
            </button>
          ))}
        </div>
        <Sensei mood={s.roast === 3 ? 'shocked' : s.roast === 2 ? 'smug' : 'neutral'} line={sample} compact />
      </section>

      <section className="card pad">
        <SectionHead title="Voice" sub={engine.desc} />
        <div className="choice-grid four">
          {ENGINE_OPTIONS.map(o => {
            const isEngine = o.value === 'aivis' || o.value === 'voicevox'
            const st = isEngine ? engines?.[o.value as EngineId] : undefined
            const state = isEngine ? engineState(st) : null
            const usable = !isEngine || !!st?.running
            return (
              <div key={o.value} className={`choice engine-choice ${s.engine === o.value ? 'on' : ''} ${usable ? '' : 'unavailable'}`}>
                <button className="choice-main" onClick={() => usable && updateSettings({ engine: o.value })} aria-pressed={s.engine === o.value} disabled={!usable} title={usable ? undefined : 'Start it first'}>
                  <strong>{o.label}</strong>
                  {state && <span className={`engine-state ${state.tone}`}>{state.tone === 'ok' ? <Check size={12} /> : st?.starting ? <Loader size={12} className="spin" /> : null}{state.label}</span>}
                </button>
                {isEngine && st?.installed && !st.running && !st.starting && (
                  <button className="btn secondary sm" onClick={() => startEngine(o.value as EngineId)}><Power size={14} /> Start</button>
                )}
                {isEngine && st && !st.installed && <code className="engine-hint">npm run engines:install</code>}
              </div>
            )
          })}
        </div>
        {(engines?.aivis.starting || engines?.voicevox.starting) && (
          <p className="muted small">Starting up. The first start of AivisSpeech downloads a voice model, so give it a minute.</p>
        )}

        {s.engine === 'recorded' && (
          <div className="voice-pick">
            {(Object.keys(RECORDED_VOICES) as RecordedVoice[]).map(v => (
              <div key={v} className={`voice-card ${s.voice === v ? 'on' : ''}`}>
                <button className="voice-main" onClick={() => updateSettings({ voice: v })} aria-pressed={s.voice === v}>
                  <strong>{RECORDED_VOICES[v].split(' (')[0]}</strong>
                  <span className="muted small">{RECORDED_VOICES[v].split(' (')[1]?.replace(')', '')}</span>
                </button>
                <button className="icon-btn" onClick={() => speak(SAMPLE, { voice: v })} aria-label={`Hear ${v}`}><Play size={16} /></button>
              </div>
            ))}
            <div className={`voice-card ${s.voice === 'mix' ? 'on' : ''}`}>
              <button className="voice-main" onClick={() => updateSettings({ voice: 'mix' })} aria-pressed={s.voice === 'mix'}>
                <strong>Mix both</strong>
                <span className="muted small">alternates: trains your ear</span>
              </button>
            </div>
          </div>
        )}
        {(s.engine === 'aivis' || s.engine === 'voicevox') && engines?.[s.engine].running && <EngineVoices engine={s.engine} />}
        {(s.engine === 'aivis' || s.engine === 'voicevox') && engines && !engines[s.engine].running && (
          <p className="note warn">{ENGINES[s.engine].name} isn't running, so the natural recorded voices are used. Press Start above.</p>
        )}
        {s.engine === 'browser' && (
          voices.length ? (
            <label className="field">
              <span>Browser voice</span>
              <select value={s.voiceURI} onChange={e => updateSettings({ voiceURI: e.target.value })}>
                <option value="">Auto (best available)</option>
                {voices.map(v => <option key={v.voiceURI} value={v.voiceURI}>{v.name}</option>)}
              </select>
            </label>
          ) : <p className="note warn">No Japanese browser voice found. Use Chrome or Edge, or switch back to Natural.</p>
        )}

        <div className="field-row">
          <div className="field">
            <span>Speech speed</span>
            <Segmented label="Speech speed" value={s.slow ? 'slow' : 'natural'} onChange={v => updateSettings({ slow: v === 'slow' })} options={[{ value: 'natural', label: 'Natural' }, { value: 'slow', label: 'Slower' }]} />
          </div>
          <label className="switch">
            <input type="checkbox" checked={s.autoplay} onChange={e => updateSettings({ autoplay: e.target.checked })} />
            <span className="switch-track" aria-hidden />
            Auto-play in lessons
          </label>
          <button className="btn secondary" onClick={() => speak(SAMPLE)}><Play size={16} /> Test</button>
        </div>
      </section>

      <section className="card pad">
        <SectionHead title="Reading" sub="How Japanese is shown in lessons and quizzes. Auto follows your level: Basic keeps kana and romaji; from Intermediate, sentences use kanji with readings on top and romaji waits behind a tap." />
        <div className="field-row">
          <div className="field">
            <span>Romaji</span>
            <Segmented label="Romaji" value={s.romaji} onChange={romaji => updateSettings({ romaji })} options={[
              { value: 'auto', label: 'Auto' }, { value: 'show', label: 'Show' }, { value: 'tap', label: 'Tap to reveal' }, { value: 'hide', label: 'Hide' },
            ]} />
            <span className="muted small">{{
              auto: 'Shown in Basic, behind a tap from Intermediate.',
              show: 'Always shown under the Japanese.',
              tap: 'Blurred until you tap (or hover) it.',
              hide: 'Not shown. Every block still has its English meaning. Kana lessons always show romaji.',
            }[s.romaji]}</span>
          </div>
          <div className="field">
            <span>Sentences</span>
            <Segmented label="Sentences" value={s.script} onChange={script => updateSettings({ script })} options={[
              { value: 'auto', label: 'Auto' }, { value: 'kana', label: 'Kana only' }, { value: 'kanji', label: 'Kanji + readings' },
            ]} />
            <span className="muted small">{{
              auto: 'Kana in Basic, kanji with readings from Intermediate.',
              kana: 'Every sentence in kana, as in Basic.',
              kanji: 'Normal written Japanese, with the reading over each kanji. Readings over kanji you know well hide until you tap them.',
            }[s.script]}</span>
          </div>
        </div>
      </section>

      <section className="card pad">
        <SectionHead title="Appearance" />
        <div className="field-row">
          <div className="field">
            <span>Theme</span>
            <Segmented label="Theme" value={s.theme} onChange={theme => updateSettings({ theme })} options={[{ value: 'system', label: 'System' }, { value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }]} />
          </div>
        </div>
        <div className="field">
          <span>Kana typeface</span>
          <div className="choice-grid">
            {FONTS.map(f => (
              <button key={f.value} className={`choice font-choice ${s.kanaFont === f.value ? 'on' : ''}`} onClick={() => updateSettings({ kanaFont: f.value })} aria-pressed={s.kanaFont === f.value}>
                <Glyph text="あさきゆめ" font={f.value} />
                <span className="muted small">{f.label}</span>
              </button>
            ))}
          </div>
        </div>
        <label className="switch">
          <input type="checkbox" checked={s.fontRoulette} onChange={e => updateSettings({ fontRoulette: e.target.checked })} />
          <span className="switch-track" aria-hidden />
          Font roulette in quizzes: learn the shape, not one font
        </label>
      </section>

      <section className="card pad">
        <SectionHead title="Your data" sub="Your progress lives in your local MySQL under your account, so it survives browser resets and follows you to any device on your Wi-Fi." />
        {legacy && legacy.cards + legacy.reviews > 0 && (
          <div className="note warn legacy">
            <span>Found progress saved before accounts existed: <strong>{legacy.cards} cards, {legacy.reviews} reviews</strong>. Move it into this account?</span>
            <button className="btn primary sm" onClick={claim}>Claim it</button>
          </div>
        )}
        {db && (
          <p className={`note ${db.ok ? 'ok' : 'warn'}`}><Database size={15} className="inline-icon" /> {db.text}</p>
        )}
        <div className="actions">
          <button className="btn secondary" onClick={exportBackup}><Download size={16} /> Export backup</button>
          <button className="btn secondary" onClick={() => file.current?.click()}><Upload size={16} /> Restore backup</button>
          <input ref={file} type="file" accept="application/json" hidden onChange={e => { const f = e.target.files?.[0]; if (f) importBackup(f); e.target.value = '' }} />
          <button className="btn danger" onClick={reset}><Trash2 size={16} /> Reset progress</button>
        </div>
        {msg && <p className="muted small" role="status">{msg}</p>}
      </section>
    </div>
  )
}
