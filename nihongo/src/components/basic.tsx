import { Fragment, type ReactNode } from 'react'
import { partRomaji, sentenceKana, wordAudioKey, type BasicItem, type Sentence, type Word } from '../data/basic'
import { JpText, Romaji } from './reading'
import { Furigana, Jp, SpeakButton } from './ui'

/**
 * Lesson text with light markup: {日本|nihon|Japan} becomes <Jp> (romaji on top, meaning on hover),
 * *stars* become bold. Keeps the content files plain strings.
 */
export function Rich({ text }: { text: string }) {
  const out: ReactNode[] = []
  const re = /\{([^|}]+)\|([^|}]+)\|([^}]+)\}|\*([^*]+)\*/g
  let last = 0
  for (const m of text.matchAll(re)) {
    if (m.index > last) out.push(text.slice(last, m.index))
    out.push(m[1] ? <Jp key={m.index} romaji={m[2]} meaning={m[3]}>{m[1]}</Jp> : <strong key={m.index}>{m[4]}</strong>)
    last = m.index + m[0].length
  }
  if (last < text.length) out.push(text.slice(last))
  return <>{out}</>
}

/**
 * A sentence as blocks: kana, romaji and an English gloss under every part, particles marked.
 * `blank` hides one part (fill-the-particle questions); `bare` shows only the kana (reading questions).
 */
export function SentenceView({ s, blank, bare = false, size = 'md' }: { s: Sentence; blank?: number; bare?: boolean; size?: 'md' | 'lg' }) {
  const last = s.parts.length - 1
  const endsWithPunct = /[。？…]$/.test(s.parts[last].jp)
  return (
    <div className={`sent sent-${size} ${bare ? 'sent-bare' : ''}`} aria-label={bare ? undefined : `${sentenceKana(s)}: ${s.en}`}>
      {s.parts.map((p, i) => (
        <span key={i} className={`sent-part ${p.particle ? 'particle' : ''} ${i === blank ? 'blank' : ''}`}>
          <span className="sent-jp" lang="ja">{i === blank ? '?' : <JpText jp={p.jp} written={p.written} />}{i === last && !endsWithPunct ? s.end ?? '。' : ''}</span>
          {!bare && i !== blank && <Romaji className="sent-romaji">{partRomaji(p)}</Romaji>}
          {!bare && i !== blank && <span className="sent-gloss">{p.gloss}</span>}
        </span>
      ))}
    </div>
  )
}

/** A word with its usual written form (furigana), romaji and meaning. */
export function WordLine({ w, speak = true }: { w: Word; speak?: boolean }) {
  return (
    <div className="word-line">
      <span className="word-line-jp" lang="ja">{w.written ? <Furigana kanji={w.written} reading={w.kana} /> : w.kana}</span>
      <span className="word-line-meta">
        <Romaji className="word-line-romaji">{w.romaji}</Romaji>
        <span className="muted">{w.meaning}</span>
      </span>
      {speak && <SpeakButton text={wordAudioKey(w.kana, w.written)} size="sm" showSlow label="Play word" />}
    </div>
  )
}

/**
 * Everything worth knowing about an item: shown after answering. `sentenceShown` skips the breakdown
 * when the question itself already displays it.
 */
export function ItemDetail({ item, sentenceShown = false }: { item: BasicItem; sentenceShown?: boolean }) {
  if (item.type === 'word') {
    return (
      <div className="item-detail">
        <WordLine w={item} />
        <p className="mnemonic"><Rich text={item.note} /></p>
      </div>
    )
  }
  if (item.type === 'sentence') {
    return (
      <div className="item-detail">
        <div className="sent-row">
          {!sentenceShown && <SentenceView s={item} />}
          <SpeakButton text={sentenceKana(item)} size="sm" showSlow label="Play sentence" />
          {sentenceShown && <span className="sent-en">"{item.en}"</span>}
        </div>
        {!sentenceShown && <p className="sent-en">"{item.en}"</p>}
        {item.note && <p className="mnemonic"><Rich text={item.note} /></p>}
      </div>
    )
  }
  return (
    <div className="item-detail">
      <div className="kanji-line">
        <span className="kanji-char font-textbook" lang="ja">{item.char}</span>
        <span><strong>{item.meaning}</strong><br /><span className="muted small">{item.readings.map(r => r.kana).join(' · ')}</span></span>
      </div>
      <div className="kanji-words">
        {item.words.map(w => (
          <Fragment key={w.written}>
            <span className="kanji-word" lang="ja"><Furigana kanji={w.written} reading={w.kana} /></span>
            <span className="muted small">{w.meaning}</span>
            <SpeakButton text={wordAudioKey(w.kana, w.written)} size="sm" label={`Play ${w.kana}`} />
          </Fragment>
        ))}
      </div>
    </div>
  )
}
