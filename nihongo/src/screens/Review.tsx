import { ArrowRight, Clock, GraduationCap, Home as HomeIcon, RotateCcw, Sparkles, Target, Trophy, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Rating } from 'ts-fsrs'
import { formatWait, Furigana, Glyph, Sensei, SpeakButton, StatTile } from '../components/ui'
import { ALL_KANA, kanaById, nextRow, rowOf, type Kana } from '../data/kana'
import { api, invalidate } from '../lib/api'
import { checkTyped, isConfusable, makeQuestion, shuffle, type Question } from '../lib/quiz'
import { say, type Mood } from '../lib/sensei'
import { updateSettings, useSettings, type KanaFont } from '../lib/settings'
import { preload, speak } from '../lib/speech'
import { gradeCard, ratingFor } from '../lib/srs'
import type { Nav } from '../nav'

interface Item {
  kana: Kana
  /** Missed cards come back once at the end of the session. */
  retry: boolean
}

interface Feedback {
  correct: boolean
  line: string
  mood: Mood
  chosenId?: string
  typed?: string
}

const PROMPTS: Record<Question['mode'], string> = {
  read: 'Type the romaji',
  listen: 'Which one did you hear?',
  pick: 'Which kana is this?',
  twin: 'Same sound in katakana?',
}
const EXAM_PASS = 0.85

/** 12 hiragana + 12 katakana sounds + 6 small-tsu/long-vowel words, shuffled. */
function examPicks(): string[] {
  const pick = (f: (k: Kana) => boolean, n: number) => shuffle(ALL_KANA.filter(f)).slice(0, n).map(k => k.id)
  return shuffle([
    ...pick(k => k.deck === 'hiragana' && k.kind === 'kana', 12),
    ...pick(k => k.deck === 'katakana' && k.kind === 'kana', 12),
    ...pick(k => k.kind === 'word', 6),
  ])
}
const FONTS: KanaFont[] = ['textbook', 'mincho', 'gothic']
const AUTO_ADVANCE_MS = 1100

export function Review({ ids, practice, exam, rowId, nav }: { ids?: string[]; practice?: boolean; exam?: boolean; rowId?: string; nav: Nav }) {
  // Exams and practice never touch the review schedule.
  const graded = !practice && !exam
  const settings = useSettings()
  const [queue, setQueue] = useState<Item[]>([])
  const [pos, setPos] = useState(0)
  const [q, setQ] = useState<Question | null>(null)
  const [font, setFont] = useState<KanaFont>(settings.kanaFont)
  const [phase, setPhase] = useState<'loading' | 'intro' | 'ask' | 'feedback' | 'done' | 'error'>('loading')
  const [fb, setFb] = useState<Feedback | null>(null)
  const [typed, setTyped] = useState('')
  const [results, setResults] = useState<{ kana: Kana; correct: boolean }[]>([])
  const [saveError, setSaveError] = useState<string | null>(null)

  const queueRef = useRef<Item[]>([])
  const learned = useRef(new Set<string>())
  const reps = useRef(new Map<string, number>())
  const started = useRef(0)
  const timer = useRef<number | undefined>(undefined)

  const ask = (index: number) => {
    const item = queueRef.current[index]
    const question = makeQuestion(item.kana, learned.current)
    setPos(index)
    setQ(question)
    setFont(settings.fontRoulette ? FONTS[Math.floor(Math.random() * FONTS.length)] : settings.kanaFont)
    setTyped('')
    setFb(null)
    setPhase('ask')
    started.current = performance.now()
    if (question.mode === 'listen') speak(item.kana.kana)
  }

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const all = await api.cards()
        learned.current = new Set(all.map(c => c.id))
        all.forEach(c => reps.current.set(c.id, c.reps))
        const picked = exam
          ? examPicks()
          : ids
            ? shuffle(ids)
            : practice
              ? shuffle(all.map(c => c.id)).slice(0, 15)
              : (await api.due(25)).map(c => c.id)
        if (cancelled) return
        const items = picked.flatMap(id => {
          const kana = kanaById(id)
          return kana ? [{ kana, retry: false }] : []
        })
        // Everything a session can play: each kana, its options' look-alikes, and example words.
        preload(items.flatMap(i => [i.kana.kana, ...(i.kana.confusables ?? []), ...(i.kana.example ? [i.kana.example.kana] : [])]))
        queueRef.current = items
        setQueue(items)
        if (!items.length) setPhase('done')
        else if (exam) setPhase('intro')
        else ask(0)
      } catch {
        if (!cancelled) setPhase('error')
      }
    })()
    return () => {
      cancelled = true
      window.clearTimeout(timer.current)
    }
    // Session is built once per mount; App remounts this screen for each new session.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const next = () => {
    window.clearTimeout(timer.current)
    const n = pos + 1
    if (n >= queueRef.current.length) setPhase('done')
    else ask(n)
  }

  const answer = (chosen?: Kana) => {
    if (!q || phase !== 'ask') return
    const ms = performance.now() - started.current
    const item = queueRef.current[pos]
    const target = q.kana

    let correct: boolean
    let given: Kana | undefined
    if (q.mode === 'read') {
      if (!typed.trim()) return
      const r = checkTyped(target, typed)
      correct = r.correct
      given = r.matched
    } else {
      given = chosen
      correct = chosen?.id === target.id
    }

    const cardReps = reps.current.get(target.id) ?? 0
    const rating = ratingFor(correct, ms, q.mode, cardReps)
    if (graded) {
      gradeCard({ cardId: target.id, grade: rating as 1 | 2 | 3 | 4, correct, mode: q.mode, ms: Math.round(ms), given: given?.kana ?? typed })
        .then(() => setSaveError(null), (e: Error) => setSaveError(e.message))
      reps.current.set(target.id, cardReps + 1)
    }
    if (!item.retry) setResults(r => [...r, { kana: target, correct }])
    if (!correct && !item.retry && !exam) {
      queueRef.current = [...queueRef.current, { kana: target, retry: true }]
      setQueue(queueRef.current)
    }

    const answerStr = `${target.kana} (${target.romaji})`
    let line: string
    let mood: Mood
    if (correct) {
      line = say(rating === Rating.Easy ? 'fast' : 'correct', settings.roast)
      mood = rating === Rating.Easy ? 'shocked' : 'proud'
    } else if (given && isConfusable(target, given)) {
      line = say('confused', settings.roast, { given: `${given.kana} (${given.romaji})`, answer: answerStr })
      mood = 'shocked'
    } else {
      line = say('wrong', settings.roast, { answer: answerStr })
      mood = 'disappointed'
    }

    setFb({ correct, line, mood, chosenId: chosen?.id, typed })
    setPhase('feedback')
    speak(target.kana)
    if (correct) timer.current = window.setTimeout(next, AUTO_ADVANCE_MS)
  }

  // Keyboard: 1-4 to pick, Enter to continue, R to replay audio.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (phase === 'feedback' && e.key === 'Enter') {
        e.preventDefault()
        next()
      } else if (phase === 'ask' && q && q.mode !== 'read') {
        const n = Number(e.key)
        if (n >= 1 && n <= q.options.length) answer(q.options[n - 1])
        else if (e.key.toLowerCase() === 'r') speak(q.kana.kana)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const summary = useMemo(() => {
    if (phase !== 'done' || !results.length) return null
    const right = results.filter(r => r.correct).length
    const pct = right / results.length
    const passed = pct >= EXAM_PASS
    const kind = exam ? (passed ? 'examPass' : 'examFail') : pct === 1 ? 'sessionPerfect' : pct >= 0.75 ? 'sessionGood' : 'sessionBad'
    const mood: Mood = exam ? (passed ? 'proud' : 'disappointed') : pct === 1 ? 'proud' : pct >= 0.75 ? 'smug' : 'disappointed'
    return { right, pct, passed, line: say(kind, settings.roast), mood, missed: results.filter(r => !r.correct).map(r => r.kana) }
  }, [phase, results, settings.roast, exam])

  // Record results once, when the session finishes: the exam, or the quiz right after a lesson.
  const recorded = useRef(false)
  const [lessonBest, setLessonBest] = useState<{ best: number; attempts: number } | null>(null)
  const [nextUp, setNextUp] = useState<{ at: number; learnedIds: Set<string> } | null>(null)
  useEffect(() => {
    if (!summary || recorded.current) return
    recorded.current = true
    if (exam) {
      updateSettings({
        beginnerBest: Math.max(settings.beginnerBest, summary.pct),
        ...(summary.passed && !settings.beginnerPassedAt ? { beginnerPassedAt: new Date().toISOString() } : {}),
      })
    }
    if (rowId) api.lessonResult(rowId, summary.pct).then(r => { setLessonBest(r); invalidate() }, () => {})
    // "What happens next": when do these characters come back?
    if (graded) {
      api.cards().then(all => {
        const mine = all.filter(c => queueRef.current.some(it => it.kana.id === c.id))
        const at = mine.map(c => Date.parse(c.due)).sort((a, b) => a - b)[0]
        if (at) setNextUp({ at, learnedIds: new Set(all.map(c => c.id)) })
      }, () => {})
    }
  }, [exam, rowId, graded, summary, settings.beginnerBest, settings.beginnerPassedAt])

  if (phase === 'loading') return <div className="skeleton-page" />

  if (phase === 'intro') {
    return (
      <div className="page narrow">
        <div className="page-title">
          <span className="eyebrow">Beginner · Final</span>
          <h1>Graduation exam</h1>
        </div>
        <Sensei mood="smug" line={say('examIntro', settings.roast)} />
        <ul className="exam-rules">
          <li><strong>30 questions:</strong> 12 hiragana, 12 katakana, 6 words with small tsu and long vowels.</li>
          <li><strong>Pass mark 85%</strong> (26 of 30). No retries during the exam.</li>
          <li>Doesn't affect your review schedule. You can retake it anytime.</li>
        </ul>
        <div className="actions">
          <button className="btn primary lg" onClick={() => ask(0)}><GraduationCap size={18} /> Start</button>
          <button className="btn secondary lg" onClick={() => nav({ name: 'home' })}>Not yet</button>
        </div>
      </div>
    )
  }

  if (phase === 'error') {
    return (
      <div className="page narrow">
        <Sensei mood="shocked" line="I can't reach the database. Even I can't grade you without paper. Check that MySQL is running." />
        <div className="actions"><button className="btn primary" onClick={() => nav({ name: 'home' })}><HomeIcon size={17} /> Home</button></div>
      </div>
    )
  }

  if (phase === 'done') {
    if (!summary) {
      return (
        <div className="page narrow">
          <Sensei mood="bored" line={say('noReviews', settings.roast)} />
          <div className="actions">
            <button className="btn primary" onClick={() => nav({ name: 'home' })}><HomeIcon size={17} /> Home</button>
          </div>
        </div>
      )
    }
    return (
      <div className="page narrow">
        <div className="page-title">
          <span className="eyebrow">{exam ? 'Graduation exam' : rowId ? `Lesson quiz · ${rowOf(rowId)?.title ?? ''}` : practice ? 'Practice' : 'Review session'}</span>
          <h1>
            {exam
              ? summary.passed ? <><Trophy size={30} className="inline-icon" /> Beginner complete.</> : 'Not yet.'
              : summary.pct === 1 ? 'Flawless.' : summary.pct >= 0.75 ? 'Not bad.' : 'Well. That happened.'}
          </h1>
        </div>
        <Sensei mood={summary.mood} line={summary.line} />
        <div className="tiles tiles-2">
          <StatTile label="Right first try" value={`${summary.right}/${results.length}`} />
          <StatTile
            label={rowId ? 'Lesson score' : 'Accuracy'}
            value={`${Math.round(summary.pct * 100)}%`}
            sub={exam ? `Pass mark ${EXAM_PASS * 100}%` : rowId && lessonBest ? `Best ${Math.round(lessonBest.best * 100)}% · attempt ${lessonBest.attempts}` : undefined}
          />
        </div>
        {nextUp && (
          <div className="note next-up">
            <Clock size={16} />
            <span>
              <strong>What happens next:</strong> these come back for review in <strong>{formatWait(nextUp.at - Date.now())}</strong>
              {' '}(at {new Date(nextUp.at).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}). Get them right then and the gap grows: tomorrow, then days, then weeks.
              {' '}Home will show a countdown.
            </span>
          </div>
        )}
        {summary.missed.length > 0 && (
          <section>
            <h2 className="h-sub">{exam ? 'Missed: drill these before retaking' : "Missed: they'll be back soon"}</h2>
            <div className="kana-grid">
              {summary.missed.map(k => (
                <button key={k.id} className="kana-cell" onClick={() => speak(k.kana)}>
                  <Glyph text={k.kana} font={settings.kanaFont} />
                  <small>{k.romaji}</small>
                </button>
              ))}
            </div>
          </section>
        )}
        {rowId ? (
          <LessonActions rowId={rowId} pct={summary.pct} learnedIds={nextUp?.learnedIds} ids={queueRef.current.filter(i => !i.retry).map(i => i.kana.id)} nav={nav} />
        ) : (
          <div className="actions">
            <button className="btn primary" onClick={() => nav({ name: 'home' })}><HomeIcon size={17} /> Home</button>
            <button className="btn secondary" onClick={() => nav({ name: 'review', practice: true })}><RotateCcw size={17} /> More practice</button>
          </div>
        )}
      </div>
    )
  }

  if (!q) return null
  const target = q.kana
  const revealed = phase === 'feedback'

  return (
    <div className="page quiz">
      <div className="quiz-top">
        <button className="icon-btn" onClick={() => nav({ name: 'home' })} aria-label="Quit session" title="Quit"><X size={20} /></button>
        <div className="progress" aria-label={`Question ${pos + 1} of ${queue.length}`}>
          <div style={{ width: `${(pos / queue.length) * 100}%` }} />
        </div>
        <span className="muted small tabular">{practice && <Target size={13} className="inline-icon" />}{exam && <GraduationCap size={13} className="inline-icon" />} {Math.min(pos + 1, queue.length)}/{queue.length}</span>
      </div>

      <div className={`quiz-card card ${revealed ? (fb?.correct ? 'right' : 'wrong') : ''}`} key={pos}>
        <span className="eyebrow">{PROMPTS[q.mode]}</span>

        {q.mode === 'read' && <Glyph text={target.kana} font={font} className={target.kind === 'word' ? 'glyph-quiz-word' : 'glyph-quiz'} />}
        {q.mode === 'twin' && (
          <div className="twin-prompt">
            <Glyph text={target.twin!} font={font} className="glyph-quiz" />
            <span className="muted small">hiragana "{target.romaji}"</span>
          </div>
        )}
        {q.mode === 'pick' && <div className="romaji-quiz">{target.romaji}</div>}
        {q.mode === 'listen' && (
          <div className="listen-prompt">
            {revealed ? <Glyph text={target.kana} font={font} className={target.kind === 'word' ? 'glyph-quiz-word' : 'glyph-quiz'} /> : <SpeakButton text={target.kana} size="lg" label="Replay (R)" showSlow />}
          </div>
        )}

        {q.mode === 'read' ? (
          <form className="type-answer" onSubmit={e => { e.preventDefault(); answer() }}>
            <input
              autoFocus
              value={revealed ? fb?.typed ?? typed : typed}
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
        ) : (
          <div className="options">
            {q.options.map((o, i) => {
              const cls = revealed ? (o.id === target.id ? 'right' : o.id === fb?.chosenId ? 'wrong' : 'dim') : ''
              return (
                <button key={o.id} className={`option ${cls} ${o.kind === 'word' ? 'option-word' : ''}`} disabled={revealed} onClick={() => answer(o)}>
                  <kbd>{i + 1}</kbd>
                  <Glyph text={o.kana} font={font} />
                  {revealed && <small>{o.romaji}</small>}
                </button>
              )
            })}
          </div>
        )}

        {revealed && q.mode !== 'pick' && <span className="romaji-pill">{target.romaji}</span>}
      </div>

      {revealed && fb && (
        <div className={`feedback ${fb.correct ? 'right' : 'wrong'}`}>
          <Sensei mood={fb.mood} line={fb.line} compact />
          {!fb.correct && (
            <div className="feedback-extra">
              <p className="mnemonic">{target.mnemonic}</p>
              {target.kind === 'word' && (
                <div className="example-inline">
                  <span className="example-inline-word"><Furigana kanji={target.written ?? target.kana} reading={target.kana} /></span>
                  <span className="muted">{target.romaji} · {target.meaning}</span>
                  <SpeakButton text={target.kana} size="sm" showSlow label="Play word" />
                </div>
              )}
              {target.example && (
                <div className="example-inline">
                  <span className="example-inline-word"><Furigana kanji={target.example.written ?? target.example.kana} reading={target.example.kana} /></span>
                  <span className="muted">{target.example.meaning}</span>
                  <SpeakButton text={target.example.kana} size="sm" label="Play word" />
                </div>
              )}
            </div>
          )}
          <button className="btn primary" autoFocus onClick={next}>Continue <kbd>Enter</kbd> <ArrowRight size={16} /></button>
        </div>
      )}
      {saveError && <p className="error-text">Couldn't save that answer: {saveError}</p>}
    </div>
  )
}

/** After a lesson's quiz: under 100% → redo it (or just the quiz); 100% → move on. */
function LessonActions({ rowId, pct, ids, learnedIds, nav }: { rowId: string; pct: number; ids: string[]; learnedIds?: Set<string>; nav: Nav }) {
  const row = rowOf(rowId)
  const next = learnedIds ? nextRow(learnedIds) : undefined
  if (pct < 1) {
    return (
      <div className="actions">
        <button className="btn primary" onClick={() => nav({ name: 'lesson', rowId })}><RotateCcw size={17} /> Redo the lesson</button>
        <button className="btn secondary" onClick={() => nav({ name: 'review', ids, rowId })}><Target size={17} /> Just the quiz again</button>
        <button className="btn ghost" onClick={() => nav({ name: 'home' })}><HomeIcon size={17} /> Home</button>
      </div>
    )
  }
  return (
    <div className="actions">
      {next && next.id !== row?.id ? (
        <button className="btn primary" onClick={() => nav({ name: 'lesson', rowId: next.id })}><Sparkles size={17} /> Next lesson: {next.title}</button>
      ) : null}
      <button className={`btn ${next ? 'secondary' : 'primary'}`} onClick={() => nav({ name: 'home' })}><HomeIcon size={17} /> Home</button>
    </div>
  )
}
