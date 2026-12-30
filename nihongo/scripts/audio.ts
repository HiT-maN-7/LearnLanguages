// Lists every piece of Japanese the app can play, then has scripts/gen_audio.py pre-record it.
// Run via `npm run audio` (tsx). Uses the project's .venv Python if present.
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { BASIC_ITEMS, sentenceKana, sentenceTts, wordAudioKey } from '../src/data/basic/index.ts'
import { ALL_KANA } from '../src/data/kana.ts'
import { toKatakana } from '../src/lib/romaji.ts'
import { audioFile, PHRASES, spokenText } from '../src/lib/audioKeys.ts'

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
// Basic level. A key already recorded keeps its clip (the number に is the kana に).
const addNew = (key: string, text: string) => !items.has(key) && add(key, text)
// A lone kanji is ambiguous to the voice (人: hito or jin?), so single-kanji words are read from kana.
const wordText = (kana: string, written?: string) => (written && written.length > 1 ? written : kana)
// A homophone of an earlier word has its own key ("にほん@二本") and is always read from its kanji.
const wordClip = (kana: string, written: string | undefined, text: string) => {
  const key = wordAudioKey(kana, written)
  addNew(key, key.includes('@') ? spokenText(key) : text)
}
for (const i of BASIC_ITEMS) {
  if (i.type === 'word') wordClip(i.kana, i.written, i.tts ?? wordText(i.kana, i.written))
  else if (i.type === 'sentence') addNew(sentenceKana(i), sentenceTts(i))
  else for (const w of i.words) wordClip(w.kana, w.written, wordText(w.kana, w.written))
}
for (const p of PHRASES) add(p, p)

mkdirSync('public/audio', { recursive: true })
writeFileSync('public/audio/manifest.json', JSON.stringify([...items.values()], null, 1))
console.log(`manifest: ${items.size} clips`)

const venv = process.platform === 'win32' ? '.venv/Scripts/python.exe' : '.venv/bin/python'
const python = existsSync(venv) ? venv : 'python'
const r = spawnSync(python, ['scripts/gen_audio.py'], { stdio: 'inherit' })
process.exit(r.status ?? 1)
