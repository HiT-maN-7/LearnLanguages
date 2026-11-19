import { Eye, EyeOff } from 'lucide-react'
import { useMemo, type ReactNode } from 'react'
import { State } from 'ts-fsrs'
import type { UnitLevel } from '../data/basic'
import { api, useData } from '../lib/api'
import { displaySegments, ReadingContext, resolveReading, useReading, type Reading } from '../lib/reading'
import { useSettings } from '../lib/settings'

/** Kanji whose card has reached long-term review: their furigana can go behind a tap. */
function useSolidKanji(): Set<string> {
  const { data: cards } = useData(() => api.cards())
  return useMemo(() => new Set((cards ?? []).filter(c => c.id.startsWith('kj:') && c.state === State.Review).map(c => c.id.slice(3))), [cards])
}

/**
 * Sets how Japanese is shown for everything inside: the level's romaji and script, from Settings.
 * `peek` shows romaji for now (the eye button), without changing the setting.
 */
export function ReadingProvider({ level, peek = false, children }: { level: UnitLevel | undefined; peek?: boolean; children: ReactNode }) {
  const settings = useSettings()
  const solid = useSolidKanji()
  const value: Reading = useMemo(() => {
    const r = resolveReading(settings, level)
    return { ...r, romaji: peek ? 'show' : r.romaji, solid }
  }, [settings, level, peek, solid])
  return <ReadingContext.Provider value={value}>{children}</ReadingContext.Provider>
}

/** Blurred until hovered, focused or tapped (focus is what a tap gives on a phone). */
function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <span className={`reveal ${className}`} tabIndex={0} title="Tap to show">{children}</span>
}

/** Romaji that follows the reading setting: shown, behind a tap, or left out. */
export function Romaji({ children, className = '' }: { children: ReactNode; className?: string }) {
  const { romaji } = useReading()
  if (romaji === 'hide') return null
  if (romaji === 'tap') return <Reveal className={className}>{children}</Reveal>
  return <span className={className}>{children}</span>
}

/**
 * One block of Japanese: kana, or in kanji mode its written form with furigana. Furigana over kanji the
 * learner knows well (all of a run's kanji solid in reviews) waits behind a tap; everything else shows it.
 */
export function JpText({ jp, written, inButton = false }: { jp: string; written?: string; inButton?: boolean }) {
  const { script, solid } = useReading()
  const segs = displaySegments(jp, written, script)
  if (segs.length === 1 && !segs[0].rt) return <>{jp}</>
  return (
    <>
      {segs.map((s, i) => {
        if (!s.rt) return <span key={i}>{s.text}</span>
        const known = [...s.text].every(c => solid.has(c))
        return (
          <ruby key={i} className={`furigana ${known ? 'known' : ''}`} tabIndex={known && !inButton ? 0 : undefined} title={known ? 'Tap for the reading' : undefined}>
            {s.text}<rt>{s.rt}</rt>
          </ruby>
        )
      })}
    </>
  )
}

/** The eye button: show romaji for now, when the setting has it hidden or behind a tap. */
export function RomajiToggle({ level, peek, setPeek }: { level: UnitLevel | undefined; peek: boolean; setPeek: (p: boolean) => void }) {
  const settings = useSettings()
  if (resolveReading(settings, level).romaji === 'show') return null
  return (
    <button type="button" className="btn ghost sm romaji-toggle" onClick={() => setPeek(!peek)} aria-pressed={peek} title={peek ? 'Back to your romaji setting' : 'Show romaji for now'}>
      {peek ? <EyeOff size={15} /> : <Eye size={15} />} {peek ? 'Hide romaji' : 'Show romaji'}
    </button>
  )
}
