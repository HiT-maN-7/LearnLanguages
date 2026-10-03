import { api, invalidate, setAuth } from './api'
import { migrateFromBrowser } from './migrate'
import { loadSettingsFor } from './settings'
import { stopSpeech } from './speech'
import type { UserDTO } from './types'

/** Switch the whole app to this account: its settings, its data. */
export async function signIn(user: UserDTO) {
  await loadSettingsFor(user.id)
  invalidate()
  setAuth({ status: 'in', user })
  migrateFromBrowser()
}

export async function signOut() {
  stopSpeech()
  await api.logout().catch(() => {})
  await loadSettingsFor(null)
  setAuth({ status: 'anon' })
}
