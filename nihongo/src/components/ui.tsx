import { Snail, Volume2 } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import type { RecordedVoice } from '../lib/audioKeys'
import { FACES, type Mood } from '../lib/sensei'
import type { KanaFont } from '../lib/settings'
import { speak } from '../lib/speech'

/** Red seal stamp (判子). The visual signature of the app. */
export function Hanko({ char, size = 'md' }: { char: string; size?: 'sm' | 'md' | 'lg' }) {
  return <span className={`hanko hanko-${size}`} lang="ja" aria-hidden>{char}</span>
}

export function Sensei({ mood, line, compact = false }: { mood: Mood; line: string; compact?: boolean }) {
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

export function StatTile({ label, value, sub, icon }: { label: string; value: ReactNode; sub?: ReactNode; icon?: ReactNode }) {
  return (
    <div className="tile">
      <div className="tile-label">{icon}{label}</div>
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
