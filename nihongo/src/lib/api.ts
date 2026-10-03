import { useEffect, useState, useSyncExternalStore } from 'react'
import type { BackupDTO, CardDTO, EngineStatus, LessonResultDTO, ReviewInput, StatsDTO, UserDTO } from './types'

// ---------- connection status (drives the "can't reach MySQL" banner) ----------

let apiError: string | null = null
const statusSubs = new Set<() => void>()
const setApiError = (e: string | null) => {
  if (e === apiError) return
  apiError = e
  statusSubs.forEach(f => f())
}
export const useApiError = () =>
  useSyncExternalStore(f => (statusSubs.add(f), () => statusSubs.delete(f)), () => apiError)

// ---------- who's logged in ----------

export type AuthState = { status: 'loading' } | { status: 'anon' } | { status: 'in'; user: UserDTO }
let auth: AuthState = { status: 'loading' }
const authSubs = new Set<() => void>()
export function setAuth(next: AuthState) {
  auth = next
  authSubs.forEach(f => f())
}
export const useAuth = () => useSyncExternalStore(f => (authSubs.add(f), () => authSubs.delete(f)), () => auth)

async function req<T>(method: string, path: string, body?: unknown): Promise<T> {
  let res: Response
  try {
    res = await fetch(`/api${path}`, {
      method,
      headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch {
    setApiError('The app server is not running. Start it with `npm run dev`.')
    throw new Error('network')
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const msg = (data as { error?: string }).error ?? res.statusText
    // Session expired or logged out elsewhere: drop back to the login screen.
    if (res.status === 401 && !path.startsWith('/auth/')) setAuth({ status: 'anon' })
    // Connection-level failures mean MySQL itself is unreachable; surface them app-wide.
    if (res.status >= 500 && /ECONNREFUSED|Access denied|connect|ER_ACCESS/i.test(msg)) setApiError(`Can't reach MySQL: ${msg}`)
    throw new Error(msg)
  }
  setApiError(null)
  return data as T
}

export const api = {
  cards: (deck?: string) => req<CardDTO[]>('GET', deck ? `/cards?deck=${deck}` : '/cards'),
  addCards: (ids: string[], deck: string) => req<{ added: number }>('POST', '/cards', { ids, deck }),
  due: (limit = 25, deck?: string) => req<CardDTO[]>('GET', `/due?limit=${limit}${deck ? `&deck=${deck}` : ''}`),
  review: (r: ReviewInput) => req<{ due: string }>('POST', '/review', r),
  stats: () => req<StatsDTO>('GET', '/stats'),
  settings: () => req<Record<string, unknown>>('GET', '/settings'),
  putSettings: (patch: Record<string, unknown>) => req('PUT', '/settings', patch),
  exportAll: () => req<BackupDTO>('GET', '/export'),
  importAll: (data: Partial<BackupDTO>, mode: 'merge' | 'replace') => req<{ cards: number; reviews: number }>('POST', `/import?mode=${mode}`, data),
  reset: () => req('POST', '/reset'),
  me: () => req<UserDTO>('GET', '/auth/me'),
  login: (username: string, password: string) => req<UserDTO>('POST', '/auth/login', { username, password }),
  register: (username: string, password: string, displayName: string) => req<UserDTO>('POST', '/auth/register', { username, password, displayName }),
  logout: () => req('POST', '/auth/logout'),
  changePassword: (current: string, next: string) => req('PUT', '/auth/password', { current, next }),
  updateProfile: (displayName: string) => req<UserDTO>('PUT', '/auth/profile', { displayName }),
  lessons: () => req<LessonResultDTO[]>('GET', '/lessons'),
  lessonResult: (rowId: string, score: number) => req<{ best: number; attempts: number }>('POST', '/lessons/result', { rowId, score }),
  engines: () => req<{ aivis: EngineStatus; voicevox: EngineStatus }>('GET', '/engines'),
  startEngine: (engine: 'aivis' | 'voicevox') => req('POST', `/engines/${engine}/start`),
  legacy: () => req<{ cards: number; reviews: number }>('GET', '/legacy'),
  claimLegacy: () => req<{ cards: number; reviews: number }>('POST', '/legacy/claim'),
}

// ---------- tiny query cache: mutations call invalidate(), live views refetch ----------

let version = 0
const dataSubs = new Set<() => void>()
export function invalidate() {
  version++
  dataSubs.forEach(f => f())
}
const useVersion = () => useSyncExternalStore(f => (dataSubs.add(f), () => dataSubs.delete(f)), () => version)

export function useData<T>(fetcher: () => Promise<T>, deps: unknown[] = []): { data: T | undefined; error: string | null } {
  const v = useVersion()
  const [state, setState] = useState<{ data: T | undefined; error: string | null }>({ data: undefined, error: null })
  useEffect(() => {
    let live = true
    fetcher().then(
      data => live && setState({ data, error: null }),
      (e: Error) => live && setState(s => ({ data: s.data, error: e.message })),
    )
    return () => {
      live = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [v, ...deps])
  return state
}
