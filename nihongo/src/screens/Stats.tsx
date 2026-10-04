import { Award, Flame, Target, TrendingUp } from 'lucide-react'
import { State } from 'ts-fsrs'
import { Heatmap } from '../components/Heatmap'
import { Glyph, Meter, SectionHead, Sensei, StatTile } from '../components/ui'
import { basicLesson } from '../data/basic'
import { ALL_LESSONS, audioFor, itemLabel, studyItem } from '../data/items'
import { rowOf } from '../data/kana'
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
  const lessons = ALL_LESSONS.filter(l => l.ids.some(id => byId.has(id)))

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
        <StatTile icon={<Award size={15} />} label="Solid items" value={solid} sub={`of ${cards.length} learned`} />
      </div>

      <section className="card pad">
        <SectionHead title="Activity" sub="Reviews per day, last 26 weeks. Darker means more." />
        <Heatmap days={stats.days} />
      </section>

      <div className="two-col">
        <section className="card pad">
          <SectionHead title="Sensei's watch list" sub="What you miss most, worst first." />
          {stats.weakest.length ? (
            <ul className="weak-list">
              {stats.weakest.map(w => {
                const item = studyItem(w.cardId)
                if (!item) return null
                const l = itemLabel(item)
                const rate = w.misses / w.total
                return (
                  <li key={w.cardId}>
                    <button className={`weak-kana ${l.jp.length > 2 ? 'weak-long' : ''}`} onClick={() => speak(audioFor(item)[0])} title="Play">
                      <Glyph text={item.type === 'sentence' ? l.jp.slice(0, 6) + '…' : l.jp} font={settings.kanaFont} />
                    </button>
                    <div className="weak-body">
                      <div className="weak-top"><strong className="weak-name">{item.type === 'kana' ? l.romaji : l.meaning}</strong><span className="muted small tabular">{w.misses} of {w.total} missed</span></div>
                      <Meter value={rate} label={`${l.jp} miss rate`} />
                    </div>
                  </li>
                )
              })}
            </ul>
          ) : <p className="muted">Nothing missed yet. Suspicious.</p>}
        </section>

        <section className="card pad">
          <SectionHead title="Mastery by lesson" sub="Share of each lesson that's in long-term review." />
          {lessons.length ? (
            <ul className="mastery-list">
              {lessons.map(l => {
                const n = l.ids.filter(id => byId.get(id)?.state === State.Review).length
                const r = rowOf(l.id)
                return (
                  <li key={l.id}>
                    {r
                      ? <span className="mastery-label" lang="ja" title={l.title}>{r.kana.slice(0, r.group === 'special' ? 2 : 5).map(k => k.kana).join(r.group === 'special' || r.group === 'combo' || r.group === 'extended' ? ' ' : '')}</span>
                      : <span className="mastery-label mastery-label-text" title={`Basic: ${l.title}`}>{basicLesson(l.id)!.title}</span>}
                    <Meter value={n / l.ids.length} label={`${l.title} mastery`} />
                    <span className="muted small tabular">{n}/{l.ids.length}</span>
                  </li>
                )
              })}
            </ul>
          ) : <p className="muted">Finish a lesson first.</p>}
        </section>
      </div>
    </div>
  )
}
