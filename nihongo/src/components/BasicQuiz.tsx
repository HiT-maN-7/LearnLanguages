import { Delete, RotateCcw } from 'lucide-react'
import { useEffect, useState } from 'react'
import { tileWritten } from '../data/basic'
import { builtCorrectly, checkWordTyped, questionAudio, type BasicQuestion } from '../lib/basicQuiz'
import type { KanaFont } from '../lib/settings'
import { speak } from '../lib/speech'
import { SentenceView } from './basic'
import { JpText } from './reading'
import { Glyph, SpeakButton } from './ui'

export interface AnswerResult {
  correct: boolean
  /** Stored with the review (max 64 chars). */
  given: string
  /** A typed answer that is another word's reading: "that's さん (3), not さん (Mr./Ms.)". */
  confusedWith?: string
}

export function BasicQuiz({ q, revealed, correct, chosen, font, onAnswer }: {
  q: BasicQuestion
  revealed: boolean
  correct?: boolean
  chosen?: string
  font: KanaFont
  onAnswer: (r: AnswerResult & { chosen?: string }) => void
}) {
  const [typed, setTyped] = useState('')
  const [placed, setPlaced] = useState<string[]>([])
  const item = q.item
  const audio = questionAudio(q)
  const tiles = q.tiles ?? []
  const tileById = new Map(tiles.map(t => [t.id, t]))
  const written = item.type === 'sentence' ? tileWritten(item) : new Map<string, string>()
  const tileFace = (text: string) => <JpText jp={text} written={written.get(text)} inButton />

  const choose = (id: string) => {
    if (revealed) return
    const o = q.options.find(x => x.id === id)
    onAnswer({ correct: id === q.answerId, given: o?.label.slice(0, 64) ?? id, chosen: id })
  }
  const submitTyped = () => {
    if (revealed || !typed.trim() || item.type !== 'word') return
    const r = checkWordTyped(item, typed)
    onAnswer({ correct: r.correct, given: typed.slice(0, 64), confusedWith: r.matched && `${r.matched.kana} (${r.matched.meaning})` })
  }
  const check = () => {
    if (revealed || !placed.length) return
    const texts = placed.map(id => tileById.get(id)!.text)
    onAnswer({ correct: builtCorrectly(q, texts), given: texts.join(' ').slice(0, 64) })
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (revealed || (e.target as HTMLElement).closest('input')) return
      const n = Number(e.key)
      if (q.options.length && n >= 1 && n <= q.options.length) choose(q.options[n - 1].id)
      else if (e.key.toLowerCase() === 'r' && q.mode === 'hear') speak(audio)
      else if (q.mode === 'build' && e.key === 'Backspace') setPlaced(p => p.slice(0, -1))
      else if (q.mode === 'build' && e.key === 'Enter') { e.preventDefault(); check() }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const prompt = (() => {
    switch (q.mode) {
      case 'meaning':
        if (item.type === 'sentence') return <SentenceView s={item} bare={!revealed} size="lg" />
        return <Glyph text={item.type === 'kanji' ? item.char : item.kana} font={font} className={item.type === 'kanji' ? 'glyph-quiz' : 'glyph-quiz-word'} />
      case 'read':
        return item.type === 'word' && <Glyph text={item.kana} font={font} className="glyph-quiz-word" />
      case 'recall':
        return item.type === 'word' && <div className={item.cue ? 'romaji-quiz' : 'en-prompt'}>{item.cue ?? item.meaning}</div>
      case 'hear':
        return revealed
          ? item.type === 'sentence' ? <SentenceView s={item} size="lg" /> : <Glyph text={item.type === 'word' ? item.kana : item.words[0].kana} font={font} className="glyph-quiz-word" />
          : <div className="listen-prompt"><SpeakButton text={audio} size="lg" label="Replay (R)" showSlow /></div>
      case 'reading':
        return <Glyph text={q.word!.written} font={font} className="glyph-quiz-word" />
      case 'particle':
        return item.type === 'sentence' && (
          <div className="particle-prompt">
            <SentenceView s={item} blank={revealed ? undefined : q.blank} size="lg" />
            <span className="muted">"{item.en}"</span>
          </div>
        )
      case 'build':
        return item.type === 'sentence' && <div className="en-prompt">"{item.en}"</div>
    }
  })()

  return (
    <>
      {prompt}

      {q.mode === 'read' && (
        <form className="type-answer" onSubmit={e => { e.preventDefault(); submitTyped() }}>
          <input
            autoFocus
            value={typed}
            onChange={e => setTyped(e.target.value)}
            readOnly={revealed}
            placeholder="romaji…"
            aria-label="Your answer in romaji"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
          />
          {!revealed && <button className="btn primary" type="submit">Check</button>}
        </form>
      )}

      {q.mode === 'build' && (
        <div className="builder">
          <div className={`build-line ${revealed ? (correct ? 'right' : 'wrong') : ''}`} aria-label="Your sentence">
            {placed.length === 0 && <span className="muted small">Tap the blocks below in order</span>}
            {placed.map(id => (
              <button key={id} type="button" className="tile placed" lang="ja" data-text={tileById.get(id)!.text} disabled={revealed} onClick={() => setPlaced(p => p.filter(x => x !== id))}>
                {tileFace(tileById.get(id)!.text)}
              </button>
            ))}
          </div>
          <div className="build-bank">
            {tiles.map(t => (
              <button key={t.id} type="button" className="tile" lang="ja" data-text={t.text} disabled={revealed || placed.includes(t.id)} onClick={() => setPlaced(p => [...p, t.id])}>
                {tileFace(t.text)}
              </button>
            ))}
          </div>
          {!revealed && (
            <div className="build-actions">
              <button type="button" className="btn ghost sm" onClick={() => setPlaced(p => p.slice(0, -1))} disabled={!placed.length}><Delete size={15} /> Undo</button>
              <button type="button" className="btn ghost sm" onClick={() => setPlaced([])} disabled={!placed.length}><RotateCcw size={15} /> Clear</button>
              <button type="button" className="btn primary" onClick={check} disabled={!placed.length}>Check <kbd>Enter</kbd></button>
            </div>
          )}
        </div>
      )}

      {q.options.length > 0 && (
        <div className={`options ${q.options[0].jp ? 'options-jp' : 'options-text'}`}>
          {q.options.map((o, i) => {
            const cls = revealed ? (o.id === q.answerId ? 'right' : o.id === chosen ? 'wrong' : 'dim') : ''
            return (
              <button key={o.id} className={`option ${cls} ${o.jp ? 'option-word' : 'option-text'}`} disabled={revealed} onClick={() => choose(o.id)}>
                <kbd>{i + 1}</kbd>
                {o.jp ? <Glyph text={o.label} font={font} /> : <span className="option-label">{o.label}</span>}
              </button>
            )
          })}
        </div>
      )}
    </>
  )
}
