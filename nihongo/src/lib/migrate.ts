import { api, invalidate } from './api'
import type { CardDTO, ReviewDTO } from './types'

const FLAG = 'nihongo.migratedToMysql'
const OLD_DB = 'nihongo'

function readAll<T>(db: IDBDatabase, store: string): Promise<T[]> {
  return new Promise((resolve, reject) => {
    if (!db.objectStoreNames.contains(store)) return resolve([])
    const r = db.transaction(store).objectStore(store).getAll()
    r.onsuccess = () => resolve(r.result as T[])
    r.onerror = () => reject(r.error)
  })
}

const iso = (d: unknown) => (d instanceof Date ? d.toISOString() : d ? String(d) : null)

/** One-time move of progress from the old in-browser IndexedDB version into MySQL. */
export async function migrateFromBrowser(): Promise<void> {
  try {
    if (localStorage.getItem(FLAG)) return
    const dbs = await indexedDB.databases?.()
    if (!dbs?.some(d => d.name === OLD_DB)) {
      localStorage.setItem(FLAG, 'none')
      return
    }
    const db = await new Promise<IDBDatabase>((res, rej) => {
      const r = indexedDB.open(OLD_DB)
      r.onsuccess = () => res(r.result)
      r.onerror = () => rej(r.error)
    })
    const cards = await readAll<Record<string, unknown>>(db, 'cards')
    const reviews = await readAll<Record<string, unknown>>(db, 'reviews')
    db.close()
    if (cards.length) {
      await api.importAll({
        cards: cards.map(c => ({ ...c, due: iso(c.due), last_review: iso(c.last_review), added_at: iso(c.addedAt) } as unknown as CardDTO)),
        reviews: reviews.map(r => ({ ...r, at: iso(r.at) } as unknown as ReviewDTO)),
      }, 'merge')
      invalidate()
    }
    localStorage.setItem(FLAG, new Date().toISOString())
    indexedDB.deleteDatabase(OLD_DB)
  } catch (e) {
    console.warn('Browser → MySQL migration skipped:', e)
  }
}
