import react from '@vitejs/plugin-react'
import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { extname, resolve } from 'node:path'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import { apiMiddleware } from './server/api.ts'
import { engineMiddleware } from './server/engines.ts'

/**
 * Serves /api/* (MySQL-backed progress) and forwards /aivis/* + /voicevox/* to the optional local
 * voice engines, all from the same dev/preview server: one command, one port.
 */
function api(env: Record<string, string>): Plugin {
  const mw = apiMiddleware({
    host: env.DB_HOST || '127.0.0.1',
    port: Number(env.DB_PORT || 3306),
    user: env.DB_USER || 'root',
    password: env.DB_PASSWORD || '',
    database: env.DB_NAME || 'nihongo',
  })
  const engines = engineMiddleware()
  return {
    name: 'nihongo-api',
    configureServer: server => {
      server.middlewares.use('/audio', audioFiles)
      server.middlewares.use(engines)
      server.middlewares.use('/api', mw)
    },
    configurePreviewServer: server => {
      server.middlewares.use(engines)
      server.middlewares.use('/api', mw)
    },
  }
}

const AUDIO_DIR = resolve('public/audio')
const AUDIO_TYPES: Record<string, string> = { '.mp3': 'audio/mpeg', '.json': 'application/json; charset=utf-8' }

/**
 * Voice clips straight from disk. Vite only knows about public files it has seen, and public/audio is
 * excluded from the watcher (thousands of files), so clips recorded by `npm run audio` while the dev
 * server runs would otherwise 404 into index.html and fail to decode.
 */
function audioFiles(req: IncomingMessage, res: ServerResponse, next: () => void) {
  const rel = decodeURIComponent((req.url ?? '').split('?')[0])
  const file = resolve(AUDIO_DIR, '.' + rel)
  const type = AUDIO_TYPES[extname(file)]
  if (!type || !file.startsWith(AUDIO_DIR) || !existsSync(file)) return next()
  // Read whole (clips are small) and catch errors: on Windows a read can fail while another process
  // has the file open, and an unhandled stream error would take down the whole dev server.
  readFile(file).then(
    data => {
      res.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-cache' })
      res.end(data)
    },
    () => {
      res.writeHead(503, { 'Content-Type': 'text/plain', 'Cache-Control': 'no-store' })
      res.end('audio file busy, try again')
    },
  )
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), api(loadEnv(mode, process.cwd(), 'DB_'))],
  server: {
    // The voice engines and Python venv are gigabytes of files the app never imports: don't watch them.
    watch: { ignored: ['**/engines/**', '**/.venv/**', '**/public/audio/**'] },
  },
}))
