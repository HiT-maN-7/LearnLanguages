import { ArrowRight, Eye, EyeOff, LogIn, UserPlus } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Hanko, Segmented, Sensei } from '../components/ui'
import type { UserDTO } from '../lib/types'

const LINES = {
  login: ['Back again? Prove it\'s you.', 'Identify yourself. Sensei doesn\'t grade strangers.', 'Oh, it\'s you. Log in, the reviews won\'t do themselves.'],
  register: ['A new student. Pick a name I can be disappointed in.', 'Fresh account, fresh start, same Sensei.', 'Sign up. I\'ll keep your mistakes safe. Forever.'],
}

export function Auth({ onSignedIn, login, register }: {
  onSignedIn: (u: UserDTO) => void
  login: (username: string, password: string) => Promise<UserDTO>
  register: (username: string, password: string, displayName: string) => Promise<UserDTO>
}) {
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [displayName, setDisplayName] = useState('')
  const [show, setShow] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const line = useMemo(() => LINES[mode][Math.floor(Math.random() * LINES[mode].length)], [mode])

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setError(null)
    try {
      const u = mode === 'login' ? await login(username, password) : await register(username, password, displayName)
      onSignedIn(u)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="auth">
      <div className="auth-card card">
        <div className="auth-brand">
          <Hanko char="日" size="lg" />
          <div>
            <h1>Nihongo</h1>
            <p className="muted">with a rude sensei</p>
          </div>
        </div>

        <Sensei mood={mode === 'login' ? 'smug' : 'neutral'} line={line} compact />

        <Segmented
          label="Account"
          value={mode}
          onChange={m => { setMode(m); setError(null) }}
          options={[{ value: 'login', label: 'Log in' }, { value: 'register', label: 'Create account' }]}
        />

        <form className="auth-form" onSubmit={submit}>
          <label className="field">
            <span>Username</span>
            <input
              value={username}
              onChange={e => setUsername(e.target.value)}
              autoComplete="username"
              autoCapitalize="off"
              spellCheck={false}
              autoFocus
              required
              minLength={3}
              maxLength={32}
              placeholder="e.g. hassan"
            />
          </label>
          {mode === 'register' && (
            <label className="field">
              <span>Display name <em className="muted">(optional, what Sensei calls you)</em></span>
              <input value={displayName} onChange={e => setDisplayName(e.target.value)} autoComplete="nickname" maxLength={48} placeholder="e.g. Hassan" />
            </label>
          )}
          <label className="field">
            <span>Password</span>
            <div className="password-wrap">
              <input
                type={show ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                required
                minLength={6}
                placeholder={mode === 'register' ? 'at least 6 characters' : ''}
              />
              <button type="button" className="icon-btn" onClick={() => setShow(s => !s)} aria-label={show ? 'Hide password' : 'Show password'}>
                {show ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </label>
          {error && <p className="error-text" role="alert">{error}</p>}
          <button className="btn primary lg" type="submit" disabled={busy}>
            {mode === 'login' ? <><LogIn size={18} /> Log in</> : <><UserPlus size={18} /> Create account</>}
            <ArrowRight size={18} />
          </button>
        </form>
        <p className="muted small auth-foot">
          Accounts live in your local MySQL. Each one has its own progress, streak and settings.
        </p>
      </div>
    </div>
  )
}
