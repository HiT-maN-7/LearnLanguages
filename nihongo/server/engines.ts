import { spawn, spawnSync, type ChildProcess } from 'node:child_process'
import { existsSync } from 'node:fs'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { dirname, resolve } from 'node:path'

/**
 * Optional local TTS engines with a VOICEVOX-compatible API, installed into ./engines by
 * `npm run engines:install`. The app can start them on demand (they then live as long as the dev
 * server), and requests to /aivis/* and /voicevox/* are forwarded to them. If an engine isn't running
 * we answer 503 quietly (no stack traces in the terminal) and the app falls back to the recorded voices.
 */
export const ENGINES = {
  aivis: { port: 10101, exe: 'engines/aivis/Windows-x64/run.exe' },
  voicevox: { port: 50021, exe: 'engines/voicevox/windows-cpu/run.exe' },
} as const
type EngineId = keyof typeof ENGINES

// Kept on globalThis so a Vite config reload doesn't lose track of engines it already started.
const g = globalThis as typeof globalThis & { __nihongoEngines?: Map<EngineId, ChildProcess> }
const firstLoad = !g.__nihongoEngines
const procs = (g.__nihongoEngines ??= new Map<EngineId, ChildProcess>())

function readRaw(req: IncomingMessage): Promise<Buffer> {
  return new Promise((res, rej) => {
    const chunks: Buffer[] = []
    req.on('data', c => chunks.push(c))
    req.on('end', () => res(Buffer.concat(chunks)))
    req.on('error', rej)
  })
}

const json = (res: ServerResponse, status: number, body: unknown) => {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' })
  res.end(JSON.stringify(body))
}

async function status(engine: EngineId) {
  const installed = existsSync(resolve(ENGINES[engine].exe))
  try {
    const r = await fetch(`http://127.0.0.1:${ENGINES[engine].port}/version`, { signal: AbortSignal.timeout(800) })
    if (r.ok) return { installed, running: true, starting: false, version: String(await r.json()) }
  } catch {
    // not answering
  }
  const p = procs.get(engine)
  return { installed, running: false, starting: !!p && p.exitCode === null }
}

function start(engine: EngineId): boolean {
  const exe = resolve(ENGINES[engine].exe)
  if (!existsSync(exe)) return false
  const running = procs.get(engine)
  if (running && running.exitCode === null) return true
  const p = spawn(exe, ['--host', '127.0.0.1', '--port', String(ENGINES[engine].port)], {
    cwd: dirname(exe),
    // The engines print Japanese; without UTF-8 the Windows console encoding crashes them.
    env: { ...process.env, PYTHONUTF8: '1', PYTHONIOENCODING: 'utf-8' },
    stdio: 'ignore',
    windowsHide: true,
  })
  p.on('exit', () => procs.delete(engine))
  procs.set(engine, p)
  if (p.pid) watch(p.pid)
  return true
}

/** Kill a process and everything it started (Windows doesn't do this when a parent dies). */
function killTree(pid: number) {
  if (process.platform === 'win32') spawnSync('taskkill', ['/PID', String(pid), '/T', '/F'], { stdio: 'ignore', windowsHide: true })
  else {
    try {
      process.kill(pid)
    } catch {
      // already gone
    }
  }
}

/**
 * Engines started by the app must stop with it, however the dev server ends: Ctrl+C, closing the
 * terminal, a crash, or Task Manager. Signal handlers can't cover all of those on Windows, so each engine
 * gets a tiny detached watchdog that checks every 2s whether the server is still alive and, if not,
 * kills the engine's whole process tree.
 */
const WATCHDOG = `
const [server, engine] = process.argv.slice(1).map(Number)
const alive = pid => { try { process.kill(pid, 0); return true } catch { return false } }
setInterval(() => {
  if (!alive(engine)) process.exit(0)
  if (!alive(server)) {
    if (process.platform === 'win32') require('child_process').spawnSync('taskkill', ['/PID', String(engine), '/T', '/F'], { stdio: 'ignore', windowsHide: true })
    else { try { process.kill(engine) } catch {} }
    process.exit(0)
  }
}, 2000)
`
function watch(enginePid: number) {
  spawn(process.execPath, ['-e', WATCHDOG, String(process.pid), String(enginePid)], {
    detached: true,
    stdio: 'ignore',
    windowsHide: true,
  }).unref()
}

// A clean exit (e.g. pressing q in Vite) stops them right away; the watchdogs cover everything else.
if (firstLoad) process.on('exit', () => procs.forEach(p => p.pid && killTree(p.pid)))

export function engineMiddleware() {
  return async (req: IncomingMessage, res: ServerResponse, next: () => void) => {
    const path = (req.url ?? '/').split('?')[0]
    if (req.method === 'GET' && path === '/api/engines') {
      const [aivis, voicevox] = await Promise.all([status('aivis'), status('voicevox')])
      return json(res, 200, { aivis, voicevox })
    }
    const startMatch = req.method === 'POST' && path.match(/^\/api\/engines\/(aivis|voicevox)\/start$/)
    if (startMatch) {
      const ok = start(startMatch[1] as EngineId)
      return json(res, ok ? 200 : 404, ok ? { starting: true } : { error: 'Not installed. Run `npm run engines:install`.' })
    }
    const m = (req.url ?? '').match(/^\/(aivis|voicevox)(\/.*)$/)
    if (!m) return next()
    const engine = m[1] as EngineId
    try {
      const body = req.method === 'GET' || req.method === 'HEAD' ? undefined : await readRaw(req)
      const r = await fetch(`http://127.0.0.1:${ENGINES[engine].port}${m[2]}`, {
        method: req.method,
        headers: req.headers['content-type'] ? { 'Content-Type': req.headers['content-type'] } : undefined,
        body,
        signal: AbortSignal.timeout(60_000),
      })
      res.writeHead(r.status, { 'Content-Type': r.headers.get('content-type') ?? 'application/octet-stream' })
      res.end(Buffer.from(await r.arrayBuffer()))
    } catch {
      json(res, 503, { error: `${engine} is not running` })
    }
  }
}
