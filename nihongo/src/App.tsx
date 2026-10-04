import { BarChart3, BookOpen, Flame, House, LogOut, Monitor, Moon, Settings2, Sun, Table2, TriangleAlert } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Hanko } from './components/ui'
import { api, setAuth, useApiError, useAuth, useData } from './lib/api'
import { signIn, signOut } from './lib/session'
import { loadSettingsFor, updateSettings, useSettings, type Theme } from './lib/settings'
import { stopSpeech } from './lib/speech'
import type { UserDTO } from './lib/types'
import type { Screen } from './nav'
import { isBasicLesson } from './data/items'
import { Auth } from './screens/Auth'
import { BasicLessonScreen } from './screens/BasicLesson'
import { Chart } from './screens/Chart'
import { Guide } from './screens/Guide'
import { Home } from './screens/Home'
import { Lesson } from './screens/Lesson'
import { Review } from './screens/Review'
import { Settings } from './screens/Settings'
import { Stats } from './screens/Stats'

const TABS = [
  { name: 'home', label: 'Home', icon: House },
  { name: 'chart', label: 'Chart', icon: Table2 },
  { name: 'stats', label: 'Stats', icon: BarChart3 },
  { name: 'guide', label: 'Guide', icon: BookOpen },
  { name: 'settings', label: 'Settings', icon: Settings2 },
] as const

const NEXT_THEME: Record<Theme, Theme> = { system: 'light', light: 'dark', dark: 'system' }
const THEME_ICON = { system: Monitor, light: Sun, dark: Moon }

/** Login gate: nothing below renders without an account. */
export default function App() {
  const auth = useAuth()
  const settings = useSettings()

  useEffect(() => {
    api.me().then(signIn, async () => {
      await loadSettingsFor(null)
      setAuth({ status: 'anon' })
    })
  }, [])

  useEffect(() => {
    const root = document.documentElement
    if (settings.theme === 'system') delete root.dataset.theme
    else root.dataset.theme = settings.theme
  }, [settings.theme])

  if (auth.status === 'loading') return <div className="auth"><div className="skeleton-page auth-skeleton" /></div>
  if (auth.status === 'anon') return <Auth onSignedIn={signIn} login={api.login} register={api.register} />
  // Keyed by user so switching accounts remounts everything with fresh data.
  return <MainApp key={auth.user.id} user={auth.user} />
}

function AccountMenu({ user, onSettings }: { user: UserDTO; onSettings: () => void }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const close = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false)
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('pointerdown', close)
    window.addEventListener('keydown', esc)
    return () => {
      window.removeEventListener('pointerdown', close)
      window.removeEventListener('keydown', esc)
    }
  }, [open])
  return (
    <div className="account" ref={ref}>
      <button className="avatar" onClick={() => setOpen(o => !o)} aria-haspopup="menu" aria-expanded={open} aria-label={`Account: ${user.displayName}`} title={user.displayName}>
        {user.displayName.trim()[0]?.toUpperCase() ?? '?'}
      </button>
      {open && (
        <div className="account-menu" role="menu">
          <div className="account-who">
            <strong>{user.displayName}</strong>
            <span className="muted small">@{user.username}</span>
          </div>
          <button role="menuitem" onClick={() => { setOpen(false); onSettings() }}><Settings2 size={16} /> Account & settings</button>
          <button role="menuitem" onClick={signOut}><LogOut size={16} /> Log out</button>
        </div>
      )}
    </div>
  )
}

function MainApp({ user }: { user: UserDTO }) {
  const settings = useSettings()
  const apiError = useApiError()
  const [screen, setScreen] = useState<Screen>({ name: 'home' })
  // Fresh key per navigation so screens (especially review sessions) remount cleanly.
  const [navKey, setNavKey] = useState(0)
  const { data: stats } = useData(api.stats)

  const nav = (s: Screen) => {
    stopSpeech()
    setScreen(s)
    setNavKey(k => k + 1)
    window.scrollTo({ top: 0 })
  }

  // Lessons and reviews are focus mode: no tab highlighted.
  const activeTab = ['home', 'chart', 'stats', 'guide', 'settings'].includes(screen.name) ? screen.name : null
  const ThemeIcon = THEME_ICON[settings.theme]

  return (
    <div className="shell">
      <header className="topbar">
        <div className="topbar-inner">
          <button className="brand" onClick={() => nav({ name: 'home' })} aria-label="Home">
            <Hanko char="日" size="sm" />
            <span className="brand-text">
              <span className="brand-name">Nihongo</span>
              <span className="brand-sub">with a rude sensei</span>
            </span>
          </button>
          <nav className="tabs" aria-label="Main">
            {TABS.map(t => (
              <button key={t.name} className={activeTab === t.name ? 'on' : ''} aria-current={activeTab === t.name ? 'page' : undefined} onClick={() => nav({ name: t.name })}>
                <t.icon size={17} strokeWidth={2} />
                {t.label}
              </button>
            ))}
          </nav>
          <div className="top-actions">
            {stats && stats.streak > 0 && (
              <span className="streak-chip" title={`${stats.streak}-day streak`}>
                <Flame size={16} strokeWidth={2.2} /> {stats.streak}
              </span>
            )}
            <button className="icon-btn" onClick={() => updateSettings({ theme: NEXT_THEME[settings.theme] })} title={`Theme: ${settings.theme}`} aria-label={`Theme: ${settings.theme}. Switch theme`}>
              <ThemeIcon size={18} />
            </button>
            <AccountMenu user={user} onSettings={() => nav({ name: 'settings' })} />
          </div>
        </div>
      </header>

      {apiError && (
        <div className="banner" role="alert">
          <TriangleAlert size={18} />
          <span>{apiError} Progress won't be saved until it's back.</span>
        </div>
      )}

      <main className="main" key={navKey}>
        {screen.name === 'home' && <Home nav={nav} user={user} />}
        {screen.name === 'lesson' && (isBasicLesson(screen.rowId) ? <BasicLessonScreen lessonId={screen.rowId} nav={nav} /> : <Lesson rowId={screen.rowId} nav={nav} />)}
        {screen.name === 'review' && <Review ids={screen.ids} practice={screen.practice} exam={screen.exam} unit={screen.unit} rowId={screen.rowId} nav={nav} />}
        {screen.name === 'guide' && <Guide nav={nav} section={screen.section} />}
        {screen.name === 'chart' && <Chart />}
        {screen.name === 'stats' && <Stats />}
        {screen.name === 'settings' && <Settings user={user} />}
      </main>

      <nav className="bottombar" aria-label="Main">
        {TABS.map(t => (
          <button key={t.name} className={activeTab === t.name ? 'on' : ''} aria-current={activeTab === t.name ? 'page' : undefined} onClick={() => nav({ name: t.name })}>
            <t.icon size={21} strokeWidth={activeTab === t.name ? 2.4 : 1.9} />
            <span>{t.label}</span>
          </button>
        ))}
      </nav>
    </div>
  )
}
