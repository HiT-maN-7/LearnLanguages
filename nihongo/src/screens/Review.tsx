import { ArrowRight, Clock, GraduationCap, Home as HomeIcon, RotateCcw, Sparkles, Target, Trophy, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Rating } from 'ts-fsrs'
import { ItemDetail } from '../components/basic'
import { BasicQuiz, type AnswerResult } from '../components/BasicQuiz'
import { ReadingProvider, RomajiToggle } from '../components/reading'
import { formatWait, Furigana, Glyph, Sensei, SpeakButton, StatTile } from '../components/ui'
import { basicLesson, LEVEL_NAME, nextBasicLesson, unitLabel, unitOf, UNITS, unitTestId, type BasicItem } from '../data/basic'
import { audioFor, itemLabel, lessonRef, studyItem, type StudyItem } from '../data/items'
import { ALL_KANA, nextRow, rowOf, type Kana } from '../data/kana'
import { api, invalidate, useData } from '../lib/api'
import { basicPrompt, makeBasicQuestion, questionAudio, type BasicQuestion } from '../lib/basicQuiz'
import { checkTyped, isConfusable, makeQuestion, shuffle, type Question } from '../lib/quiz'
import { levelOfItem, resolveReading } from '../lib/reading'
import { say, type Mood } from '../lib/sensei'
import { getSettings, updateSettings, useSettings, type KanaFont } from '../lib/settings'
import { preload, speak } from '../lib/speech'
import { gradeCard, ratingFor } from '../lib/srs'
import type { Nav } from '../nav'

interface Item {
  item: StudyItem
  /** Missed cards come back once at the end of the session. */
  retry: boolean
}

type Q = { kind: 'kana'; q: Question } | { kind: 'basic'; q: BasicQuestion }

interface Feedback {
  correct: boolean
  line: string
  mood: Mood
  chosen?: string
  typed?: string
}

const KANA_PROMPTS: Record<Question['mode'], string> = {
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

/** A unit test samples every kind of item: 40% words, 40% sentences, 20% kanji. */
function unitTestPicks(unitId: string): string[] {
  const u = unitOf(unitId)!
  const items = u.lessons.flatMap(l => l.items)
  const pick = (t: BasicItem['type'], n: number) => shuffle(items.filter(i => i.type === t)).slice(0, n).map(i => i.id)
  const n = u.test.size
  return shuffle([...pick('word', Math.round(n * 0.4)), ...pick('sentence', Math.round(n * 0.4)), ...pick('kanji', n - 2 * Math.round(n * 0.4))])
}

const FONTS: KanaFont[] = ['textbook', 'mincho', 'gothic']
const AUTO_ADVANCE_MS = 1100

/** "わたし (watashi): I, me" — what Sensei names as the right answer. */
function answerLabel(i: StudyItem, withRomaji = true): string {
  if (i.type === 'kana') return `${i.kana.kana} (${i.kana.romaji})`
  if (i.type === 'word') return withRomaji ? `${i.kana} (${i.romaji}): ${i.meaning}` : `${i.kana}: ${i.meaning}`
  if (i.type === 'kanji') return `${i.char}: ${i.meaning}`
  return 'the one below'
}

export function Review({ ids, practice, exam, unit, rowId, nav }: { ids?: string[]; practice?: boolean; exam?: boolean; unit?: string; rowId?: string; nav: Nav }) {
  // Tests and practice never touch the review schedule.
  const test = exam || !!unit
  const graded = !practice && !test
  const settings = useSettings()
  const [queue, setQueue] = useState<Item[]>([])
  const [pos, setPos] = useState(0)
  const [q, setQ] = useState<Q | null>(null)
  const [font, setFont] = useState<KanaFont>(settings.kanaFont)
  const [phase, setPhase] = useState<'loading' | 'intro' | 'ask' | 'feedback' | 'done' | 'error'>('loading')
  const [fb, setFb] = useState<Feedback | null>(null)
  const [results, setResults] = useState<{ item: StudyItem; correct: boolean }[]>([])
  const [saveError, setSaveError] = useState<string | null>(null)
  // The eye button: show romaji for now, whatever the setting says.
  const [peek, setPeek] = useState(false)

  const queueRef = useRef<Item[]>([])
  const learned = useRef(new Set<string>())
  const reps = useRef(new Map<string, number>())
  const started = useRef(0)
  const timer = useRef<number | undefined>(undefined)

  const ask = (index: number) => {
    const { item } = queueRef.current[index]
    const question: Q = item.type === 'kana'
      ? { kind: 'kana', q: makeQuestion(item.kana, learned.current) }
      : { kind: 'basic', q: makeBasicQuestion(item, learned.current) }
    setPos(index)
    setQ(question)
    setFont(settings.fontRoulette ? FONTS[Math.floor(Math.random() * FONTS.length)] : settings.kanaFont)
    setFb(null)
    setPhase('ask')
    started.current = performance.now()
    if (question.kind === 'kana' && question.q.mode === 'listen') speak(item.type === 'kana' ? item.kana.kana : '')
    if (question.kind === 'basic' && question.q.mode === 'hear') speak(questionAudio(question.q))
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
          : unit
            ? unitTestPicks(unit)
            : ids
              ? shuffle(ids)
              : practice
                ? shuffle(all.map(c => c.id)).slice(0, 15)
                : (await api.due(25)).map(c => c.id)
        if (cancelled) return
        const items = picked.flatMap(id => {
          const item = studyItem(id)
          return item ? [{ item, retry: false }] : []
        })
        preload(items.flatMap(i => audioFor(i.item)))
        queueRef.current = items
        setQueue(items)
        if (!items.length) setPhase('done')
        else if (test) setPhase('intro')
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

  /** Everything after an answer: grading, retries, Sensei's verdict, audio. */
  const settle = (r: { correct: boolean; given: string; confusedWith?: string; chosen?: string; typed?: string; extraMs?: number }) => {
    if (!q || phase !== 'ask') return
    const ms = performance.now() - started.current
    const entry = queueRef.current[pos]
    const target = entry.item
    const mode = q.q.mode

    const cardReps = reps.current.get(target.id) ?? 0
    const rating = ratingFor(r.correct, ms, mode, cardReps, r.extraMs)
    if (graded) {
      gradeCard({ cardId: target.id, grade: rating as 1 | 2 | 3 | 4, correct: r.correct, mode, ms: Math.round(ms), given: r.given })
        .then(() => setSaveError(null), (e: Error) => setSaveError(e.message))
      reps.current.set(target.id, cardReps + 1)
    }
    if (!entry.retry) setResults(rs => [...rs, { item: target, correct: r.correct }])
    if (!r.correct && !entry.retry && !test) {
      queueRef.current = [...queueRef.current, { item: target, retry: true }]
      setQueue(queueRef.current)
    }

    let line: string
    let mood: Mood
    // Sensei names the answer with romaji only where romaji is on.
    const withRomaji = peek || target.type === 'kana' || resolveReading(settings, levelOfItem(target)).romaji === 'show'
    if (r.correct) {
      line = say(rating === Rating.Easy ? 'fast' : 'correct', settings.roast)
      mood = rating === Rating.Easy ? 'shocked' : 'proud'
    } else if (r.confusedWith) {
      line = say('confused', settings.roast, { given: r.confusedWith, answer: answerLabel(target, withRomaji) })
      mood = 'shocked'
    } else if (target.type === 'sentence') {
      line = say('wrongSee', settings.roast)
      mood = 'disappointed'
    } else {
      line = say('wrong', settings.roast, { answer: answerLabel(target, withRomaji) })
      mood = 'disappointed'
    }

    setFb({ correct: r.correct, line, mood, chosen: r.chosen, typed: r.typed })
    setPhase('feedback')
    speak(q.kind === 'kana' ? q.q.kana.kana : questionAudio(q.q))
    // Sentences stay on screen when right, too: the breakdown is half the lesson.
    if (r.correct && target.type !== 'sentence') timer.current = window.setTimeout(next, target.type === 'kana' ? AUTO_ADVANCE_MS : AUTO_ADVANCE_MS + 400)
  }

  const answerKana = (question: Question, chosen?: Kana, typed?: string) => {
    let correct: boolean
    let given: Kana | undefined
    if (question.mode === 'read') {
      if (!typed?.trim()) return
      const res = checkTyped(question.kana, typed)
      correct = res.correct
      given = res.matched
    } else {
      given = chosen
      correct = chosen?.id === question.kana.id
    }
    settle({
      correct,
      given: given?.kana ?? typed ?? '',
      confusedWith: !correct && given && isConfusable(question.kana, given) ? `${given.kana} (${given.romaji})` : undefined,
      chosen: chosen?.id,
      typed,
    })
  }

  const answerBasic = (question: BasicQuestion, r: AnswerResult & { chosen?: string }) => {
    const i = question.item
    settle({ ...r, extraMs: question.mode === 'read' && i.type === 'word' ? i.romaji.length * 250 : 0 })
  }

  // Enter continues after an answer. (Each question type handles its own keys while asking.)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (phase === 'feedback' && e.key === 'Enter') {
        e.preventDefault()
        next()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const summary = useMemo(() => {
    if (phase !== 'done' || !results.length) return null
    const right = results.filter(r => r.correct).length
    const pct = right / results.length
    const passMark = exam ? EXAM_PASS : unit ? unitOf(unit)!.test.pass : 1
    const passed = pct >= passMark
    // Passing the last unit of a level gets its own line ("Basic complete").
    const u = unit ? unitOf(unit)! : undefined
    const after = u ? UNITS[UNITS.indexOf(u) + 1] : undefined
    const levelPass = u && after?.level !== u.level ? (u.level === 'basic' ? 'basicComplete' : 'intermediateComplete') : 'unitPass'
    const kind = exam ? (passed ? 'examPass' : 'examFail') : unit ? (passed ? levelPass : 'unitFail') : pct === 1 ? 'sessionPerfect' : pct >= 0.75 ? 'sessionGood' : 'sessionBad'
    const mood: Mood = test ? (passed ? 'proud' : 'disappointed') : pct === 1 ? 'proud' : pct >= 0.75 ? 'smug' : 'disappointed'
    return { right, pct, passed, passMark, line: say(kind, settings.roast), mood, missed: results.filter(r => !r.correct).map(r => r.item) }
  }, [phase, results, settings.roast, exam, unit, test])

  // Record results once, when the session finishes: a test, or the quiz right after a lesson.
  const recorded = useRef(false)
  const [lessonBest, setLessonBest] = useState<{ best: number; attempts: number } | null>(null)
  const [nextUp, setNextUp] = useState<{ at: number; learnedIds: Set<string> } | null>(null)
  useEffect(() => {
    if (!summary || recorded.current) return
    recorded.current = true
    if (exam) {
      const s = getSettings()
      const firstPass = summary.passed && !s.beginnerPassedAt
      updateSettings({
        beginnerBest: Math.max(s.beginnerBest, summary.pct),
        ...(firstPass ? { beginnerPassedAt: new Date().toISOString(), homeDeck: 'basic' as const } : {}),
      })
    }
    const resultId = unit ? unitTestId(unitOf(unit)!) : rowId
    if (resultId) api.lessonResult(resultId, summary.pct).then(r => { setLessonBest(r); invalidate() }, () => {})
    // "What happens next": when do these come back?
    if (graded) {
      api.cards().then(all => {
        const mine = all.filter(c => queueRef.current.some(it => it.item.id === c.id))
        const at = mine.map(c => Date.parse(c.due)).sort((a, b) => a - b)[0]
        if (at) setNextUp({ at, learnedIds: new Set(all.map(c => c.id)) })
      }, () => {})
    }
  }, [exam, unit, rowId, graded, summary])

  if (phase === 'loading') return <div className="skeleton-page" />

  if (phase === 'intro') {
    const u = unit ? unitOf(unit)! : null
    return (
      <div className="page narrow">
        <div className="page-title">
          <span className="eyebrow">{u ? `${LEVEL_NAME[u.level]} · Unit ${u.n}` : 'Beginner · Final'}</span>
          <h1>{u ? `Unit ${u.n} test: ${u.title}` : 'Graduation exam'}</h1>
        </div>
        <Sensei mood="smug" line={say(u ? 'unitTestIntro' : 'examIntro', settings.roast)} />
        <ul className="exam-rules">
          {u ? (
            <>
              <li><strong>{queue.length} questions</strong> from the whole unit: words, sentences and kanji, in every question type.</li>
              <li><strong>Pass mark {Math.round(u.test.pass * 100)}%</strong> ({Math.ceil(queue.length * u.test.pass)} of {queue.length}). No retries during the test.</li>
            </>
          ) : (
            <>
              <li><strong>30 questions:</strong> 12 hiragana, 12 katakana, 6 words with small tsu and long vowels.</li>
              <li><strong>Pass mark 85%</strong> (26 of 30). No retries during the exam.</li>
            </>
          )}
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
    const u = unit ? unitOf(unit) : undefined
    const nextUnit = u ? UNITS[UNITS.indexOf(u) + 1] : undefined
    const lessonTitle = rowId ? lessonRef(rowId)?.title ?? '' : ''
    return (
      <div className="page narrow">
        <div className="page-title">
          <span className="eyebrow">{exam ? 'Graduation exam' : u ? `${unitLabel(u)} test` : rowId ? `Lesson quiz · ${lessonTitle}` : practice ? 'Practice' : 'Review session'}</span>
          <h1>
            {exam
              ? summary.passed ? <><Trophy size={30} className="inline-icon" /> Beginner complete.</> : 'Not yet.'
              : u
                ? summary.passed ? <><Trophy size={30} className="inline-icon" /> {nextUnit?.level === u.level ? `${unitLabel(u)} passed.` : `${LEVEL_NAME[u.level]} complete.`}</> : 'Not yet.'
                : summary.pct === 1 ? 'Flawless.' : summary.pct >= 0.75 ? 'Not bad.' : 'Well. That happened.'}
          </h1>
        </div>
        <Sensei mood={summary.mood} line={summary.line} />
        <div className="tiles tiles-2">
          <StatTile label="Right first try" value={`${summary.right}/${results.length}`} />
          <StatTile
            label={rowId ? 'Lesson score' : 'Accuracy'}
            value={`${Math.round(summary.pct * 100)}%`}
            sub={test ? `Pass mark ${Math.round(summary.passMark * 100)}%` : rowId && lessonBest ? `Best ${Math.round(lessonBest.best * 100)}% · attempt ${lessonBest.attempts}` : undefined}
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
            <h2 className="h-sub">{test ? 'Missed: drill these before retaking' : "Missed: they'll be back soon"}</h2>
            <MissedGrid items={summary.missed} font={settings.kanaFont} />
          </section>
        )}
        {rowId ? (
          <LessonActions rowId={rowId} pct={summary.pct} learnedIds={nextUp?.learnedIds} ids={queueRef.current.filter(i => !i.retry).map(i => i.item.id)} nav={nav} />
        ) : u && summary.passed && nextUnit ? (
          <div className="actions">
            <button className="btn primary" onClick={() => {
              if (nextUnit.level !== u.level) updateSettings({ homeDeck: nextUnit.level })
              nav({ name: 'lesson', rowId: nextUnit.lessons[0].id })
            }}>
              <Sparkles size={17} /> {nextUnit.level === u.level ? `Start Unit ${nextUnit.n}` : `Start ${LEVEL_NAME[nextUnit.level]}: Unit ${nextUnit.n}`}: {nextUnit.title}
            </button>
            <button className="btn secondary" onClick={() => nav({ name: 'home' })}><HomeIcon size={17} /> Home</button>
          </div>
        ) : exam && summary.passed ? (
          <div className="actions">
            <button className="btn primary" onClick={() => nav({ name: 'lesson', rowId: 'u1-hello' })}><Sparkles size={17} /> Start Basic: Unit 1</button>
            <button className="btn secondary" onClick={() => nav({ name: 'home' })}><HomeIcon size={17} /> Home</button>
          </div>
        ) : (
          <div className="actions">
            <button className="btn primary" onClick={() => nav({ name: 'home' })}><HomeIcon size={17} /> Home</button>
            {!test && <button className="btn secondary" onClick={() => nav({ name: 'review', practice: true })}><RotateCcw size={17} /> More practice</button>}
          </div>
        )}
      </div>
    )
  }

  if (!q) return null
  const target = queueRef.current[pos].item
  const revealed = phase === 'feedback'
  const eyebrow = q.kind === 'kana' ? KANA_PROMPTS[q.q.mode] : basicPrompt(q.q)
  const level = target.type === 'kana' ? undefined : levelOfItem(target)

  return (
    <ReadingProvider level={level} peek={peek}>
    <div className="page quiz">
      <div className="quiz-top">
        <button className="icon-btn" onClick={() => nav({ name: 'home' })} aria-label="Quit session" title="Quit"><X size={20} /></button>
        <div className="progress" aria-label={`Question ${pos + 1} of ${queue.length}`}>
          <div style={{ width: `${(pos / queue.length) * 100}%` }} />
        </div>
        <span className="muted small tabular">{practice && <Target size={13} className="inline-icon" />}{test && <GraduationCap size={13} className="inline-icon" />} {Math.min(pos + 1, queue.length)}/{queue.length}</span>
        {target.type !== 'kana' && <RomajiToggle level={level} peek={peek} setPeek={setPeek} />}
      </div>

      <div className={`quiz-card card ${revealed ? (fb?.correct ? 'right' : 'wrong') : ''}`} key={pos} data-item={target.id}>
        <span className="eyebrow">{eyebrow}</span>
        {q.kind === 'kana'
          ? <KanaQuiz q={q.q} revealed={revealed} fb={fb} font={font} onAnswer={(chosen, typed) => answerKana(q.q, chosen, typed)} />
          : <BasicQuiz q={q.q} revealed={revealed} correct={fb?.correct} chosen={fb?.chosen} font={font} onAnswer={r => answerBasic(q.q, r)} />}
      </div>

      {revealed && fb && (
        <div className={`feedback ${fb.correct ? 'right' : 'wrong'}`}>
          <Sensei mood={fb.mood} line={fb.line} compact />
          {target.type === 'kana'
            ? !fb.correct && <KanaDetail k={target.kana} />
            : (!fb.correct || target.type === 'sentence') && <ItemDetail item={target} sentenceShown={q.kind === 'basic' && ['meaning', 'hear', 'particle'].includes(q.q.mode)} />}
          <button className="btn primary" autoFocus onClick={next}>Continue <kbd>Enter</kbd> <ArrowRight size={16} /></button>
        </div>
      )}
      {saveError && <p className="error-text">Couldn't save that answer: {saveError}</p>}
    </div>
    </ReadingProvider>
  )
}

/** The kana question types: read (type), listen, pick, twin. */
function KanaQuiz({ q, revealed, fb, font, onAnswer }: { q: Question; revealed: boolean; fb: Feedback | null; font: KanaFont; onAnswer: (chosen?: Kana, typed?: string) => void }) {
  const [typed, setTyped] = useState('')
  const target = q.kana

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (revealed || q.mode === 'read') return
      const n = Number(e.key)
      if (n >= 1 && n <= q.options.length) onAnswer(q.options[n - 1])
      else if (e.key.toLowerCase() === 'r') speak(target.kana)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <>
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
        <form className="type-answer" onSubmit={e => { e.preventDefault(); if (typed.trim()) onAnswer(undefined, typed) }}>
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
            const cls = revealed ? (o.id === target.id ? 'right' : o.id === fb?.chosen ? 'wrong' : 'dim') : ''
            return (
              <button key={o.id} className={`option ${cls} ${o.kind === 'word' ? 'option-word' : ''}`} disabled={revealed} onClick={() => onAnswer(o)}>
                <kbd>{i + 1}</kbd>
                <Glyph text={o.kana} font={font} />
                {revealed && <small>{o.romaji}</small>}
              </button>
            )
          })}
        </div>
      )}

      {revealed && q.mode !== 'pick' && <span className="romaji-pill">{target.romaji}</span>}
    </>
  )
}

function KanaDetail({ k }: { k: Kana }) {
  return (
    <div className="feedback-extra">
      <p className="mnemonic">{k.mnemonic}</p>
      {k.kind === 'word' && (
        <div className="example-inline">
          <span className="example-inline-word"><Furigana kanji={k.written ?? k.kana} reading={k.kana} /></span>
          <span className="muted">{k.romaji} · {k.meaning}</span>
          <SpeakButton text={k.kana} size="sm" showSlow label="Play word" />
        </div>
      )}
      {k.example && (
        <div className="example-inline">
          <span className="example-inline-word"><Furigana kanji={k.example.written ?? k.example.kana} reading={k.example.kana} /></span>
          <span className="muted">{k.example.meaning}</span>
          <SpeakButton text={k.example.kana} size="sm" label="Play word" />
        </div>
      )}
    </div>
  )
}

function MissedGrid({ items, font }: { items: StudyItem[]; font: KanaFont }) {
  return (
    <div className="kana-grid">
      {items.map(i => {
        const l = itemLabel(i)
        const audio = audioFor(i)[0]
        const long = i.type === 'sentence' || l.jp.length > 4
        return (
          <button key={i.id} className={`kana-cell ${long ? 'missed-long' : ''}`} onClick={() => audio && speak(audio)} title={l.meaning || l.romaji}>
            <Glyph text={l.jp} font={font} />
            <small>{i.type === 'kana' ? l.romaji : l.meaning}</small>
          </button>
        )
      })}
    </div>
  )
}

/** After a lesson's quiz: under 100% → redo it (or just the quiz); 100% → move on. */
function LessonActions({ rowId, pct, ids, learnedIds, nav }: { rowId: string; pct: number; ids: string[]; learnedIds?: Set<string>; nav: Nav }) {
  const settings = useSettings()
  const { data: lessonResults } = useData(api.lessons)
  const basic = basicLesson(rowId)
  if (pct < 1) {
    return (
      <div className="actions">
        <button className="btn primary" onClick={() => nav({ name: 'lesson', rowId })}><RotateCcw size={17} /> Redo the lesson</button>
        <button className="btn secondary" onClick={() => nav({ name: 'review', ids, rowId })}><Target size={17} /> Just the quiz again</button>
        <button className="btn ghost" onClick={() => nav({ name: 'home' })}><HomeIcon size={17} /> Home</button>
      </div>
    )
  }
  const passedTests = new Set((lessonResults ?? []).filter(r => r.rowId.endsWith('-test') && r.best >= (unitOf(r.rowId.replace(/-test$/, ''))?.test.pass ?? 1)).map(r => r.rowId))
  const next = !learnedIds ? undefined
    : basic ? nextBasicLesson(learnedIds, !!settings.beginnerPassedAt, passedTests)
    : nextRow(learnedIds)
  const nextTitle = next ? (basic ? next.title : rowOf(next.id)?.title) : undefined
  const unitDone = basic && !next && learnedIds && unitOf(basic.unit)!.lessons.every(l => l.items.every(i => learnedIds.has(i.id)))
  return (
    <div className="actions">
      {next && next.id !== rowId ? (
        <button className="btn primary" onClick={() => nav({ name: 'lesson', rowId: next.id })}><Sparkles size={17} /> Next lesson: {nextTitle}</button>
      ) : unitDone ? (
        <button className="btn primary" onClick={() => nav({ name: 'review', unit: basic.unit })}><GraduationCap size={17} /> Take the {unitLabel(unitOf(basic.unit)!)} test</button>
      ) : null}
      <button className={`btn ${next || unitDone ? 'secondary' : 'primary'}`} onClick={() => nav({ name: 'home' })}><HomeIcon size={17} /> Home</button>
    </div>
  )
}
