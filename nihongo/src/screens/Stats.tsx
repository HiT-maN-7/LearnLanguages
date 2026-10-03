import { Award, Flame, Target, TrendingUp } from 'lucide-react'
import { State } from 'ts-fsrs'
import { Heatmap } from '../components/Heatmap'
import { Glyph, Meter, SectionHead, Sensei, StatTile } from '../components/ui'
import { ALL_ROWS, DECKS, kanaById } from '../data/kana'
import { api, useData } from '../lib/api'
import { useSettings } from '../lib/settings'
import { speak } from '../lib/speech'

export function Stats() {
  const settings = useSettings()
  const { data: stats } = useData(api.stats)
  const { data: cards } = useData(() => api.cards())
  if (!stats || !cards) return <div className="skeleton-page" />

  const byId = new Map(cards.map(c => [c.id, c]))
  const solid = cards.filter(c => c.state === State.Review).length
  const acc = stats.totalReviews ? stats.totalCorrect / stats.totalReviews : null
  const rows = ALL_ROWS.filter(r => r.kana.some(k => byId.has(k.id)))

  return (
    <div className="page">
      <div className="page-title">
        <span className="eyebrow">Progress</span>
        <h1>Stats</h1>
      </div>

      {stats.totalReviews === 0 && <Sensei mood="bored" line="No data yet. I can't judge what doesn't exist. Do a lesson and come back." compact />}

      <div className="tiles">
        <StatTile icon={<TrendingUp size={15} />} label="Total reviews" value={stats.totalReviews.toLocaleString()} />
        <StatTile icon={<Target size={15} />} label="All-time accuracy" value={acc == null ? '–' : `${Math.round(acc * 100)}%`} sub={`${stats.totalCorrect.toLocaleString()} correct`} />
        <StatTile icon={<Flame size={15} />} label="Current streak" value={stats.streak} sub={`Best ${stats.bestStreak} days`} />
        <StatTile icon={<Award size={15} />} label="Solid kana" value={solid} sub={`of ${cards.length} learned`} />
      </div>

      <section className="card pad">
        <SectionHead title="Activity" sub="Reviews per day, last 26 weeks. Darker means more." />
        <Heatmap days={stats.days} />
      </section>

      <div className="two-col">
        <section className="card pad">
          <SectionHead title="Sensei's watch list" sub="Kana you miss most, worst first." />
          {stats.weakest.length ? (
            <ul className="weak-list">
              {stats.weakest.map(w => {
                const k = kanaById(w.cardId)
                if (!k) return null
                const rate = w.misses / w.total
                return (
                  <li key={w.cardId}>
                    <button className="weak-kana" onClick={() => speak(k.kana)} title="Play">
                      <Glyph text={k.kana} font={settings.kanaFont} />
                    </button>
                    <div className="weak-body">
                      <div className="weak-top"><strong>{k.romaji}</strong><span className="muted small tabular">{w.misses} of {w.total} missed</span></div>
                      <Meter value={rate} label={`${k.kana} miss rate`} />
                    </div>
                  </li>
                )
              })}
            </ul>
          ) : <p className="muted">Nothing missed yet. Suspicious.</p>}
        </section>

        <section className="card pad">
          <SectionHead title="Mastery by row" sub="Share of each row that's in long-term review." />
          {rows.length ? (
            <ul className="mastery-list">
              {rows.map(r => {
                const n = r.kana.filter(k => byId.get(k.id)?.state === State.Review).length
                return (
                  <li key={r.id}>
                    <span className="mastery-label" lang="ja" title={`${DECKS[r.deck].title}: ${r.title}`}>{r.kana.slice(0, r.group === 'special' ? 2 : 5).map(k => k.kana).join(r.group === 'special' || r.group === 'combo' || r.group === 'extended' ? ' ' : '')}</span>
                    <Meter value={n / r.kana.length} label={`${r.title} mastery`} />
                    <span className="muted small tabular">{n}/{r.kana.length}</span>
                  </li>
                )
              })}
            </ul>
          ) : <p className="muted">Learn a row first.</p>}
        </section>
      </div>
    </div>
  )
}
