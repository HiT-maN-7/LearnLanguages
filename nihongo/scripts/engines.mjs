// Installs the optional local voice engines into ./engines (git-ignored): `npm run engines:install`
//   AivisSpeech Engine  (~210 MB download, very natural voices; downloads its default voice model on first start)
//   VOICEVOX Engine     (~1.7 GB download, dozens of character voices)
// Windows only for now (uses the built-in tar.exe, which can unpack .7z). Downloads resume if interrupted.
// Pass "aivis" or "voicevox" to install just one.
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, renameSync, rmSync } from 'node:fs'

const ENGINES = {
  aivis: {
    url: 'https://github.com/Aivis-Project/AivisSpeech-Engine/releases/download/1.2.0/AivisSpeech-Engine-Windows-x64-1.2.0.7z.001',
    file: 'AivisSpeech-Engine-Windows-x64-1.2.0.7z',
    exe: 'engines/aivis/Windows-x64/run.exe',
    dir: 'engines/aivis',
  },
  voicevox: {
    url: 'https://github.com/VOICEVOX/voicevox_engine/releases/download/0.25.2/voicevox_engine-windows-cpu-0.25.2.7z.001',
    file: 'voicevox_engine-windows-cpu-0.25.2.7z',
    exe: 'engines/voicevox/windows-cpu/run.exe',
    dir: 'engines/voicevox',
  },
}

if (process.platform !== 'win32') {
  console.error('The engine installer currently supports Windows only.')
  process.exit(1)
}

const pick = process.argv.slice(2)
const targets = pick.length ? pick : Object.keys(ENGINES)
mkdirSync('engines/_downloads', { recursive: true })

for (const name of targets) {
  const e = ENGINES[name]
  if (!e) { console.error(`Unknown engine "${name}"`); process.exit(1) }
  if (existsSync(e.exe)) { console.log(`${name}: already installed`); continue }
  const archive = `engines/_downloads/${e.file}`
  console.log(`${name}: downloading…`)
  let r = spawnSync('curl', ['-fL', '-C', '-', '--progress-bar', '-o', archive, e.url], { stdio: 'inherit' })
  if (r.status !== 0) { console.error(`${name}: download failed`); process.exit(1) }
  console.log(`${name}: unpacking…`)
  const tmp = `${e.dir}.tmp`
  rmSync(tmp, { recursive: true, force: true })
  mkdirSync(tmp, { recursive: true })
  r = spawnSync('C:\\Windows\\System32\\tar.exe', ['-xf', archive, '-C', tmp], { stdio: 'inherit' })
  if (r.status !== 0) { console.error(`${name}: unpack failed`); process.exit(1) }
  rmSync(e.dir, { recursive: true, force: true })
  renameSync(tmp, e.dir)
  if (!existsSync(e.exe)) { console.error(`${name}: unpacked, but ${e.exe} is missing`); process.exit(1) }
  rmSync(archive, { force: true })
  console.log(`${name}: installed. Start it from Settings → Voice in the app.`)
}
