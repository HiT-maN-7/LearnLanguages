import { ArrowRight, BookOpen, Check, Clock, Flame, GraduationCap, Lock, Repeat, RotateCcw, Sparkles, Target, Trophy, X } from 'lucide-react'
import { useEffect, useMemo } from 'react'
import { State } from 'ts-fsrs'
import { formatWait, InfoTip, Jp, Meter, ProgressRing, SectionHead, Segmented, Sensei, StatTile, useNow } from '../components/ui'
import { ALL_KANA, ALL_ROWS, beginnerComplete, DECKS, GROUP_LABELS, isRowUnlocked, kanaById, katakanaUnlocked, nextRow, type Deck, type KanaRow, type RowGroup } from '../data/kana'
import { api, invalidate, useData } from '../lib/api'
import { greeting, say } from '../lib/sensei'
import { updateSettings, useSettings } from '../lib/settings'
import type { LessonResultDTO, UserDTO } from '../lib/types'
import type { Nav } from '../nav'

/** New lessons per day before Sensei tells you to stop. Reviews do the real work. */
export const DAILY_LESSONS = 2

const JOURNEY = [
  { level: 'Beginner', jp: '入門', romaji: 'nyūmon', meaning: 'entry, introduction', modules: ['Hiragana', 'Katakana', 'Graduation exam'], taunt: 'Where everyone starts. Some people stay here forever.' },
  { level: 'Basic', jp: '初級', romaji: 'shokyū', meaning: 'basic level', modules: ['N5 vocab', 'Particles', 'です / ます', 'Numbers & counters'], taunt: 'Being written. Sensei is taking his time. Out of spite.' },
  { level: 'Intermediate', jp: '中級', romaji: 'chūkyū', meaning: 'intermediate level', modules: ['Verb forms', 'Te-form', 'Casual speech', 'Kanji 300+'], taunt: 'Romaji gets taken away here. Start crying now to save time.' },
  { level: 'Conversational', jp: '会話', romaji: 'kaiwa', meaning: 'conversation', modules: ['Shadowing', 'Pitch accent', 'AI role-play'], taunt: 'A grumpy konbini clerk is waiting to judge you.' },
  { level: 'Expert', jp: '上級', romaji: 'jōkyū', meaning: 'advanced level', modules: ['Keigo', 'Slang', 'Kansai-ben', 'News'], taunt: 'Sensei gets more polite as you improve here. It\'s terrifying.' },
]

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
    const lessonsToday = new Set(cards.filter(c => isToday(c.added_at)).map(c => kanaById(c.id)?.row)).size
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

  if (!view || !hello) return <div className="skeleton-page" />

  const { byId, learned, due } = view
  const next = nextRow(learned)
  const allDone = beginnerComplete(learned)
  const passed = !!settings.beginnerPassedAt
  const overCap = view.lessonsToday >= DAILY_LESSONS
  const kataOpen = katakanaUnlocked(learned)
  const deck: Deck = settings.homeDeck === 'katakana' && kataOpen ? 'katakana' : settings.homeDeck
  const wait = view.nextDue ? view.nextDue - now : null
  const guide = (section: string) => () => nav({ name: 'guide', section })
  // Most recent learned lesson that isn't perfect yet: worth polishing.
  const polish = ALL_ROWS
    .filter(r => r.kana.every(k => learned.has(k.id)) && (results.get(r.id)?.best ?? 0) < 1)
    .sort((a, b) => (results.get(b.id)?.updatedAt ?? '').localeCompare(results.get(a.id)?.updatedAt ?? ''))[0]
  const showWelcome = !settings.welcomeDismissed && learned.size === 0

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
    {
      key: 'lesson',
      state: !next || overCap ? 'done' : 'todo',
      title: !next ? (allDone ? 'All lessons done' : 'Next lesson locked') : overCap ? 'New lessons: done for today' : `New lesson: ${next.title}`,
      desc: !next ? (allDone ? 'Every character learned. Time for the exam.' : 'Finish the current script first.') : overCap ? `${view.lessonsToday} lessons today. Let them sink in overnight.` : `${DAILY_LESSONS - view.lessonsToday} left today. About 5 minutes.${due ? ' (Reviews first is better, but your call.)' : ''}`,
      action: next && !overCap ? () => nav({ name: 'lesson', rowId: next.id }) : undefined,
      actionLabel: due ? 'Start anyway' : 'Start',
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
                <Sparkles size={18} /> {learned.size ? 'Next lesson' : 'First lesson'}: <span lang="ja">{next.kana.slice(0, 5).map(k => k.kana).join(next.group === 'special' ? '・' : '')}</span>
              </button>
            ) : allDone && !passed ? (
              <button className="btn primary lg" onClick={() => nav({ name: 'review', exam: true })}>
                <GraduationCap size={18} /> Take the graduation exam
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
          <ProgressRing value={learned.size} total={ALL_KANA.length} size={132}>
            <span className="ring-value">{pct(learned.size / ALL_KANA.length)}</span>
            <span className="ring-total">{learned.size} of {ALL_KANA.length}</span>
          </ProgressRing>
          <span className="muted small">{passed ? 'Beginner complete' : 'Beginner phase'}</span>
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

      {allDone && (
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
          sub={deck === 'hiragana'
            ? 'Hiragana first: the rounded script for native Japanese words and grammar.'
            : 'Katakana: the angular script for loanwords, names and emphasis. Same sounds as hiragana, new shapes.'}
          right={
            <Segmented
              label="Script"
              value={deck}
              onChange={d => updateSettings({ homeDeck: d })}
              options={[
                { value: 'hiragana', label: <><span lang="ja">ひらがな</span> <span className="seg-sub">Hiragana</span></> },
                { value: 'katakana', label: <>{!kataOpen && <Lock size={12} />}<span lang="ja">カタカナ</span> <span className="seg-sub">Katakana</span></> },
              ]}
            />
          }
        />
        {deck === 'katakana' && !kataOpen ? (
          <div className="card pad locked-note">
            <Lock size={20} />
            <div>
              <strong>Katakana unlocks after the 46 basic hiragana.</strong>
              <p className="muted small">They share the same sounds, so learning hiragana first makes katakana about twice as fast. {DECKS.hiragana.rows.filter(r => r.group === 'basic').filter(r => r.kana.every(k => learned.has(k.id))).length}/10 basic hiragana lessons done.</p>
            </div>
          </div>
        ) : (
          <>
            {deck === 'katakana' && learned.size > 0 && !DECKS.katakana.rows[0].kana.some(k => learned.has(k.id)) && (
              <Sensei mood="proud" line={unlockLine} compact />
            )}
            <RowGrid rows={DECKS[deck].rows} learned={learned} byId={byId} next={next} results={results} nav={nav} />
          </>
        )}
      </section>

      <section>
        <SectionHead title="The journey" sub="Five levels from zero to keigo (formal Japanese). Tap the Japanese for its meaning." />
        <ol className="journey">
          {JOURNEY.map((j, i) => {
            const state = i === 0 ? (passed ? 'complete' : 'active') : i === 1 && passed ? 'next' : 'locked'
            const modDone = (m: string) =>
              (m === 'Hiragana' && DECKS.hiragana.rows.every(r => r.kana.every(k => learned.has(k.id)))) ||
              (m === 'Katakana' && DECKS.katakana.rows.every(r => r.kana.every(k => learned.has(k.id)))) ||
              (m === 'Graduation exam' && passed)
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
                    {state === 'next' && <span className="pill">Next · coming soon</span>}
                  </div>
                  <div className="chips">
                    {j.modules.map(m => <span key={m} className={`chip ${i === 0 && modDone(m) ? 'done' : ''}`}>{i === 0 && modDone(m) && <Check size={12} />}{m}</span>)}
                  </div>
                  {i > 0 && <p className="muted small">{j.taunt}</p>}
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
