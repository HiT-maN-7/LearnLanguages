// One test run at a time: two runs would fight over the screen, the server port and the accounts file.
import { closeSync, openSync, readFileSync, rmSync, writeSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const LOCK = join(tmpdir(), 'nihongo-e2e.lock')

/** The process id of the run that holds the lock, or null when nothing does (a dead run's lock doesn't count). */
export function lockHolder(): number | null {
  try {
    const pid = Number(readFileSync(LOCK, 'utf8'))
    if (!pid) return null
    process.kill(pid, 0) // signal 0: only asks whether the process exists
    return pid
  } catch (e) {
    return (e as NodeJS.ErrnoException).code === 'EPERM' ? -1 : null
  }
}

export function takeLock(): void {
  const holder = lockHolder()
  if (holder) throw new Error(`Another test run is going (process ${holder}). One at a time.`)
  rmSync(LOCK, { force: true })
  const fd = openSync(LOCK, 'wx')
  writeSync(fd, String(process.pid))
  closeSync(fd)
}

export function releaseLock(): void {
  if (lockHolder() === process.pid) rmSync(LOCK, { force: true })
}
