import { ArrowLeft, ArrowRight, Check, FastForward, Play, Square } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Rich, SentenceView } from '../components/basic'
import { lenient } from '../data/basic/build'
import { ReadingProvider, Romaji, RomajiToggle } from '../components/reading'
import { TracePad } from '../components/TracePad'
import { Furigana, Glyph, Segmented, Sensei, SpeakButton } from '../components/ui'
import { basicItem, basicLesson, itemAudio, KIND_LABEL, LEVEL_NAME, sentenceKana, unitOf, wordAudioKey, type BasicItem, type BasicLesson, type KanjiItem, type Sentence, type Word } from '../data/basic'
import { api, useData } from '../lib/api'
import type { RecordedVoice } from '../lib/audioKeys'
import { say } from '../lib/sensei'
import { useSettings, type KanaFont } from '../lib/settings'
import { preload, speak, stopSpeech } from '../lib/speech'
import { addCards } from '../lib/srs'
import type { Nav } from '../nav'

const FONT_OPTIONS: { value: KanaFont; label: string }[] = [
  { value: 'textbook', label: 'Textbook' },
  { value: 'mincho', label: 'Mincho' },
  { value: 'gothic', label: 'Gothic' },
]

type Step = { kind: 'rule' } | { kind: 'item'; item: BasicItem }

const stepLabel = (s: Step, n: number) =>
  s.kind === 'rule' ? 'Rule' : s.item.type === 'word' ? s.item.kana : s.item.type === 'kanji' ? s.item.char : `S${n}`

export function BasicLessonScreen({ lessonId, nav }: { lessonId: string; nav: Nav }) {
  const settings = useSettings()
  const lesson = basicLesson(lessonId)!
  const unit = unitOf(lesson.unit)!
  const steps: Step[] = useMemo(() => [...(lesson.grammar ? [{ kind: 'rule' as const }] : []), ...lesson.items.map(item => ({ kind: 'item' as const, item }))], [lesson])
  const [i, setI] = useState(0)
  const [font, setFont] = useState<KanaFont>(settings.kanaFont)
  const [saving, setSaving] = useState(false)
  const [peek, setPeek] = useState(false)
  const step = steps[i]
  const last = i === steps.length - 1
  const doneLine = useMemo(() => say('lessonDone', settings.roast), [settings.roast])
  const { data: cards } = useData(() => api.cards(unit.level))
  const alreadyLearned = !!cards && lesson.items.every(x => cards.some(c => c.id === x.id))
  const ids = lesson.items.map(x => x.id)
  const quiz = () => nav({ name: 'review', ids, rowId: lesson.id })

  useEffect(() => {
    preload(lesson.items.flatMap(itemAudio))
  }, [lesson])

  useEffect(() => {
    if (settings.autoplay && step.kind === 'item') speak(itemAudio(step.item)[0])
  }, [step, settings.autoplay])

  const finish = async () => {
    setSaving(true)
    try {
      await addCards(ids, unit.level)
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
      else if (e.key === ' ' && step.kind === 'item') { e.preventDefault(); speak(itemAudio(step.item)[0]) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [i, last, step])

  let sentenceNo = 0
  return (
    <ReadingProvider level={unit.level} peek={peek}>
    <div className="page lesson basic-lesson">
      <div className="page-head">
        <button className="btn ghost sm" onClick={() => nav({ name: 'home' })}><ArrowLeft size={16} /> Home</button>
        <div className="page-title">
          <span className="eyebrow">{LEVEL_NAME[unit.level]} · Unit {unit.n} · {KIND_LABEL[lesson.kind]}</span>
          <h1>{lesson.title}</h1>
        </div>
        <RomajiToggle level={unit.level} peek={peek} setPeek={setPeek} />
        {alreadyLearned && (
          <button className="btn secondary sm skip-quiz" onClick={quiz} title="You've done this lesson before: jump straight to its quiz">
            <FastForward size={15} /> Skip to quiz
          </button>
        )}
      </div>

      <Sensei mood="smug" line={last ? doneLine : <Rich text={lesson.intro} />} compact />

      <div className="steps" role="tablist" aria-label="Steps in this lesson">
        {steps.map((s, j) => {
          if (s.kind === 'item' && s.item.type === 'sentence') sentenceNo++
          return (
            <button key={j} role="tab" aria-selected={j === i} className={`step ${j === i ? 'on' : ''} ${j < i ? 'seen' : ''} ${s.kind === 'rule' || (s.kind === 'item' && s.item.type !== 'kanji') ? 'step-word' : ''}`} onClick={() => setI(j)} lang="ja">
              {stepLabel(s, sentenceNo)}
            </button>
          )
        })}
      </div>

      <div key={i}>
        {step.kind === 'rule' ? <GrammarCard lesson={lesson} />
          : step.item.type === 'word' ? <WordCard w={step.item} font={font} setFont={setFont} />
          : step.item.type === 'sentence' ? <SentenceCard s={step.item} />
          : <KanjiCard k={step.item} font={font} setFont={setFont} />}
      </div>

      <div className="lesson-foot">
        <button className="btn secondary" disabled={i === 0} onClick={() => setI(i - 1)}><ArrowLeft size={17} /> Prev</button>
        <span className="muted small">{i + 1} / {steps.length} · ← → to move, Space to replay</span>
        {last ? (
          <button className="btn primary" onClick={finish} disabled={saving}><Check size={17} /> Done, quiz me</button>
        ) : (
          <button className="btn primary" onClick={() => setI(i + 1)}>Next <ArrowRight size={17} /></button>
        )}
      </div>
    </div>
    </ReadingProvider>
  )
}

function Voices({ text }: { text: string }) {
  return (
    <div className="glyph-actions">
      <SpeakButton text={text} size="lg" showSlow label="Play (Space)" />
      <SpeakButton text={text} size="sm" voice="nanami" label="Nanami (female voice)" caption="Nanami" />
      <SpeakButton text={text} size="sm" voice="keita" label="Keita (male voice)" caption="Keita" />
    </div>
  )
}

/** A number's genuine second readings (よん / し), not the spelling variants we merely accept when typing. */
const otherReadings = (w: Word) =>
  w.group === 'number' ? (w.alt ?? []).filter(a => !lenient(w.romaji).includes(a) && !/^(si|sichi)$/.test(a)) : []

function WordCard({ w, font, setFont }: { w: Word; font: KanaFont; setFont: (f: KanaFont) => void }) {
  return (
    <div className="lesson-grid lesson-grid-word">
      <div className="card glyph-card">
        <Glyph text={w.kana} font={font} className="glyph-word" />
        <div className="glyph-meta">
          <Romaji className="romaji-pill">{w.romaji}</Romaji>
          {otherReadings(w).length > 0 && <Romaji className="muted small">also read {otherReadings(w).join(', ')}</Romaji>}
          <span className="glyph-meaning">{w.meaning}</span>
        </div>
        <Voices text={wordAudioKey(w.kana, w.written)} />
        <Segmented label="Typeface" value={font} onChange={setFont} options={FONT_OPTIONS} />
      </div>
      <div className="card info-card">
        <div>
          <span className="eyebrow">Sensei's notes</span>
          <p className="mnemonic"><Rich text={w.note} /></p>
        </div>
        {w.written && (
          <div className="example">
            <span className="eyebrow">Usually written</span>
            <div className="example-row">
              <div>
                <div className="example-word"><Furigana kanji={w.written} reading={w.kana} /></div>
                <div className="kanji-note">{/[一-龯]/.test(w.written) ? 'With kanji. The small kana on top is how it\'s read. You only need to read the kana for now.' : 'Written like this in everyday text.'}</div>
              </div>
            </div>
          </div>
        )}
        <UsedIn w={w} />
      </div>
    </div>
  )
}

/** A sentence from the unit that uses this word, so it never floats around without context. */
function UsedIn({ w }: { w: Word }) {
  const unit = unitOf(basicLesson(w.lesson)!.unit)!
  // Same kana and, when both have one, the same kanji: はやい "early" (早い) must not borrow the 速い "fast" sentence.
  const s = unit.lessons.flatMap(l => l.items).find((x): x is Sentence => x.type === 'sentence' && x.parts.some(p =>
    p.jp.replace(/[、。]$/, '') === w.kana && (!w.written || !p.written || p.written.replace(/[、。]$/, '') === w.written)))
  if (!s) return null
  return (
    <div>
      <span className="eyebrow">Coming up in a sentence</span>
      <div className="sent-row">
        <SentenceView s={s} />
        <SpeakButton text={sentenceKana(s)} size="sm" label="Play sentence" />
      </div>
      <p className="sent-en">"{s.en}"</p>
    </div>
  )
}

function SentenceCard({ s }: { s: Sentence }) {
  return (
    <div className="card pad sentence-card">
      <span className="eyebrow">Read it block by block: the Japanese, then how it sounds, then what it does</span>
      <SentenceView s={s} size="lg" />
      <p className="sent-en sent-en-lg">"{s.en}"</p>
      <Voices text={sentenceKana(s)} />
      {s.note && <p className="mnemonic"><Rich text={s.note} /></p>}
    </div>
  )
}

function KanjiCard({ k, font, setFont }: { k: KanjiItem; font: KanaFont; setFont: (f: KanaFont) => void }) {
  return (
    <div className="lesson-grid">
      <div className="card glyph-card">
        <Glyph text={k.char} font={font} className="glyph-hero" />
        <div className="glyph-meta">
          <span className="glyph-meaning">{k.meaning}</span>
        </div>
        <ul className="readings">
          {k.readings.map(r => (
            <li key={r.kana}><span className="romaji-pill" lang="ja">{r.kana}</span> <span className="muted small"><Rich text={r.where} /></span></li>
          ))}
        </ul>
        <Segmented label="Typeface" value={font} onChange={setFont} options={FONT_OPTIONS} />
      </div>
      <div className="card info-card">
        <div>
          <span className="eyebrow">Sensei's memory trick</span>
          <p className="mnemonic"><Rich text={k.mnemonic} /></p>
        </div>
        <div>
          <span className="eyebrow">Words you know that use it</span>
          <ul className="kanji-word-list">
            {k.words.map(w => (
              <li key={w.written}>
                <span className="example-word"><Furigana kanji={w.written} reading={w.kana} /></span>
                <span className="muted">{w.meaning}</span>
                <SpeakButton text={wordAudioKey(w.kana, w.written)} size="sm" showSlow label={`Play ${w.kana}`} />
              </li>
            ))}
          </ul>
        </div>
        <p className="muted small">A kanji's reading depends on the word it's in. Learn the words, and the readings come along.</p>
      </div>
      <div className="card trace-card">
        <span className="eyebrow">Trace it a few times</span>
        <TracePad guide={k.char} font={font} />
      </div>
    </div>
  )
}

const DIALOGUE_VOICES: RecordedVoice[] = ['keita', 'nanami']
/** Recurring characters keep their voice in every unit, whoever speaks first. */
const CHARACTER_VOICES: Record<string, RecordedVoice> = { Tanaka: 'keita', Maria: 'nanami', Clerk: 'keita', Teacher: 'keita' }
const voiceFor = (who: string, speakers: string[]) => CHARACTER_VOICES[who] ?? DIALOGUE_VOICES[speakers.indexOf(who) % 2]

function GrammarCard({ lesson }: { lesson: BasicLesson }) {
  const g = lesson.grammar!
  const speakers = [...new Set(g.dialogue?.map(([who]) => who))]
  const [playing, setPlaying] = useState<number | null>(null)
  const stop = useRef(false)

  const playAll = async () => {
    if (playing !== null) {
      stop.current = true
      stopSpeech()
      setPlaying(null)
      return
    }
    stop.current = false
    for (const [n, [who, id]] of (g.dialogue ?? []).entries()) {
      if (stop.current) break
      setPlaying(n)
      const item = basicItem(id)!
      await speak(itemAudio(item)[0], { voice: voiceFor(who, speakers) })
      await new Promise(r => setTimeout(r, 350))
    }
    setPlaying(null)
  }
  useEffect(() => () => { stop.current = true }, [])

  return (
    <div className="card pad grammar-card">
      <span className="eyebrow">The rule</span>
      <div className="pattern" aria-label="Pattern">
        {g.pattern.map((p, i) => (
          <span key={i} className={`pattern-block ${p.particle ? 'particle' : ''}`}>
            <span className="pattern-jp" lang="ja">{p.jp}</span>
            <span className="pattern-gloss">{p.gloss}</span>
          </span>
        ))}
      </div>
      <ul className="grammar-points">
        {g.points.map((p, i) => <li key={i}><Rich text={p} /></li>)}
      </ul>
      {g.dialogue && (
        <div className="dialogue">
          <div className="dialogue-head">
            <span className="eyebrow">The conversation</span>
            <button className="btn secondary sm" onClick={playAll}>{playing !== null ? <><Square size={14} /> Stop</> : <><Play size={14} /> Play it all</>}</button>
          </div>
          {g.dialogue.map(([who, id], n) => {
            const item = basicItem(id)!
            return (
              <div key={n} className={`dialogue-line ${playing === n ? 'on' : ''} ${speakers.indexOf(who) % 2 ? 'right' : ''}`}>
                <span className="dialogue-who">{who}</span>
                <div className="dialogue-bubble">
                  {item.type === 'sentence' ? <SentenceView s={item} /> : item.type === 'word' && <span className="sent-jp" lang="ja">{item.kana}</span>}
                  <span className="muted small">{item.type === 'sentence' ? item.en : item.type === 'word' ? <><Romaji>{item.romaji}</Romaji>: {item.meaning}</> : ''}</span>
                </div>
              </div>
            )
          })}
        </div>
      )}
      <p className="muted small">Next: each example sentence on its own, then a quiz where you build them yourself.</p>
    </div>
  )
}
