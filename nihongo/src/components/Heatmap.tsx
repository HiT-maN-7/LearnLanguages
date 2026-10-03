import { useMemo, useState } from 'react'
import type { DayStat } from '../lib/types'

const WEEKS = 26
const CELL = 13
const GAP = 3
const DAY_LABELS = ['Mon', '', 'Wed', '', 'Fri', '', '']
/** Sequential buckets for one hue; colors come from --heat-0..4 so dark mode gets its own steps. */
const BUCKETS = [0, 1, 10, 25, 50]
const bucket = (n: number) => BUCKETS.reduce((b, min, i) => (n >= min ? i : b), 0)

const pad = (n: number) => String(n).padStart(2, '0')
const key = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

export function Heatmap({ days }: { days: DayStat[] }) {
  const [tip, setTip] = useState<{ x: number; y: number; d: Date; s?: DayStat } | null>(null)
  const [asTable, setAsTable] = useState(false)
  const byDay = useMemo(() => new Map(days.map(d => [d.day, d])), [days])

  // Columns are weeks (Mon-first), ending with the current week.
  const cells = useMemo(() => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const start = new Date(today)
    start.setDate(start.getDate() - ((today.getDay() + 6) % 7) - (WEEKS - 1) * 7)
    const out: { d: Date; col: number; row: number; future: boolean }[] = []
    for (let i = 0; i < WEEKS * 7; i++) {
      const d = new Date(start)
      d.setDate(start.getDate() + i)
      out.push({ d, col: Math.floor(i / 7), row: i % 7, future: d > today })
    }
    return out
  }, [])

  const months = cells.filter(c => c.row === 0 && c.d.getDate() <= 7)
  const left = 30
  const top = 18
  const width = left + WEEKS * (CELL + GAP)
  const height = top + 7 * (CELL + GAP)
  const active = days.filter(d => d.count > 0).sort((a, b) => b.day.localeCompare(a.day))

  return (
    <div className="heatmap">
      {asTable ? (
        <table className="data-table">
          <thead><tr><th>Day</th><th>Reviews</th><th>Correct</th></tr></thead>
          <tbody>
            {active.length ? active.map(d => (
              <tr key={d.day}><td>{d.day}</td><td>{d.count}</td><td>{Math.round((d.correct / d.count) * 100)}%</td></tr>
            )) : <tr><td colSpan={3} className="muted">No reviews yet.</td></tr>}
          </tbody>
        </table>
      ) : (
        <div className="heatmap-scroll">
          <svg
            width={width} height={height} viewBox={`0 0 ${width} ${height}`}
            role="img" aria-label={`Review activity over the last ${WEEKS} weeks: ${active.length} active days`}
            onPointerLeave={() => setTip(null)}
          >
            {months.map(m => (
              <text key={+m.d} x={left + m.col * (CELL + GAP)} y={11} className="heat-label">
                {m.d.toLocaleString(undefined, { month: 'short' })}
              </text>
            ))}
            {DAY_LABELS.map((l, i) => l && (
              <text key={l} x={0} y={top + i * (CELL + GAP) + CELL - 3} className="heat-label">{l}</text>
            ))}
            {cells.map(c => {
              if (c.future) return null
              const s = byDay.get(key(c.d))
              const x = left + c.col * (CELL + GAP)
              const y = top + c.row * (CELL + GAP)
              return (
                <rect
                  key={+c.d} x={x} y={y} width={CELL} height={CELL} rx={3}
                  className={`heat-${bucket(s?.count ?? 0)} ${tip?.d === c.d ? 'hover' : ''}`}
                  onPointerEnter={() => setTip({ x: x + CELL / 2, y, d: c.d, s })}
                />
              )
            })}
          </svg>
          {tip && (
            <div className="chart-tip" style={{ left: tip.x, top: tip.y }}>
              <strong>{tip.s ? `${tip.s.count} review${tip.s.count === 1 ? '' : 's'}` : 'No reviews'}</strong>
              {tip.s && <span>{Math.round((tip.s.correct / tip.s.count) * 100)}% correct</span>}
              <span className="muted">{tip.d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</span>
            </div>
          )}
        </div>
      )}
      <div className="heatmap-foot">
        <button className="link" onClick={() => setAsTable(t => !t)}>{asTable ? 'Show calendar' : 'Show as table'}</button>
        {!asTable && (
          <div className="heat-legend" aria-hidden>
            <span>Less</span>
            {BUCKETS.map((_, i) => <i key={i} className={`heat-${i}`} />)}
            <span>More</span>
          </div>
        )}
      </div>
    </div>
  )
}
