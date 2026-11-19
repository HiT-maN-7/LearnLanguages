import { ArrowRight, BookOpen, Check, Clock, Flame, GraduationCap, Lock, Repeat, RotateCcw, Sparkles, Target, Trophy, X } from 'lucide-react'
import { useEffect, useMemo } from 'react'
import { State } from 'ts-fsrs'
import { formatWait, InfoTip, Jp, Meter, ProgressRing, SectionHead, Segmented, Sensei, StatTile, useNow } from '../components/ui'
import { basicLessonUnlocked, comingNext, itemsOf, KIND_LABEL, LEVEL_NAME, levelDone, nextBasicLesson, PLANNED_UNITS, roadmap, unitLabel, unitLessonsDone, UNITS, unitsOf, unitTestId, type BasicLesson, type Unit, type UnitLevel } from '../data/basic'
import { ALL_LESSONS, lessonOfCard } from '../data/items'
import { ALL_KANA, beginnerComplete, DECKS, GROUP_LABELS, isRowUnlocked, katakanaUnlocked, nextRow, type KanaRow, type RowGroup } from '../data/kana'
import { api, invalidate, useData } from '../lib/api'
import { greeting, say } from '../lib/sensei'
import { updateSettings, useSettings } from '../lib/settings'
import type { LessonResultDTO, UserDTO } from '../lib/types'
import type { Nav } from '../nav'

/** New lessons per day before Sensei tells you to stop. Reviews do the real work. */
export const DAILY_LESSONS = 2

const JOURNEY = [
  { level: 'Beginner', jp: '入門', romaji: 'nyūmon', meaning: 'entry, introduction', modules: ['Hiragana', 'Katakana', 'Graduation exam'], taunt: 'Where everyone starts. Some people stay here forever.' },
  { level: 'Basic', jp: '初級', romaji: 'shokyū', meaning: 'basic level', modules: roadmap('basic').map(m => m.label), taunt: 'Real words, real sentences, first kanji. Unlocks after the graduation exam.' },
  { level: 'Intermediate', jp: '中級', romaji: 'chūkyū', meaning: 'intermediate level', modules: roadmap('intermediate', 8).map(m => m.label), taunt: 'Plain forms, casual speech, and the grammar people actually use. Unlocks after the last Basic test. Start crying now to save time.' },
  { level: 'Conversational', jp: '会話', romaji: 'kaiwa', meaning: 'conversation', modules: ['Shadowing', 'Pitch accent', 'AI role-play'], taunt: 'A grumpy konbini clerk is waiting to judge you.' },
  { level: 'Expert', jp: '上級', romaji: 'jōkyū', meaning: 'advanced level', modules: ['Keigo', 'Slang', 'Kansai-ben', 'News'], taunt: 'Sensei gets more polite as you improve here. It\'s terrifying.' },
]

type Tab = 'hiragana' | 'katakana' | UnitLevel
const LEVEL_SUB: Record<UnitLevel, string> = {
  basic: 'Basic: real words, your first particles and kanji, built on the kana you know.',
  intermediate: 'Intermediate: plain forms, casual speech and the grammar people actually use, built on Basic.',
}

const isToday = (iso: string) => new Date(iso).toDateString() === new Date().toDateString()
const pct = (x: number) => `${Math.round(x * 100)}%`

export function Home({ nav, user }: { nav: Nav; user: UserDTO }) {
  const settings = useSettings()
  const { data: cards } = useData(() => api.cards())
  const { data: stats } = useData(api.stats)
  const { data: lessonList } = useData(api.lessons)
  const now = useNow(1000)

  const view = useMemo(() => {
    if (!cards) return null
    const t = Date.now()
    const byId = new Map(cards.map(c => [c.id, c]))
    const learned = new Set(byId.keys())
    const due = cards.filter(c => Date.parse(c.due) <= t).length
    const nextDue = cards.map(c => Date.parse(c.due)).filter(x => x > t).sort((a, b) => a - b)[0]
    const lessonsToday = new Set(cards.filter(c => isToday(c.added_at)).map(c => lessonOfCard(c.id))).size
    const reviewedToday = stats?.days.find(d => new Date(d.day + 'T00:00').toDateString() === new Date().toDateString())?.count ?? 0
    return { byId, learned, due, nextDue, lessonsToday, reviewedToday }
  }, [cards, stats])

  // When the countdown hits zero, refetch so the reviews unlock without a page refresh.
  useEffect(() => {
    if (view?.nextDue && now >= view.nextDue) invalidate()
  }, [now, view?.nextDue])

  const results = useMemo(() => new Map((lessonList ?? []).map(r => [r.rowId, r])), [lessonList])
  const hello = useMemo(
    () => view && greeting(settings.roast, { due: view.due, streak: stats?.streak ?? 0, learned: view.learned.size, hour: new Date().getHours() }),
    [settings.roast, view?.due, view?.learned.size, stats?.streak], // eslint-disable-line react-hooks/exhaustive-deps
  )
  const capLine = useMemo(() => say('lessonCap', settings.roast), [settings.roast])
  const unlockLine = useMemo(() => say('katakanaUnlocked', settings.roast), [settings.roast])
  const basicLine = useMemo(() => say('basicUnlocked', settings.roast), [settings.roast])
  const interLine = useMemo(() => say('intermediateUnlocked', settings.roast), [settings.roast])

  if (!view || !hello) return <div className="skeleton-page" />

  const { byId, learned, due } = view
  const allDone = beginnerComplete(learned)
  const passed = !!settings.beginnerPassedAt
  const passedTests = new Set(UNITS.filter(u => (results.get(unitTestId(u))?.best ?? 0) >= u.test.pass).map(unitTestId))
  // Kana until Beginner is done; Basic once the graduation exam is passed.
  const nextKana = nextRow(learned)
  const nextBasic = nextBasicLesson(learned, passed, passedTests)
  const next = nextKana
    ? { id: nextKana.id, title: nextKana.title, preview: nextKana.kana.slice(0, 5).map(k => k.kana).join(nextKana.group === 'special' ? '・' : '') }
    : nextBasic ? { id: nextBasic.id, title: nextBasic.title, preview: nextBasic.title } : undefined
  // A unit whose lessons are all done but whose test isn't passed yet.
  const testDue = passed ? UNITS.find(u => unitLessonsDone(u, learned) && !passedTests.has(unitTestId(u))) : undefined
  const overCap = view.lessonsToday >= DAILY_LESSONS
  const kataOpen = katakanaUnlocked(learned)
  const tab: Tab = settings.homeDeck === 'katakana' && kataOpen ? 'katakana' : settings.homeDeck === 'katakana' ? 'hiragana' : settings.homeDeck
  const wait = view.nextDue ? view.nextDue - now : null
  const guide = (section: string) => () => nav({ name: 'guide', section })
  // Most recent learned lesson that isn't perfect yet: worth polishing.
  const polish = ALL_LESSONS
    .filter(l => l.ids.every(id => learned.has(id)) && (results.get(l.id)?.best ?? 0) < 1)
    .sort((a, b) => (results.get(b.id)?.updatedAt ?? '').localeCompare(results.get(a.id)?.updatedAt ?? ''))[0]
  const showWelcome = !settings.welcomeDismissed && learned.size === 0
  // A level is finished when every unit is written and every unit test is passed.
  const basicDone = passed && levelDone('basic', passedTests)
  const interDone = basicDone && levelDone('intermediate', passedTests)
  // The level you're working on now (Intermediate once Basic is done, even before its first unit is written).
  const current: UnitLevel = basicDone ? 'intermediate' : 'basic'
  const learnedIn = (level: UnitLevel) => itemsOf(level).filter(i => learned.has(i.id)).length
  const unitsPassed = (level: UnitLevel) => unitsOf(level).filter(u => passedTests.has(unitTestId(u))).length
  // The ring tracks the current level: kana in Beginner, then Basic items, then Intermediate items once some exist.
  // A level can still be partly unwritten, so the label counts the whole plan: 100% of what exists isn't "done".
  const ringLevel: UnitLevel = current === 'intermediate' && itemsOf('intermediate').length ? 'intermediate' : 'basic'
  const ring = passed
    ? { value: learnedIn(ringLevel), total: itemsOf(ringLevel).length, label: `${LEVEL_NAME[ringLevel]} · ${unitsPassed(ringLevel)} of ${unitsOf(ringLevel).length + PLANNED_UNITS[ringLevel].length} units passed` }
    : { value: ALL_KANA.filter(k => learned.has(k.id)).length, total: ALL_KANA.length, label: 'Beginner phase' }
  const ringPct = pct(ring.value / ring.total)
  const writing = comingNext(current)

  // Today's plan: reviews → one new lesson → polish → (optional) practice.
  type Step = { key: string; state: 'todo' | 'done' | 'wait'; title: string; desc: string; action?: () => void; actionLabel?: string }
  const steps: Step[] = [
    due > 0
      ? { key: 'reviews', state: 'todo', title: `Review ${due} due`, desc: 'Always first. These are about to slip out of your head.', action: () => nav({ name: 'review' }), actionLabel: 'Start' }
      : learned.size === 0
        ? { key: 'reviews', state: 'wait', title: 'Reviews: nothing yet', desc: 'Characters you learn come back here on a schedule. Start with a lesson.' }
        : {
            key: 'reviews',
            state: 'wait',
            title: wait ? `Next reviews unlock in ${formatWait(wait)}` : 'Reviews done',
            desc: wait
              ? `At ${new Date(view.nextDue!).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}. Waiting is the point: recalling just before you forget is what makes it stick.`
              : `${view.reviewedToday} answered today.`,
            action: () => nav({ name: 'review', practice: true }),
            actionLabel: 'Practice now',
          },
    next ? {
      key: 'lesson',
      state: overCap ? 'done' : 'todo',
      title: overCap ? 'New lessons: done for today' : `New lesson: ${next.title}`,
      desc: overCap ? `${view.lessonsToday} lessons today. Let them sink in overnight.` : `${DAILY_LESSONS - view.lessonsToday} left today. About 5 minutes.${due ? ' (Reviews first is better, but your call.)' : ''}`,
      action: overCap ? undefined : () => nav({ name: 'lesson', rowId: next.id }),
      actionLabel: due ? 'Start anyway' : 'Start',
    } : allDone && !passed ? {
      key: 'lesson',
      state: 'todo',
      title: 'Graduation exam',
      desc: 'Every character learned. Pass the exam to unlock the Basic level.',
      action: () => nav({ name: 'review', exam: true }),
      actionLabel: 'Start',
    } : testDue ? {
      key: 'lesson',
      state: 'todo',
      title: `${unitLabel(testDue)} test`,
      desc: `Every lesson in "${testDue.title}" done. Pass the test (${Math.round(testDue.test.pass * 100)}%) to finish the unit.`,
      action: () => nav({ name: 'review', unit: testDue.id }),
      actionLabel: 'Start',
    } : {
      key: 'lesson',
      state: 'done',
      title: passed ? 'All lessons done' : 'Next lesson locked',
      desc: !passed ? 'Finish the current script first.'
        : writing ? `${LEVEL_NAME[current]} Unit ${unitsOf(current).length + 1} (${writing.title}) is being written. Keep your reviews going so nothing slips.`
        : 'Every Intermediate unit is done. The Conversational level is being written; keep your reviews going so nothing slips.',
    },
    ...(polish ? [{
      key: 'polish',
      state: 'todo' as const,
      title: `Polish: ${polish.title}`,
      desc: results.get(polish.id) ? `Best score ${pct(results.get(polish.id)!.best)}. Retry the lesson until it's 100%.` : 'Quiz not finished yet. Retry it to lock in a score.',
      action: () => nav({ name: 'lesson', rowId: polish.id }),
      actionLabel: 'Retry',
    }] : []),
    {
      key: 'practice',
      state: 'todo',
      title: 'Extra practice',
      desc: 'Optional. Random learned characters. Doesn\'t change your review schedule.',
      action: learned.size ? () => nav({ name: 'review', practice: true }) : undefined,
      actionLabel: 'Practice',
    },
  ]
  const firstTodo = steps.findIndex(s => s.state === 'todo' && s.action)

  return (
    <div className="page">
      {showWelcome && (
        <section className="card pad welcome">
          <button className="icon-btn welcome-close" onClick={() => updateSettings({ welcomeDismissed: true })} aria-label="Close welcome"><X size={16} /></button>
          <span className="eyebrow">New here? Start with this</span>
          <h2>How to use this app, in three lines</h2>
          <ol className="guide-steps">
            <li><strong>Do one lesson</strong>: about 5 characters. You'll see, hear and trace each, then take a short quiz.</li>
            <li><strong>Come back for reviews.</strong> Learned characters return on a schedule (10 min, then tomorrow, then days apart). Home shows when.</li>
            <li><strong>Repeat daily.</strong> Reviews first, then at most 2 new lessons. About 15 minutes.</li>
          </ol>
          <div className="actions">
            {next && <button className="btn primary" onClick={() => nav({ name: 'lesson', rowId: next.id })}><Sparkles size={16} /> Start the first lesson</button>}
            <button className="btn secondary" onClick={guide('start')}><BookOpen size={16} /> Read the 1-minute guide</button>
          </div>
        </section>
      )}

      <section className="hero card">
        <div className="hero-main">
          <span className="eyebrow">
            <Jp romaji="okaeri" meaning="welcome back (said when someone comes home)">おかえり</Jp>
            <span className="eyebrow-name"> welcome back, {user.displayName}</span>
          </span>
          <Sensei mood={hello.mood} line={overCap && due === 0 && next ? capLine : hello.line} />
          <div className="hero-cta">
            {due > 0 ? (
              <button className="btn primary lg" onClick={() => nav({ name: 'review' })}>
                <Repeat size={18} /> Review {due} due <ArrowRight size={18} />
              </button>
            ) : next && !overCap ? (
              <button className="btn primary lg" onClick={() => nav({ name: 'lesson', rowId: next.id })}>
                <Sparkles size={18} /> {learned.size ? 'Next lesson' : 'First lesson'}: <span lang="ja">{next.preview}</span>
              </button>
            ) : allDone && !passed ? (
              <button className="btn primary lg" onClick={() => nav({ name: 'review', exam: true })}>
                <GraduationCap size={18} /> Take the graduation exam
              </button>
            ) : testDue ? (
              <button className="btn primary lg" onClick={() => nav({ name: 'review', unit: testDue.id })}>
                <GraduationCap size={18} /> Take the {unitLabel(testDue)} test
              </button>
            ) : learned.size > 0 ? (
              <button className="btn secondary lg" onClick={() => nav({ name: 'review', practice: true })}>
                <Target size={18} /> Practice now
              </button>
            ) : null}
          </div>
          {due === 0 && wait !== null && (
            <p className="muted small countdown"><Clock size={14} className="inline-icon" /> Next reviews unlock in <strong className="tabular">{formatWait(wait)}</strong></p>
          )}
        </div>
        <div className="hero-side">
          <ProgressRing value={ring.value} total={ring.total} size={132}>
            <span className={`ring-value ${ringPct.length > 3 ? 'ring-value-long' : ''}`}>{ringPct}</span>
            <span className="ring-total">{ring.value} of {ring.total}</span>
          </ProgressRing>
          <span className="muted small">{ring.label}</span>
        </div>
      </section>

      <section className="card pad plan">
        <SectionHead
          title="Today's plan"
          sub="Do these in order. Reviews before new stuff: that's what makes it stick."
          right={<InfoTip onMore={guide('start')}>Reviews bring back what you learned right before you'd forget it. New lessons add characters. Two a day is plenty; reviews do the heavy lifting.</InfoTip>}
        />
        <ol className="plan-steps">
          {steps.map((s, i) => (
            <li key={s.key} className={`plan-step ${s.state}`}>
              <span className="plan-num" aria-hidden>{s.state === 'done' ? <Check size={15} /> : s.state === 'wait' ? <Clock size={14} /> : i + 1}</span>
              <div className="plan-body">
                <strong>{s.title}</strong>
                <span className="muted small">{s.desc}</span>
              </div>
              {s.action && s.state !== 'done' && (
                <button className={`btn sm ${i === firstTodo ? 'primary' : 'secondary'}`} onClick={s.action}>
                  {s.actionLabel} <ArrowRight size={14} />
                </button>
              )}
            </li>
          ))}
        </ol>
      </section>

      {/* Units waiting for their test; if none, just the most recently finished one. */}
      {(() => {
        const ready = UNITS.filter(u => passed && unitLessonsDone(u, learned))
        const waiting = ready.filter(u => !passedTests.has(unitTestId(u)))
        return waiting.length ? waiting : ready.slice(-1)
      })().map(u => {
        const best = results.get(unitTestId(u))?.best
        const ok = passedTests.has(unitTestId(u))
        return (
          <section key={u.id} className={`card pad exam-card ${ok ? 'passed' : ''}`}>
            <div className="exam-icon">{ok ? <Trophy size={24} /> : <GraduationCap size={24} />}</div>
            <div className="exam-body">
              <h2>{ok ? `${unitLabel(u)} complete` : `${unitLabel(u)} test`}</h2>
              <p className="muted">
                {ok
                  ? `Passed · best ${pct(best!)}. You can ${u.canDo} now. Keep the reviews going.`
                  : `${u.test.size} questions from the whole unit: words, sentences and kanji. Score ${pct(u.test.pass)} to finish it.${best != null ? ` Best so far ${pct(best)}.` : ''}`}
              </p>
            </div>
            <button className={`btn ${ok ? 'secondary' : 'primary'}`} onClick={() => nav({ name: 'review', unit: u.id })}>
              {ok ? 'Retake' : 'Start test'} <ArrowRight size={16} />
            </button>
          </section>
        )
      })}

      {allDone && !(passed && (tab === 'basic' || tab === 'intermediate')) && (
        <section className={`card pad exam-card ${passed ? 'passed' : ''}`}>
          <div className="exam-icon">{passed ? <Trophy size={24} /> : <GraduationCap size={24} />}</div>
          <div className="exam-body">
            <h2>{passed ? 'Beginner complete' : 'Graduation exam'}</h2>
            <p className="muted">
              {passed
                ? `Passed on ${new Date(settings.beginnerPassedAt!).toLocaleDateString()} · best ${pct(settings.beginnerBest)}. You can read both scripts. Keep your reviews going.`
                : '30 questions across hiragana, katakana and the っ / long-vowel words. Score 85% to finish the Beginner phase.'}
            </p>
          </div>
          <button className={`btn ${passed ? 'secondary' : 'primary'}`} onClick={() => nav({ name: 'review', exam: true })}>
            {passed ? 'Retake' : 'Start exam'} <ArrowRight size={16} />
          </button>
        </section>
      )}

      <div className="tiles">
        <StatTile
          icon={<Repeat size={15} />}
          label="Due now"
          value={due}
          sub={due ? 'Waiting for you' : wait ? `next in ${formatWait(wait)}` : 'All clear'}
          info={<InfoTip onMore={guide('reviews')}>"Due" means a character's review time has arrived. Each one comes back on its own schedule: minutes after a lesson, then days, then weeks.</InfoTip>}
        />
        <StatTile icon={<Flame size={15} />} label="Day streak" value={stats?.streak ?? 0} sub={`Best ${stats?.bestStreak ?? 0}`} />
        <StatTile icon={<Sparkles size={15} />} label="Lessons today" value={`${view.lessonsToday}/${DAILY_LESSONS}`} sub="recommended max" />
        <StatTile icon={<Check size={15} />} label="Total reviews" value={(stats?.totalReviews ?? 0).toLocaleString()} sub="since day one" />
      </div>

      <section>
        <SectionHead
          title="Lessons"
          sub={tab === 'hiragana'
            ? 'Hiragana first: the rounded script for native Japanese words and grammar.'
            : tab === 'katakana'
              ? 'Katakana: the angular script for loanwords, names and emphasis. Same sounds as hiragana, new shapes.'
              : LEVEL_SUB[tab]}
          right={
            <Segmented
              label="Lessons"
              value={tab}
              onChange={d => updateSettings({ homeDeck: d })}
              options={[
                { value: 'hiragana', label: <><span lang="ja">ひらがな</span> <span className="seg-sub">Hiragana</span></> },
                { value: 'katakana', label: <>{!kataOpen && <Lock size={12} />}<span lang="ja">カタカナ</span> <span className="seg-sub">Katakana</span></> },
                { value: 'basic', label: <>{!passed && <Lock size={12} />}<span lang="ja">初級</span> <span className="seg-sub">Basic</span></> },
                { value: 'intermediate', label: <>{!basicDone && <Lock size={12} />}<span lang="ja">中級</span> <span className="seg-sub">Intermediate</span></> },
              ]}
            />
          }
        />
        {tab === 'basic' || tab === 'intermediate' ? (
          (tab === 'basic' ? passed : basicDone) ? (
            <>
              {learnedIn(tab) === 0 && unitsOf(tab).length > 0 && <Sensei mood="proud" line={tab === 'basic' ? basicLine : interLine} compact />}
              {unitsOf(tab).map(u => <UnitLessons key={u.id} unit={u} learned={learned} byId={byId} next={nextBasic} results={results} passedTests={passedTests} nav={nav} />)}
              <div className="card pad locked-note">
                <Lock size={20} />
                <div>
                  {comingNext(tab) ? (
                    <>
                      <strong>Unit {unitsOf(tab).length + 1}: {comingNext(tab).title} (coming next)</strong>
                      <p className="muted small">{comingNext(tab).blurb} Sensei is writing it. Slowly. Out of spite.</p>
                    </>
                  ) : tab === 'basic' ? (
                    <>
                      <strong>That's all of Basic. Next level: Intermediate (<Jp romaji="chūkyū" meaning="intermediate level">中級</Jp>)</strong>
                      <p className="muted small">{basicDone ? 'Unlocked: switch to the Intermediate tab above.' : 'Pass every Basic unit test to open it.'} Plain forms, casual speech, permission, comparisons and more.</p>
                    </>
                  ) : (
                    <>
                      <strong>That's all of Intermediate. Next level: Conversational (<Jp romaji="kaiwa" meaning="conversation">会話</Jp>)</strong>
                      <p className="muted small">Shadowing, pitch accent and role-play. Sensei is writing it. Keep your reviews going until then.</p>
                    </>
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className="card pad locked-note">
              <Lock size={20} />
              <div>
                {tab === 'basic' ? (
                  <>
                    <strong>Basic unlocks after the Beginner graduation exam.</strong>
                    <p className="muted small">Every Basic lesson is written in kana, so you need both scripts first. {ALL_KANA.filter(k => learned.has(k.id)).length}/{ALL_KANA.length} kana learned so far.</p>
                  </>
                ) : (
                  <>
                    <strong>Intermediate unlocks after the last Basic unit test.</strong>
                    <p className="muted small">It builds straight on Basic's verbs, adjectives and the て-form. {passed ? `${unitsPassed('basic')}/${unitsOf('basic').length} Basic unit tests passed so far.` : 'Finish Beginner and Basic first.'}</p>
                  </>
                )}
              </div>
            </div>
          )
        ) : tab === 'katakana' && !kataOpen ? (
          <div className="card pad locked-note">
            <Lock size={20} />
            <div>
              <strong>Katakana unlocks after the 46 basic hiragana.</strong>
              <p className="muted small">They share the same sounds, so learning hiragana first makes katakana about twice as fast. {DECKS.hiragana.rows.filter(r => r.group === 'basic').filter(r => r.kana.every(k => learned.has(k.id))).length}/10 basic hiragana lessons done.</p>
            </div>
          </div>
        ) : (
          <>
            {tab === 'katakana' && learned.size > 0 && !DECKS.katakana.rows[0].kana.some(k => learned.has(k.id)) && (
              <Sensei mood="proud" line={unlockLine} compact />
            )}
            <RowGrid rows={DECKS[tab].rows} learned={learned} byId={byId} next={nextKana} results={results} nav={nav} />
          </>
        )}
      </section>

      <section>
        <SectionHead title="The journey" sub="Five levels from zero to keigo (formal Japanese). Tap the Japanese for its meaning." />
        <ol className="journey">
          {JOURNEY.map((j, i) => {
            const state = i === 0 ? (passed ? 'complete' : 'active')
              : i === 1 ? (basicDone ? 'complete' : passed ? 'active' : 'locked')
              : i === 2 ? (interDone ? 'complete' : basicDone ? (unitsOf('intermediate').length ? 'active' : 'next') : 'locked')
              : i === 3 && interDone ? 'next' : 'locked'
            const modDone = (m: string) =>
              (m === 'Hiragana' && DECKS.hiragana.rows.every(r => r.kana.every(k => learned.has(k.id)))) ||
              (m === 'Katakana' && DECKS.katakana.rows.every(r => r.kana.every(k => learned.has(k.id)))) ||
              (m === 'Graduation exam' && passed) ||
              (i === 1 || i === 2) && roadmap(i === 1 ? 'basic' : 'intermediate', 8).some(r => r.label === m && r.unit && passedTests.has(`${r.unit}-test`))
            return (
              <li key={j.level} className={state}>
                <span className="journey-dot" aria-hidden>
                  {state === 'complete' ? <Check size={15} /> : state === 'active' ? <Sparkles size={14} /> : state === 'next' ? <ArrowRight size={14} /> : <Lock size={12} />}
                </span>
                <div className="journey-body">
                  <div className="journey-head">
                    <span className="journey-jp"><Jp romaji={j.romaji} meaning={j.meaning}>{j.jp}</Jp></span>
                    <strong>{j.level}</strong>
                    {state === 'active' && <span className="pill">You are here</span>}
                    {state === 'complete' && <span className="pill pill-good">Complete</span>}
                    {state === 'next' && <span className="pill">Next · being written</span>}
                  </div>
                  <div className="chips">
                    {j.modules.map(m => <span key={m} className={`chip ${modDone(m) ? 'done' : ''}`}>{modDone(m) && <Check size={12} />}{m}</span>)}
                  </div>
                  {(state === 'locked' || state === 'next') && <p className="muted small">{j.taunt}</p>}
                </div>
              </li>
            )
          })}
        </ol>
      </section>
    </div>
  )
}

function RowGrid({ rows, learned, byId, next, results, nav }: {
  rows: KanaRow[]
  learned: Set<string>
  byId: Map<string, { state: number }>
  next: KanaRow | undefined
  results: Map<string, LessonResultDTO>
  nav: Nav
}) {
  const groups = [...new Set(rows.map(r => r.group))] as RowGroup[]
  let i = 0
  return (
    <div className="row-groups">
      {groups.map(g => (
        <div key={g}>
          <h3 className="group-title">{GROUP_LABELS[g]}</h3>
          <div className="rows">
            {rows.filter(r => r.group === g).map(r => {
              const learnedIn = r.kana.filter(k => learned.has(k.id)).length
              const solid = r.kana.filter(k => byId.get(k.id)?.state === State.Review).length
              const done = learnedIn === r.kana.length
              const isNext = r === next
              const locked = !done && !isRowUnlocked(r, learned)
              const res = results.get(r.id)
              const perfect = (res?.best ?? 0) >= 1
              const preview = r.group === 'special' ? r.kana.slice(0, 3).map(k => k.kana).join('・')
                : r.group === 'combo' ? r.kana.filter((_, j) => j % 3 === 0).map(k => k.kana).join(' ')
                : r.kana.slice(0, 6).map(k => k.kana).join(r.group === 'extended' ? ' ' : '')
              return (
                <button
                  key={r.id}
                  className={`row-tile ${done ? 'done' : ''} ${isNext ? 'next' : ''}`}
                  disabled={locked}
                  style={{ '--i': i++ } as React.CSSProperties}
                  onClick={() => nav({ name: 'lesson', rowId: r.id })}
                  title={locked ? 'Finish the earlier lessons first. No skipping, hotshot.' : r.intro}
                >
                  {done && (
                    <span className={`score ${perfect ? 'perfect' : 'retry'}`}>
                      {perfect ? <><Check size={11} /> 100%</> : <><RotateCcw size={11} /> {res ? pct(res.best) : 'retry'}</>}
                    </span>
                  )}
                  <span className={`row-kana ${r.group === 'special' || r.group === 'extended' ? 'row-kana-sm' : ''}`} lang="ja">{preview}</span>
                  <span className="row-meta">
                    {locked ? <><Lock size={12} /> Locked</> : isNext ? <><Sparkles size={12} /> Up next</> : done ? <>{solid}/{r.kana.length} solid</> : <>{learnedIn}/{r.kana.length} learned</>}
                  </span>
                  {done && <Meter value={solid / r.kana.length} label={`${r.title}: share solid`} />}
                </button>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}

/** One unit's lessons as tiles, in order, with the unit test at the end. */
function UnitLessons({ unit, learned, byId, next, results, passedTests, nav }: {
  unit: Unit
  learned: Set<string>
  byId: Map<string, { state: number }>
  next: BasicLesson | undefined
  results: Map<string, LessonResultDTO>
  passedTests: Set<string>
  nav: Nav
}) {
  const learnedIn = unit.lessons.flatMap(l => l.items).filter(i => learned.has(i.id)).length
  const total = unit.lessons.reduce((n, l) => n + l.items.length, 0)
  const allDone = unitLessonsDone(unit, learned)
  const test = results.get(unitTestId(unit))
  const testPassed = passedTests.has(unitTestId(unit))
  const prev = UNITS[UNITS.indexOf(unit) - 1]
  const open = !prev || passedTests.has(unitTestId(prev))
  // Across levels, name the level too: "Basic Unit 8", not "Unit 8".
  const prevLabel = prev ? (prev.level === unit.level ? unitLabel(prev) : `${LEVEL_NAME[prev.level]} Unit ${prev.n}`) : ''
  return (
    <div className="unit">
      <div className="unit-head">
        <span className="unit-jp"><Jp romaji={unit.romaji} meaning={unit.meaning}>{unit.jp}</Jp></span>
        <div>
          <h3 className="unit-title">Unit {unit.n}: {unit.title}</h3>
          <p className="muted small">{unit.blurb}</p>
        </div>
        <span className="muted small tabular unit-count">{open ? `${learnedIn}/${total} learned` : <><Lock size={12} className="inline-icon" /> Pass the {prevLabel} test to open</>}</span>
      </div>
      <div className="rows">
        {unit.lessons.map((l, i) => {
          const learnedN = l.items.filter(x => learned.has(x.id)).length
          const solid = l.items.filter(x => byId.get(x.id)?.state === State.Review).length
          const done = learnedN === l.items.length
          const locked = !done && !basicLessonUnlocked(l, learned, true, passedTests)
          const res = results.get(l.id)
          const perfect = (res?.best ?? 0) >= 1
          const isNext = l === next
          return (
            <button
              key={l.id}
              className={`row-tile lesson-tile ${done ? 'done' : ''} ${isNext ? 'next' : ''}`}
              disabled={locked}
              style={{ '--i': i } as React.CSSProperties}
              onClick={() => nav({ name: 'lesson', rowId: l.id })}
              title={locked ? (open ? 'Finish the earlier lessons first. No skipping, hotshot.' : `Pass the ${prevLabel} test first.`) : l.intro}
            >
              {done && (
                <span className={`score ${perfect ? 'perfect' : 'retry'}`}>
                  {perfect ? <><Check size={11} /> 100%</> : <><RotateCcw size={11} /> {res ? pct(res.best) : 'retry'}</>}
                </span>
              )}
              <span className="lesson-kind">{i + 1} · {KIND_LABEL[l.kind]}</span>
              <span className="lesson-title">{l.title}</span>
              <span className="row-meta">
                {locked ? <><Lock size={12} /> Locked</> : isNext ? <><Sparkles size={12} /> Up next</> : done ? <>{solid}/{l.items.length} solid</> : <>{learnedN}/{l.items.length} learned</>}
              </span>
              {done && <Meter value={solid / l.items.length} label={`${l.title}: share solid`} />}
            </button>
          )
        })}
        <button
          className={`row-tile lesson-tile test-tile ${testPassed ? 'done' : ''} ${allDone && !testPassed ? 'next' : ''}`}
          disabled={!allDone}
          onClick={() => nav({ name: 'review', unit: unit.id })}
          title={allDone ? 'The unit test' : 'Finish every lesson in this unit first.'}
        >
          {test && <span className={`score ${testPassed ? 'perfect' : 'retry'}`}>{testPassed ? <Check size={11} /> : <RotateCcw size={11} />} {pct(test.best)}</span>}
          <span className="lesson-kind">Test</span>
          <span className="lesson-title"><GraduationCap size={16} className="inline-icon" /> Unit {unit.n} test</span>
          <span className="row-meta">{!allDone ? <><Lock size={12} /> After all lessons</> : testPassed ? 'Passed' : `${pct(unit.test.pass)} to pass`}</span>
        </button>
      </div>
    </div>
  )
}
