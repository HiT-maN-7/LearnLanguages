import { State } from 'ts-fsrs'
import { Glyph, SectionHead, Segmented } from '../components/ui'
import { DECKS, GROUP_LABELS, type Deck, type RowGroup } from '../data/kana'
import { api, useData } from '../lib/api'
import { updateSettings, useSettings } from '../lib/settings'
import { speak } from '../lib/speech'
import { useState } from 'react'

const GROUP_SUBS: Record<RowGroup, string> = {
  basic: 'The 46 core sounds (gojūon).',
  dakuten: 'Add two ticks or a circle and the consonant changes.',
  combo: 'An i-sound kana + a small ya/yu/yo = one syllable.',
  extended: 'Katakana-only combos for sounds Japanese borrowed.',
  special: 'Small っ (a pause) and long vowels, shown in real words.',
}

export function Chart() {
  const settings = useSettings()
  const { data: cards } = useData(() => api.cards())
  const deck: Deck = settings.homeDeck === 'katakana' ? 'katakana' : 'hiragana'
  const groups = [...new Set(DECKS[deck].rows.map(r => r.group))]
  const [picked, setGroup] = useState<RowGroup>('basic')
  const group = groups.includes(picked) ? picked : 'basic'
  const state = new Map(cards?.map(c => [c.id, c.state]))

  return (
    <div className="page">
      <div className="page-title">
        <span className="eyebrow">Reference</span>
        <h1>Kana chart</h1>
      </div>
      <div className="chart-controls">
        <Segmented
          label="Script"
          value={deck}
          onChange={d => updateSettings({ homeDeck: d })}
          options={[{ value: 'hiragana', label: <span lang="ja">ひらがな</span> }, { value: 'katakana', label: <span lang="ja">カタカナ</span> }]}
        />
        <Segmented label="Group" value={group} onChange={setGroup} options={groups.map(g => ({ value: g, label: GROUP_LABELS[g] }))} />
      </div>
      <SectionHead title={`${DECKS[deck].title} · ${GROUP_LABELS[group]}`} sub={<>{GROUP_SUBS[group]} Tap anything to hear it.</>} />
      <div className="chart-legend muted small">
        <span><i className="dot dot-review" /> solid</span>
        <span><i className="dot dot-learning" /> learning</span>
        <span><i className="dot dot-new" /> not yet</span>
      </div>
      <div className="chart card">
        {DECKS[deck].rows.filter(r => r.group === group).map(r => (
          <div key={r.id} className={`chart-row ${group === 'combo' ? 'combo' : ''} ${group === 'special' || group === 'extended' ? 'wide' : ''}`}>
            {r.kana.map(k => {
              const s = state.get(k.id)
              const cls = s === undefined ? 'new' : s === State.Review ? 'review' : 'learning'
              return (
                <button key={k.id} className={`kana-cell ${cls} ${k.kind === 'word' ? 'word' : ''}`} onClick={() => speak(k.kana)} title={k.meaning ?? (k.example ? `${k.example.kana}: ${k.example.meaning}` : k.romaji)}>
                  <Glyph text={k.kana} font={settings.kanaFont} />
                  <small>{k.romaji}{k.meaning ? ` · ${k.meaning}` : ''}</small>
                </button>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}
