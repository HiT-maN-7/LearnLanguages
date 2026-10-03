import { ArrowRight, CalendarClock, Check, Flame, GraduationCap, Lock, Repeat, Sparkles, Target, Trophy } from 'lucide-react'
import { useMemo } from 'react'
import { State } from 'ts-fsrs'
import { Meter, ProgressRing, SectionHead, Segmented, Sensei, StatTile } from '../components/ui'
import { ALL_KANA, beginnerComplete, DECKS, GROUP_LABELS, isRowUnlocked, kanaById, katakanaUnlocked, nextRow, type Deck, type KanaRow, type RowGroup } from '../data/kana'
import { api, useData } from '../lib/api'
import { greeting, say } from '../lib/sensei'
import { updateSettings, useSettings } from '../lib/settings'
import type { UserDTO } from '../lib/types'
import type { Nav } from '../nav'

/** New lessons per day before Sensei tells you to stop. Reviews do the real work. */
export const DAILY_LESSONS = 2

const JOURNEY = [
  { level: 'Beginner', jp: '入門', modules: ['Hiragana', 'Katakana', 'Graduation exam'], taunt: 'Where everyone starts. Some people stay here forever.' },
  { level: 'Basic', jp: '初級', modules: ['N5 vocab', 'Particles', 'です / ます', 'Numbers & counters'], taunt: 'Being written. Sensei is taking his time. Out of spite.' },
  { level: 'Intermediate', jp: '中級', modules: ['Verb forms', 'Te-form', 'Casual speech', 'Kanji 300+'], taunt: 'Romaji gets taken away here. Start crying now to save time.' },
  { level: 'Conversational', jp: '会話', modules: ['Shadowing', 'Pitch accent', 'AI role-play'], taunt: 'A grumpy konbini clerk is waiting to judge you.' },
  { level: 'Expert', jp: '上級', modules: ['Keigo', 'Slang', 'Kansai-ben', 'News'], taunt: 'Sensei gets more polite as you improve here. It\'s terrifying.' },
]

const isToday = (iso: string) => new Date(iso).toDateString() === new Date().toDateString()

export function Home({ nav, user }: { nav: Nav; user: UserDTO }) {
  const settings = useSettings()
  const { data: cards } = useData(() => api.cards())
  const { data: stats } = useData(api.stats)

  const view = useMemo(() => {
    if (!cards) return null
    const now = Date.now()
    const byId = new Map(cards.map(c => [c.id, c]))
    const learned = new Set(byId.keys())
    const due = cards.filter(c => Date.parse(c.due) <= now).length
    const nextDue = cards.map(c => Date.parse(c.due)).filter(t => t > now).sort((a, b) => a - b)[0]
    const lessonsToday = new Set(cards.filter(c => isToday(c.added_at)).map(c => kanaById(c.id)?.row)).size
    const reviewedToday = stats?.days.find(d => new Date(d.day + 'T00:00').toDateString() === new Date().toDateString())?.count ?? 0
    return { byId, learned, due, nextDue, lessonsToday, reviewedToday }
  }, [cards, stats])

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
  const mins = view.nextDue ? Math.max(1, Math.round((view.nextDue - Date.now()) / 60000)) : null

  // Today's plan: reviews → one new lesson → (optional) practice. The order matters.
  const steps = [
    {
      key: 'reviews',
      done: due === 0,
      title: due ? `Review ${due} due` : 'Reviews done',
      desc: due ? 'Always first. These are about to slip out of your head.' : view.reviewedToday ? `${view.reviewedToday} answered today.` : 'Nothing due right now.',
      action: due ? () => nav({ name: 'review' }) : undefined,
    },
    {
      key: 'lesson',
      done: !next || overCap,
      title: !next ? (allDone ? 'All lessons done' : 'Next lesson locked') : overCap ? 'New lessons: done for today' : `New lesson: ${next.title}`,
      desc: !next ? (allDone ? 'Every character learned. Time for the exam.' : 'Finish the current script first.') : overCap ? `${view.lessonsToday} lessons today. Let them sink in overnight.` : `${DAILY_LESSONS - view.lessonsToday} left today. Roughly 5 minutes.`,
      action: next && (!overCap || due === 0) ? () => nav({ name: 'lesson', rowId: next.id }) : undefined,
      locked: due > 0,
    },
    {
      key: 'practice',
      done: false,
      title: 'Extra practice',
      desc: 'Optional. Random learned characters. Doesn\'t change your schedule.',
      action: learned.size ? () => nav({ name: 'review', practice: true }) : undefined,
    },
  ]

  return (
    <div className="page">
      <section className="hero card">
        <div className="hero-main">
          <span className="eyebrow">おかえり, <span className="eyebrow-name">{user.displayName}</span> · Welcome back</span>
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
                <Target size={18} /> Extra practice
              </button>
            ) : null}
          </div>
          {due === 0 && mins && (
            <p className="muted small"><CalendarClock size={14} className="inline-icon" /> Next review in {mins < 60 ? `${mins} min` : mins < 1440 ? `${Math.round(mins / 60)} h` : `${Math.round(mins / 1440)} days`}.</p>
          )}
        </div>
        <div className="hero-side">
          <ProgressRing value={learned.size} total={ALL_KANA.length} size={148}>
            <span className="ring-value">{Math.round((learned.size / ALL_KANA.length) * 100)}%</span>
            <span className="ring-total">{learned.size} of {ALL_KANA.length}</span>
          </ProgressRing>
          <span className="muted small">{passed ? 'Beginner complete' : 'Beginner phase'}</span>
        </div>
      </section>

      <section className="card pad plan">
        <SectionHead title="Today's plan" sub="Do these in order. Reviews before new stuff, always: that's what makes it stick." />
        <ol className="plan-steps">
          {steps.map((s, i) => (
            <li key={s.key} className={`plan-step ${s.done ? 'done' : ''}`}>
              <span className="plan-num" aria-hidden>{s.done ? <Check size={15} /> : i + 1}</span>
              <div className="plan-body">
                <strong>{s.title}</strong>
                <span className="muted small">{s.desc}</span>
              </div>
              {s.action && !s.done && (
                <button className={`btn sm ${i === steps.findIndex(x => !x.done && x.action) ? 'primary' : 'secondary'}`} onClick={s.action}>
                  {s.key === 'lesson' && s.locked ? 'Skip reviews' : 'Go'} <ArrowRight size={14} />
                </button>
              )}
            </li>
          ))}
        </ol>
      </section>

      {allDone && (
        <section className={`card pad exam-card ${passed ? 'passed' : ''}`}>
          <div className="exam-icon">{passed ? <Trophy size={26} /> : <GraduationCap size={26} />}</div>
          <div className="exam-body">
            <h2>{passed ? 'Beginner complete' : 'Graduation exam'}</h2>
            <p className="muted">
              {passed
                ? `Passed on ${new Date(settings.beginnerPassedAt!).toLocaleDateString()} · best ${Math.round(settings.beginnerBest * 100)}%. You can read both scripts. Keep your reviews going.`
                : '30 questions across hiragana, katakana and the っ / long-vowel words. Score 85% to finish the Beginner phase.'}
            </p>
          </div>
          <button className={`btn ${passed ? 'secondary' : 'primary'}`} onClick={() => nav({ name: 'review', exam: true })}>
            {passed ? 'Retake' : 'Start exam'} <ArrowRight size={16} />
          </button>
        </section>
      )}

      <div className="tiles">
        <StatTile icon={<Repeat size={15} />} label="Due now" value={due} sub={due ? 'Sensei is tapping the desk' : 'All clear'} />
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
                { value: 'hiragana', label: <span lang="ja">ひらがな</span> },
                { value: 'katakana', label: <span lang="ja">{kataOpen ? 'カタカナ' : '🔒 カタカナ'}</span> },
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
            <RowGrid rows={DECKS[deck].rows} learned={learned} byId={byId} next={next} nav={nav} />
          </>
        )}
      </section>

      <section>
        <SectionHead title="The journey" sub="Five levels from zero to keigo." />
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
                    <span className="journey-jp" lang="ja">{j.jp}</span>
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

function RowGrid({ rows, learned, byId, next, nav }: {
  rows: KanaRow[]
  learned: Set<string>
  byId: Map<string, { state: number }>
  next: KanaRow | undefined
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
              const graduated = r.kana.filter(k => byId.get(k.id)?.state === State.Review).length
              const done = learnedIn === r.kana.length
              const isNext = r === next
              const locked = !done && !isRowUnlocked(r, learned)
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
                  <span className={`row-kana ${r.group === 'special' || r.group === 'extended' ? 'row-kana-sm' : ''}`} lang="ja">{preview}</span>
                  <span className="row-meta">
                    {locked ? <><Lock size={12} /> Locked</> : isNext ? <><Sparkles size={12} /> Up next</> : done ? <><Check size={12} /> {graduated}/{r.kana.length} solid</> : <>{learnedIn}/{r.kana.length} learned</>}
                  </span>
                  {done && <Meter value={graduated / r.kana.length} label={`${r.title} mastery`} />}
                </button>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}
