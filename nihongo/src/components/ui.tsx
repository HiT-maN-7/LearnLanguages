import { Info, Snail, Volume2 } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { RecordedVoice } from '../lib/audioKeys'
import { useReading } from '../lib/reading'
import { FACES, type Mood } from '../lib/sensei'
import type { KanaFont } from '../lib/settings'
import { speak } from '../lib/speech'

/** What the seal characters mean, so nothing on screen is unexplained Japanese. */
const HANKO_MEANING: Record<string, string> = {
  師: "師 (shi): teacher, master. Sensei's seal.",
  日: '日 (hi / ni): sun, day. The first character of 日本 (Nihon), "Japan".',
}

/** Red seal stamp (判子, hanko). The visual signature of the app. */
export function Hanko({ char, size = 'md' }: { char: string; size?: 'sm' | 'md' | 'lg' }) {
  return <span className={`hanko hanko-${size}`} lang="ja" title={HANKO_MEANING[char]} aria-label={HANKO_MEANING[char]}>{char}</span>
}

/**
 * Japanese shown in the interface (not lesson content): always with romaji on top and the meaning
 * on hover / tap, so a beginner is never staring at characters they can't read.
 */
export function Jp({ children, romaji, meaning }: { children: string; romaji: string; meaning: string }) {
  // Inside an Intermediate lesson the romaji follows the reading setting; elsewhere it is always shown.
  const mode = useReading().romaji
  return (
    <span className={`jp ${mode === 'tap' ? 'jp-tap' : ''}`} tabIndex={0} data-tip={meaning} aria-label={`${children} (${romaji}): ${meaning}`}>
      {mode === 'hide' ? <span lang="ja">{children}</span> : <ruby lang="ja">{children}<rt>{romaji}</rt></ruby>}
    </span>
  )
}

/** Kanji with its kana reading on top (furigana). Kanji is never shown bare. */
export function Furigana({ kanji, reading }: { kanji: string; reading: string }) {
  if (kanji === reading) return <span lang="ja">{kanji}</span>
  return <ruby lang="ja" className="furigana">{kanji}<rt>{reading}</rt></ruby>
}

/** Small (i) that explains a thing in a sentence or two, with a link into the guide. */
export function InfoTip({ children, onMore, label = 'What is this?' }: { children: ReactNode; onMore?: () => void; label?: string }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    if (!open) return
    const close = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false)
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('pointerdown', close)
    window.addEventListener('keydown', esc)
    return () => {
      window.removeEventListener('pointerdown', close)
      window.removeEventListener('keydown', esc)
    }
  }, [open])
  return (
    <span className="infotip" ref={ref}>
      <button type="button" className="infotip-btn" onClick={() => setOpen(o => !o)} aria-label={label} aria-expanded={open}>
        <Info size={15} />
      </button>
      {open && (
        <span className="infotip-pop" role="dialog">
          <span>{children}</span>
          {onMore && <button type="button" className="link" onClick={() => { setOpen(false); onMore() }}>Read more in the guide →</button>}
        </span>
      )}
    </span>
  )
}

/** Re-renders every `ms` so countdowns stay live. */
export function useNow(ms = 1000): number {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), ms)
    return () => window.clearInterval(t)
  }, [ms])
  return now
}

/** "4:05", "1 h 20 min", "2 days" */
export function formatWait(msLeft: number): string {
  const s = Math.max(0, Math.round(msLeft / 1000))
  if (s < 3600) return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
  const h = Math.floor(s / 3600)
  if (h < 24) return `${h} h ${Math.floor((s % 3600) / 60)} min`
  const d = Math.round(h / 24)
  return `${d} day${d === 1 ? '' : 's'}`
}

export function Sensei({ mood, line, compact = false }: { mood: Mood; line: ReactNode; compact?: boolean }) {
  return (
    <div className={`sensei sensei-${mood} ${compact ? 'sensei-compact' : ''}`}>
      <Hanko char="師" size={compact ? 'sm' : 'md'} />
      <div className="sensei-bubble">
        <div className="sensei-head">
          <span className="sensei-name">Sensei</span>
          <span className="sensei-face" aria-hidden>{FACES[mood]}</span>
        </div>
        <p>{line}</p>
      </div>
    </div>
  )
}

export function Glyph({ text, font, className = '' }: { text: string; font: KanaFont; className?: string }) {
  return <span className={`glyph font-${font} ${className}`} lang="ja">{text}</span>
}

export function SpeakButton({ text, label = 'Play', size = 'md', voice, showSlow = false, caption }: {
  text: string
  label?: string
  size?: 'sm' | 'md' | 'lg'
  voice?: RecordedVoice
  showSlow?: boolean
  /** Visible text next to the icon (turns the round button into a pill). */
  caption?: string
}) {
  const [playing, setPlaying] = useState<'normal' | 'slow' | null>(null)
  const play = async (slow: boolean) => {
    setPlaying(slow ? 'slow' : 'normal')
    await speak(text, { voice, slow: slow || undefined })
    setPlaying(null)
  }
  const icon = size === 'lg' ? 26 : size === 'sm' ? 16 : 20
  return (
    <span className="speak-group">
      <button type="button" className={`speak speak-${size} ${caption ? 'speak-pill' : ''} ${playing === 'normal' ? 'playing' : ''}`} onClick={() => play(false)} title={label} aria-label={label}>
        <Volume2 size={icon} strokeWidth={2.2} />
        {caption && <span>{caption}</span>}
      </button>
      {showSlow && (
        <button type="button" className={`speak speak-sm speak-slow ${playing === 'slow' ? 'playing' : ''}`} onClick={() => play(true)} title="Play slowly" aria-label="Play slowly">
          <Snail size={16} strokeWidth={2.2} />
        </button>
      )}
    </span>
  )
}

/** Meter as a ring: the unfilled track is a lighter step of the same hue. */
export function ProgressRing({ value, total, size = 132, children }: { value: number; total: number; size?: number; children?: ReactNode }) {
  const stroke = 10
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const pct = total ? value / total : 0
  return (
    <div className="ring" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`${value} of ${total}`}>
        <circle cx={size / 2} cy={size / 2} r={r} className="ring-track" strokeWidth={stroke} fill="none" />
        <circle
          cx={size / 2} cy={size / 2} r={r} className="ring-fill" strokeWidth={stroke} fill="none"
          strokeDasharray={c} strokeDashoffset={c * (1 - pct)} strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      <div className="ring-center">{children}</div>
    </div>
  )
}

export function Meter({ value, label }: { value: number; label?: string }) {
  return (
    <div className="meter" role="meter" aria-valuemin={0} aria-valuemax={1} aria-valuenow={value} aria-label={label}>
      <div style={{ width: `${Math.round(value * 100)}%` }} />
    </div>
  )
}

export function StatTile({ label, value, sub, icon, info }: { label: string; value: ReactNode; sub?: ReactNode; icon?: ReactNode; info?: ReactNode }) {
  return (
    <div className="tile">
      <div className="tile-label">{icon}{label}{info}</div>
      <div className="tile-value">{value}</div>
      {sub && <div className="tile-sub">{sub}</div>}
    </div>
  )
}

export function SectionHead({ title, sub, right }: { title: string; sub?: ReactNode; right?: ReactNode }) {
  return (
    <div className="section-head">
      <div>
        <h2>{title}</h2>
        {sub && <p className="muted">{sub}</p>}
      </div>
      {right}
    </div>
  )
}

export function Segmented<T extends string | number>({ value, options, onChange, label }: {
  value: T
  options: { value: T; label: ReactNode }[]
  onChange: (v: T) => void
  label: string
}) {
  return (
    <div className="segmented" role="radiogroup" aria-label={label}>
      {options.map(o => (
        <button key={String(o.value)} role="radio" aria-checked={o.value === value} className={o.value === value ? 'on' : ''} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  )
}
