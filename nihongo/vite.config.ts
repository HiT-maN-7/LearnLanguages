import react from '@vitejs/plugin-react'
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
      server.middlewares.use(engines)
      server.middlewares.use('/api', mw)
    },
    configurePreviewServer: server => {
      server.middlewares.use(engines)
      server.middlewares.use('/api', mw)
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), api(loadEnv(mode, process.cwd(), 'DB_'))],
  server: {
    // The voice engines and Python venv are gigabytes of files the app never imports: don't watch them.
    watch: { ignored: ['**/engines/**', '**/.venv/**', '**/public/audio/**'] },
  },
}))
