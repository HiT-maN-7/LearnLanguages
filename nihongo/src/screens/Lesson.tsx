import { ArrowLeft, ArrowRight, Check, FastForward } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { TracePad } from '../components/TracePad'
import { Furigana, Glyph, Jp, Segmented, Sensei, SpeakButton } from '../components/ui'
import { GROUP_LABELS, kanaByChar, rowOf, type Kana } from '../data/kana'
import { toRomaji } from '../lib/romaji'
import { api, useData } from '../lib/api'
import { say } from '../lib/sensei'
import { useSettings, type KanaFont } from '../lib/settings'
import { preload, speak } from '../lib/speech'
import { addCards } from '../lib/srs'
import type { Nav } from '../nav'

const FONT_OPTIONS: { value: KanaFont; label: string }[] = [
  { value: 'textbook', label: 'Textbook' },
  { value: 'mincho', label: 'Mincho' },
  { value: 'gothic', label: 'Gothic' },
]

const SMALL = 'ゃゅょャュョぁぃぅぇぉァィゥェォ'
/** Split a word into beats (mora). Small ゃ/ァ attach to the kana before; っ and ー are beats of their own. */
function beats(word: string): string[] {
  const out: string[] = []
  for (const ch of word) {
    if (SMALL.includes(ch) && out.length) out[out.length - 1] += ch
    else out.push(ch)
  }
  return out
}

/** っ, ー, and hiragana vowels that lengthen the one before (か+あ, こ+う, せ+い). */
function isSpecialBeat(b: string, prev?: string): boolean {
  if (b === 'っ' || b === 'ッ' || b === 'ー') return true
  if (!prev || !'あいうえお'.includes(b)) return false
  const pv = toRomaji(prev).slice(-1)
  const v = toRomaji(b)
  return pv === v || (pv === 'o' && v === 'u') || (pv === 'e' && v === 'i')
}

function KanaVsKatakana() {
  return (
    <div className="card pad explainer">
      <span className="eyebrow">Before you start: hiragana vs katakana</span>
      <div className="explainer-grid">
        <div>
          <strong lang="ja">ひらがな Hiragana</strong>
          <p className="muted small">Rounded and curvy. Writes native Japanese words and all the grammar bits.</p>
          <p className="explainer-example"><Jp romaji="neko" meaning="cat">ねこ</Jp> · <Jp romaji="tabemasu" meaning="(I) eat">たべます</Jp></p>
        </div>
        <div>
          <strong lang="ja">カタカナ Katakana</strong>
          <p className="muted small">Angular and straight. Writes foreign loanwords, names, brands, sound effects, and EMPHASIS.</p>
          <p className="explainer-example"><Jp romaji="kōhī" meaning="coffee">コーヒー</Jp> · <Jp romaji="terebi" meaning="TV (television)">テレビ</Jp></p>
        </div>
      </div>
      <p className="small">
        <strong>Same sounds, different shapes:</strong> <span lang="ja">あ</span> and <span lang="ja">ア</span> are both "a". You already know every sound, so this is just learning new outfits.
        Katakana adds two extras: <span lang="ja">ー</span> for long vowels, and combos like <span lang="ja">ファ</span> for sounds Japanese didn't have.
      </p>
    </div>
  )
}

function WordBeats({ k }: { k: Kana }) {
  const bs = beats(k.kana)
  return (
    <div className="beats" aria-label={`${bs.length} beats`}>
      <div className="beat-row">
        {bs.map((b, i) => (
          <span key={i} className={`beat ${isSpecialBeat(b, bs[i - 1]) ? 'special' : ''}`} lang="ja">{b}</span>
        ))}
      </div>
      <span className="muted small">{bs.length} beats, each the same length. The highlighted ones are the beats people skip.</span>
    </div>
  )
}

export function Lesson({ rowId, nav }: { rowId: string; nav: Nav }) {
  const settings = useSettings()
  const row = rowOf(rowId)!
  const [i, setI] = useState(0)
  const [font, setFont] = useState<KanaFont>(settings.kanaFont)
  const [saving, setSaving] = useState(false)
  const k = row.kana[i]
  const last = i === row.kana.length - 1
  const isWord = k.kind === 'word'
  const doneLine = useMemo(() => say('lessonDone', settings.roast), [settings.roast])
  const { data: cards } = useData(() => api.cards(row.deck), [row.deck])
  const alreadyLearned = !!cards && row.kana.every(x => cards.some(c => c.id === x.id))
  const quiz = () => nav({ name: 'review', ids: row.kana.map(x => x.id), rowId: row.id })

  // Decode the whole lesson's audio up front so every play is instant.
  useEffect(() => {
    preload(row.kana.flatMap(x => [x.kana, ...(x.example ? [x.example.kana] : []), ...(x.confusables ?? []), ...(x.twin ? [x.twin] : [])]))
  }, [row])

  useEffect(() => {
    if (settings.autoplay) speak(k.kana)
  }, [k.kana, settings.autoplay])

  const finish = async () => {
    setSaving(true)
    try {
      await addCards(row.kana.map(x => x.id), row.deck)
      quiz()
    } finally {
      setSaving(false)
    }
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest('input, select, textarea')) return
      if (e.key === 'ArrowRight' && !last) setI(i + 1)
      else if (e.key === 'ArrowLeft' && i > 0) setI(i - 1)
      else if (e.key === ' ') { e.preventDefault(); speak(k.kana) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [i, last, k.kana])

  return (
    <div className="page lesson">
      <div className="page-head">
        <button className="btn ghost sm" onClick={() => nav({ name: 'home' })}><ArrowLeft size={16} /> Home</button>
        <div className="page-title">
          <span className="eyebrow">{row.deck === 'hiragana' ? 'Hiragana' : 'Katakana'} · {GROUP_LABELS[row.group]}</span>
          <h1>{row.title}</h1>
        </div>
        {alreadyLearned && (
          <button className="btn secondary sm skip-quiz" onClick={quiz} title="You've done this lesson before: jump straight to its quiz">
            <FastForward size={15} /> Skip to quiz
          </button>
        )}
      </div>

      {row.id === 'ka-a' && i === 0 && <KanaVsKatakana />}

      <Sensei mood="smug" line={last ? doneLine : row.intro} compact />

      <div className="steps" role="tablist" aria-label="Items in this lesson">
        {row.kana.map((x, j) => (
          <button key={x.id} role="tab" aria-selected={j === i} className={`step ${j === i ? 'on' : ''} ${j < i ? 'seen' : ''} ${x.kind === 'word' ? 'step-word' : ''}`} onClick={() => setI(j)} lang="ja">
            {x.kana}
          </button>
        ))}
      </div>

      <div className={`lesson-grid ${isWord ? 'lesson-grid-word' : ''}`} key={k.id}>
        <div className="card glyph-card">
          <Glyph text={k.kana} font={font} className={isWord ? 'glyph-word' : 'glyph-hero'} />
          <div className="glyph-meta">
            <span className="romaji-pill">{k.romaji}</span>
            {k.alt && <span className="muted small">also typed {k.alt.join(', ')}</span>}
            {isWord && (
              <span className="glyph-meaning">
                {k.written && <><Furigana kanji={k.written} reading={k.kana} /> · </>}{k.meaning}
              </span>
            )}
          </div>
          <div className="glyph-actions">
            <SpeakButton text={k.kana} size="lg" showSlow label="Play (Space)" />
            <SpeakButton text={k.kana} size="sm" voice="nanami" label="Nanami (female voice)" caption="Nanami" />
            <SpeakButton text={k.kana} size="sm" voice="keita" label="Keita (male voice)" caption="Keita" />
          </div>
          <Segmented label="Typeface" value={font} onChange={setFont} options={FONT_OPTIONS} />
        </div>

        <div className="card info-card">
          <div>
            <span className="eyebrow">{isWord ? 'How it works' : 'Sensei\'s memory trick'}</span>
            <p className="mnemonic">{k.mnemonic}</p>
          </div>

          {isWord && <WordBeats k={k} />}

          {k.twin && (
            <div className="twin">
              <span className="eyebrow">Hiragana twin</span>
              <div className="twin-row">
                <button className="twin-pair" onClick={() => speak(k.kana)} title="Hear it">
                  <span lang="ja" className={`font-${font}`}>{k.twin}</span>
                  <ArrowRight size={16} />
                  <span lang="ja" className={`font-${font}`}>{k.kana}</span>
                </button>
                <span className="muted small">Same sound "{k.romaji}". Different outfit.</span>
              </div>
            </div>
          )}

          {k.example && (
            <div className="example">
              <span className="eyebrow">In a real word</span>
              <div className="example-row">
                <div>
                  <div className="example-word" lang="ja">
                    {k.example.written && k.example.written !== k.example.kana ? (
                      <ruby>{k.example.written}<rt>{k.example.kana}</rt></ruby>
                    ) : k.example.kana}
                  </div>
                  <div className="muted">{k.example.meaning}</div>
                  {k.example.written && /[\u4e00-\u9faf]/.test(k.example.written) && (
                    <div className="kanji-note">Written in kanji. The small kana on top is how it's read. Kanji comes in the next level.</div>
                  )}
                </div>
                <SpeakButton text={k.example.kana} showSlow label="Play word" />
              </div>
            </div>
          )}

          {k.confusables && (
            <div>
              <span className="eyebrow">Don't confuse with</span>
              <div className="chips">
                {k.confusables.map(c => {
                  const ck = kanaByChar(c)
                  return (
                    <button key={c} className="chip chip-kana" onClick={() => speak(c)} title={`Hear ${ck?.romaji}`}>
                      <span lang="ja" className={`font-${font}`}>{c}</span>
                      <small>{ck?.romaji}</small>
                    </button>
                  )
                })}
              </div>
            </div>
          )}
        </div>

        {!isWord && (
          <div className="card trace-card">
            <span className="eyebrow">Trace it a few times</span>
            <TracePad guide={k.kana} font={font} />
          </div>
        )}
      </div>

      <div className="lesson-foot">
        <button className="btn secondary" disabled={i === 0} onClick={() => setI(i - 1)}><ArrowLeft size={17} /> Prev</button>
        <span className="muted small">{i + 1} / {row.kana.length} · ← → to move, Space to replay</span>
        {last ? (
          <button className="btn primary" onClick={finish} disabled={saving}><Check size={17} /> Done, quiz me</button>
        ) : (
          <button className="btn primary" onClick={() => setI(i + 1)}>Next <ArrowRight size={17} /></button>
        )}
      </div>
    </div>
  )
}
