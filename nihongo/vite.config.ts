import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import { apiMiddleware } from './server/api.ts'

/** Serves /api/* (MySQL-backed progress) from the same dev/preview server, so there's one command and one port. */
function api(env: Record<string, string>): Plugin {
  const mw = apiMiddleware({
    host: env.DB_HOST || '127.0.0.1',
    port: Number(env.DB_PORT || 3306),
    user: env.DB_USER || 'root',
    password: env.DB_PASSWORD || '',
    database: env.DB_NAME || 'nihongo',
  })
  return {
    name: 'nihongo-api',
    configureServer: server => void server.middlewares.use('/api', mw),
    configurePreviewServer: server => void server.middlewares.use('/api', mw),
  }
}

// Optional local TTS engines with a VOICEVOX-compatible API.
const engine = (port: number, prefix: string) => ({
  target: `http://127.0.0.1:${port}`,
  changeOrigin: true,
  rewrite: (path: string) => path.replace(new RegExp(`^/${prefix}`), ''),
})

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), api(loadEnv(mode, process.cwd(), 'DB_'))],
  server: {
    proxy: {
      '/voicevox': engine(50021, 'voicevox'), // https://voicevox.hiroshiba.jp/
      '/aivis': engine(10101, 'aivis'), // https://aivis-project.com/ (AivisSpeech, very natural voices)
    },
  },
}))
