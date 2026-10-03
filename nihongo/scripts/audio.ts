// Lists every piece of Japanese the app can play, then has scripts/gen_audio.py pre-record it.
// Run via `npm run audio` (tsx). Uses the project's .venv Python if present.
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { ALL_KANA } from '../src/data/kana.ts'
import { toKatakana } from '../src/lib/romaji.ts'
import { audioFile, PHRASES } from '../src/lib/audioKeys.ts'

interface Item { key: string; text: string; file: string }

const items = new Map<string, Item>()
const add = (key: string, text: string) => items.set(key, { key, text, file: audioFile(key) })

for (const k of ALL_KANA) {
  // A lone sound is read from katakana (ハ = "ha"); a lone hiragana は can come out as the particle "wa".
  if (k.kind === 'kana') add(k.kana, toKatakana(k.kana))
  // Words are read from their kanji form when they have one, so the pitch accent comes out right.
  else add(k.kana, k.written ?? k.kana)
  if (k.example) add(k.example.kana, k.example.written ?? k.example.kana)
}
for (const p of PHRASES) add(p, p)

mkdirSync('public/audio', { recursive: true })
writeFileSync('public/audio/manifest.json', JSON.stringify([...items.values()], null, 1))
console.log(`manifest: ${items.size} clips`)

const venv = process.platform === 'win32' ? '.venv/Scripts/python.exe' : '.venv/bin/python'
const python = existsSync(venv) ? venv : 'python'
const r = spawnSync(python, ['scripts/gen_audio.py'], { stdio: 'inherit' })
process.exit(r.status ?? 1)
