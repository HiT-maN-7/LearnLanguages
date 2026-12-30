// Content checks for every lesson: run `npm run check` (add `-- u5` to also print a unit's sentences,
// and `--no-audio` to skip the audio checks while a unit is still being written).
// Catches the mistakes that are easy to make when writing a unit: duplicate ids, missing audio,
// kanji without a reading, questions that can't be answered, sentence variants that look wrong.
import { existsSync, readFileSync } from 'node:fs'
import {
  acceptedTiles, BASIC_ITEMS, BASIC_LESSONS, basicItem, itemAudio, sentenceKana, sentenceRomaji, UNITS,
  type BasicLesson,
} from '../src/data/basic/index.ts'
import { ALL_KANA, matchesRomaji, soundsSame } from '../src/data/kana.ts'
import { audioFile } from '../src/lib/audioKeys.ts'
import { displaySegments, KANA_PREFERRED } from '../src/lib/reading.ts'
import { builtCorrectly, checkWordTyped, makeBasicQuestion, modesForBasic } from '../src/lib/basicQuiz.ts'

const AUDIO = 'public/audio/'
const VOICES = ['nanami', 'keita', 'nanami-slow', 'keita-slow']
const args = process.argv.slice(2)
const skipAudio = args.includes('--no-audio')
const issues: string[] = []
const timing: Record<string, unknown> = existsSync(AUDIO + 'timing.json') ? JSON.parse(readFileSync(AUDIO + 'timing.json', 'utf8')) : {}

function checkAudio(owner: string, key: string) {
  if (skipAudio) return
  for (const v of VOICES) {
    const f = `${v}/${audioFile(key)}`
    if (!existsSync(AUDIO + f) || !timing[f]) { issues.push(`audio missing: ${owner} "${key}" (${v}). Run npm run audio`); return }
  }
}

// ---------- Beginner (kana) ----------
const kanaIds = new Set<string>()
for (const k of ALL_KANA) {
  if (kanaIds.has(k.id)) issues.push(`duplicate id ${k.id}`)
  kanaIds.add(k.id)
  if (!matchesRomaji(k, k.romaji)) issues.push(`${k.id}: its own romaji is rejected`)
  for (const o of ALL_KANA) {
    if (o !== k && o.deck === k.deck && o.kind === k.kind && matchesRomaji(o, k.romaji) && !soundsSame(o, k)) issues.push(`ambiguous romaji: ${k.id} / ${o.id}`)
  }
  checkAudio(k.id, k.kana)
  if (k.example) checkAudio(k.id, k.example.kana)
}

// ---------- Basic ----------
const ids = new Set<string>()
for (const i of BASIC_ITEMS) {
  if (ids.has(i.id) || kanaIds.has(i.id)) issues.push(`duplicate id ${i.id}`)
  ids.add(i.id)
  if (i.id.length > 64) issues.push(`id too long for MySQL (64): ${i.id}`)
  for (const a of itemAudio(i)) checkAudio(i.id, a)
  if (i.type === 'word' && !checkWordTyped(i, i.romaji).correct) issues.push(`${i.id}: its own romaji is rejected`)
}
for (const l of BASIC_LESSONS) {
  if (l.id.length > 32) issues.push(`lesson id too long for MySQL (32): ${l.id}`)
  for (const [, id] of l.grammar?.dialogue ?? []) if (!basicItem(id)) issues.push(`${l.id}: dialogue line ${id} does not exist`)
}

// Kanji in lesson text must come with a reading: {漢字|romaji|meaning}.
function texts(l: BasicLesson): [string, string][] {
  const out: [string, string][] = [[`${l.id} intro`, l.intro], ...(l.grammar?.points ?? []).map((p): [string, string] => [`${l.id} rule`, p])]
  for (const i of l.items) {
    if (i.type === 'word') out.push([i.id, i.note])
    if (i.type === 'sentence' && i.note) out.push([i.id, i.note])
    if (i.type === 'kanji') out.push([i.id, i.mnemonic], ...i.readings.map((r): [string, string] => [`${i.id} reading`, r.where]))
  }
  return out
}
for (const l of BASIC_LESSONS) {
  for (const [where, t] of texts(l)) {
    const bare = t.replace(/\{[^}]*\}/g, '').match(/[一-龯]+/g)
    if (bare) issues.push(`kanji without a reading in ${where}: ${bare.join(' ')}`)
  }
}

// Kanji display (Intermediate shows sentences in kanji with furigana): every written form must line up
// with its kana so each reading sits over the right kanji, and a block shouldn't stay in kana when its
// word card is normally written with kanji.
const KANJI_RE = /[一-龯々]/
const wordWritten = new Map<string, string>()
// Homophones whose kanji belongs to a different word: した "did" is not 下 "under", きる "cut" (切る) is not "wear" (着る).
// Any kana with two different kanji cards is skipped too (see below).
const HOMOPHONE_KANA = new Set(['した', 'きる'])
const writtenByKana = new Map<string, Set<string>>()
for (const i of BASIC_ITEMS) if (i.type === 'word' && i.written) writtenByKana.set(i.kana, new Set([...(writtenByKana.get(i.kana) ?? []), i.written]))
for (const [kana, ws] of writtenByKana) if (ws.size > 1) HOMOPHONE_KANA.add(kana)
for (const i of BASIC_ITEMS) {
  if (i.type === 'word' && i.written && KANJI_RE.test(i.written) && !KANA_PREFERRED.has(i.written) && !HOMOPHONE_KANA.has(i.kana)) wordWritten.set(i.kana, i.written)
}
for (const u of UNITS.filter(x => x.level === 'intermediate')) {
  for (const l of u.lessons) for (const i of l.items) {
    if (i.type !== 'sentence') continue
    for (const p of i.parts) {
      const segs = displaySegments(p.jp, p.written, 'kanji')
      if (segs.length === 1 && segs[0].rt && KANJI_RE.test(segs[0].text) && segs[0].text.replace(/[一-龯々]/g, '') !== '')
        issues.push(`${i.id}: written "${p.written}" doesn't line up with "${p.jp}"`)
      const bare = p.jp.replace(/[、。？…]+$/, '')
      if (!p.written && !p.particle && wordWritten.has(bare)) issues.push(`${i.id}: "${p.jp}" has no written form (word card: ${wordWritten.get(bare)})`)
    }
  }
}

// Every question type, many times: the right answer is there, options are distinct, enough choices.
// Checked with everything learned, and with only the item's own lesson learned (a brand-new learner).
const everything = new Set(BASIC_ITEMS.map(i => i.id))
for (const i of BASIC_ITEMS) {
  const ownLesson = new Set(BASIC_LESSONS.find(l => l.id === i.lesson)!.items.map(x => x.id))
  for (const learned of [everything, ownLesson]) {
    for (const mode of modesForBasic(i, learned)) {
      for (let n = 0; n < 30; n++) {
        const q = makeBasicQuestion(i, learned, mode)
        if (q.mode !== mode) { issues.push(`${i.id}: asked for ${mode}, got ${q.mode}`); break }
        if (mode === 'build') { if (!builtCorrectly(q, q.answer!)) issues.push(`${i.id}: builder rejects its own answer`); break }
        if (mode === 'read') break
        const labels = q.options.map(o => o.label)
        if (!q.options.some(o => o.id === q.answerId)) issues.push(`${i.id} ${mode}: right answer missing from the options`)
        if (new Set(labels).size !== labels.length) issues.push(`${i.id} ${mode}: duplicate options ${labels.join(' / ')}`)
        if (q.options.length < (mode === 'particle' ? 2 : 3)) issues.push(`${i.id} ${mode}: only ${q.options.length} options`)
      }
    }
  }
}

const unique = [...new Set(issues)]
const levelSummary = (level: 'basic' | 'intermediate') => {
  const us = UNITS.filter(u => u.level === level)
  const ls = us.flatMap(u => u.lessons)
  const items = ls.flatMap(l => l.items)
  return `${us.length} units, ${ls.length} lessons, ${items.length} items (${items.filter(i => i.type === 'kanji').length} kanji)`
}
console.log(`Beginner: ${ALL_KANA.length} items · Basic: ${levelSummary('basic')} · Intermediate: ${levelSummary('intermediate')}`)
for (const u of UNITS) if (!u.id.startsWith(u.level === 'basic' ? 'u' : 'i')) issues.push(`unit ${u.id}: id should start with ${u.level === 'basic' ? 'u' : 'i'}`)
for (const l of BASIC_LESSONS) if (!l.id.startsWith(l.unit + '-')) issues.push(`lesson ${l.id}: id should start with its unit "${l.unit}-"`)

// Optional: print one unit's sentences, romaji and every accepted variant, to proofread by eye.
const unitArg = args.find(a => !a.startsWith('--'))
if (unitArg) {
  const u = UNITS.find(x => x.id === unitArg)
  if (!u) console.log(`no unit "${unitArg}" (have: ${UNITS.map(x => x.id).join(', ')})`)
  for (const l of u?.lessons ?? []) {
    for (const i of l.items) {
      if (i.type !== 'sentence') continue
      console.log(`  ${sentenceKana(i)} | ${sentenceRomaji(i)} | ${i.en}`)
      const also = acceptedTiles(i).slice(1).map(t => t.join(' '))
      if (also.length) console.log(`      also accepted: ${also.join('  /  ')}`)
    }
  }
}

if (unique.length) {
  console.log(`\n${unique.length} problem(s):`)
  for (const x of unique.slice(0, 60)) console.log('  - ' + x)
  if (unique.length > 60) console.log(`  … and ${unique.length - 60} more`)
  process.exit(1)
}
console.log(skipAudio ? 'All content checks passed (audio not checked).' : 'All content checks passed.')
