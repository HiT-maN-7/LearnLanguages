// Browser test for the Intermediate units, in a visible Chrome window: `npm run test:e2e -- i1 i2` (no ids = all).
//
// For each unit, on its own throwaway account seeded as if everything before it were passed:
// locked before the previous test and open after it, every lesson step checked, every quiz question answered
// through the UI (some wrong on purpose, some in another accepted word order), the dialogue played, the unit
// test passed and saved, the next unit opened, and every answer checked against what MySQL stored.
//
// Options:
//   --clips        also use the real recordings: decode every clip of the unit in all 4 voice folders.
//                  Without it, clips are replaced by a short built-in sound and public/audio is not read,
//                  so it can run while `npm run audio` is recording.
//   --clips-only   only decode the clips, no lessons
//   --romaji=…     auto (default) | show | tap | hide      --script=…  auto (default) | kana | kanji
//   --phone        phone-sized screen (390 px)             --jobs=N    units at once, 1 to 3 (default 3)
import { mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import type { Connection } from 'mysql2/promise'
import { chromium, type Browser, type BrowserContext, type Page } from 'playwright-core'
import { createServer, type ViteDevServer } from 'vite'
import {
  acceptedTiles, basicItem, itemAudio, UNITS, unitTestId, wordAudioKey,
  type BasicItem, type BasicLesson, type Sentence, type Unit,
} from '../../src/data/basic/index.ts'
import { ALL_KANA } from '../../src/data/kana.ts'
import { audioFile } from '../../src/lib/audioKeys.ts'
import { displaySegments, resolveReading, type RomajiMode, type ScriptMode } from '../../src/lib/reading.ts'
import type { BackupDTO, CardDTO, LessonResultDTO } from '../../src/lib/types.ts'
import { connect, deleteAccounts, listTestAccounts, reserveUsername } from './accounts.mts'
import { releaseLock, takeLock } from './lock.mts'

const PORT = 5199
const RESULTS = fileURLToPath(new URL('results/', import.meta.url))
const FOLDERS = ['nanami', 'nanami-slow', 'keita', 'keita-slow']
const REVIEW_STATE = 2 // ts-fsrs State.Review: "long-term", which hides a kanji's furigana

// ---------- options ----------

const args = process.argv.slice(2)
const option = (name: string, allowed: string[], fallback: string) => {
  const v = args.find(a => a.startsWith(`--${name}=`))?.split('=')[1] ?? fallback
  if (!allowed.includes(v)) throw new Error(`--${name} must be one of: ${allowed.join(', ')}`)
  return v
}
const known = /^--(clips|clips-only|phone|(romaji|script|jobs)=.*)$/
const unknown = args.filter(a => a.startsWith('--') && !known.test(a))
if (unknown.length) throw new Error(`Unknown option: ${unknown.join(' ')}`)
const clipsOnly = args.includes('--clips-only')
const clips = clipsOnly || args.includes('--clips')
const phone = args.includes('--phone')
const jobs = Number(option('jobs', ['1', '2', '3'], '3'))
const reading = {
  romaji: option('romaji', ['auto', 'show', 'tap', 'hide'], 'auto') as RomajiMode | 'auto',
  script: option('script', ['auto', 'kana', 'kanji'], 'auto') as ScriptMode | 'auto',
}
const INTERMEDIATE = UNITS.filter(u => u.level === 'intermediate')
const wanted = args.filter(a => !a.startsWith('--'))
const units = wanted.length ? wanted.map(id => {
  const u = INTERMEDIATE.find(x => x.id === id)
  if (!u) throw new Error(`No Intermediate unit "${id}" (have: ${INTERMEDIATE.map(x => x.id).join(', ')})`)
  return u
}) : INTERMEDIATE

// ---------- small helpers ----------

/** Repeatable "random" choices per unit, so a failing run can be repeated with the same choices. */
function seeded(seed: string) {
  let h = 2166136261
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507)
    h = Math.imul(h ^ (h >>> 13), 3266489909)
    h ^= h >>> 16
    return (h >>> 0) / 4294967296
  }
}

const sleep = (ms: number) => new Promise(r => setTimeout(r, ms))
const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b)

/** 0.12 s of a quiet tone: stands in for every clip when the real recordings aren't being tested. */
const STUB_CLIP = (() => {
  const rate = 8000, n = 960
  const b = Buffer.alloc(44 + n * 2)
  b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16)
  b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(rate, 24); b.writeUInt32LE(rate * 2, 28)
  b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40)
  for (let i = 0; i < n; i++) b.writeInt16LE(Math.round(Math.sin(i / 3) * 1500), 44 + i * 2)
  return b
})()

/** Raw markup, missing values, or an internal audio key ("にほん@二本") showing up as text. */
const BROKEN = /undefined|\bNaN\b|\[object |\bnull\b|[@{}|*\uFFFD]/

interface Tally {
  lessons: number; steps: number; screens: number; questions: number; wrongOnPurpose: number; wrongGradedWrong: number
  altOrders: number; altAccepted: number; dialogueLines: number; clips: number; clipsBad: number; testScore: string; reviewsSaved: number
}

// ---------- one unit ----------

class UnitRun {
  readonly problems: string[] = []
  readonly n: Tally = {
    lessons: 0, steps: 0, screens: 0, questions: 0, wrongOnPurpose: 0, wrongGradedWrong: 0,
    altOrders: 0, altAccepted: 0, dialogueLines: 0, clips: 0, clipsBad: 0, testScore: '-', reviewsSaved: 0,
  }
  username = ''
  private readonly rng: () => number
  private readonly modesRight = new Set<string>()
  private readonly modesWrong = new Set<string>()
  private readonly reviewLog: string[] = []
  private readonly scores = new Map<string, number>()
  private readonly expected: { romaji: RomajiMode; script: ScriptMode }
  private readonly unit: Unit
  private readonly page: Page

  constructor(unit: Unit, page: Page) {
    this.unit = unit
    this.page = page
    this.rng = seeded(unit.id)
    this.expected = resolveReading(reading, 'intermediate')
  }

  problem(where: string, what: string) {
    const line = `${where}: ${what}`
    if (!this.problems.includes(line)) this.problems.push(line)
  }

  private check(ok: boolean, where: string, what: string) {
    if (!ok) this.problem(where, what)
  }

  /** Polls until `read` gives the expected value; reports what it was if it never does. */
  private async expect(where: string, what: string, want: unknown, read: () => Promise<unknown>, ms = 3000) {
    let got: unknown
    for (const end = Date.now() + ms; ;) {
      got = await read()
      if (same(got, want)) return true
      if (Date.now() > end) break
      await sleep(40)
    }
    this.problem(where, `${what}: expected ${JSON.stringify(want)}, got ${JSON.stringify(got)}`)
    return false
  }

  private async api<T>(method: 'GET' | 'POST' | 'PUT', path: string, data?: unknown): Promise<T> {
    const r = await this.page.request.fetch(`http://localhost:${PORT}/api${path}`, { method, ...(data === undefined ? {} : { data }) })
    if (!r.ok()) throw new Error(`${method} ${path}: ${r.status()} ${await r.text()}`)
    return (await r.json()) as T
  }

  /** The screen's text, scanned for anything broken. */
  private async scan(where: string) {
    const text = await this.page.locator('.page').innerText()
    this.n.screens++
    const m = text.match(BROKEN)
    if (m) this.problem(where, `broken text "${text.slice(Math.max(0, m.index! - 25), m.index! + 25).replace(/\s+/g, ' ')}"`)
    this.check(text.trim().length > 0, where, 'empty screen')
  }

  // ---------- account ----------

  async register(db: Connection) {
    this.username = await reserveUsername(db)
    accounts.push(this.username)
    const p = this.page
    await p.goto(`http://localhost:${PORT}/`)
    await p.getByRole('radio', { name: 'Create account' }).click()
    await p.getByLabel('Username').fill(this.username)
    await p.locator('input[type=password]').fill(`pw-${Math.random().toString(36).slice(2)}-${Date.now()}`)
    // The app stores a new account's default settings right after sign-up: seed only once that is done.
    const defaults = p.waitForResponse(r => r.url().endsWith('/api/settings') && r.request().method() === 'PUT')
    await p.locator('.auth-form button[type=submit]').click()
    await defaults
    await p.locator('.hero').waitFor()
  }

  /** Kana and every earlier unit learned (long-term, nothing due), every earlier test passed except the last one. */
  async seed() {
    const ui = UNITS.indexOf(this.unit)
    const day = 86_400_000
    const card = (id: string, deck: string): CardDTO => ({
      id, deck, due: new Date(Date.now() + 30 * day).toISOString(), stability: 40, difficulty: 5, elapsed_days: 10, scheduled_days: 40,
      learning_steps: 0, reps: 5, lapses: 0, state: REVIEW_STATE, last_review: new Date(Date.now() - 10 * day).toISOString(),
      added_at: new Date(Date.now() - 60 * day).toISOString(),
    })
    const cards = [
      ...ALL_KANA.map(k => card(k.id, k.deck)),
      ...UNITS.slice(0, ui).flatMap(u => u.lessons.flatMap(l => l.items.map(i => card(i.id, u.level)))),
    ]
    await this.api('POST', '/import?mode=merge', { cards, reviews: [] })
    await this.api('PUT', '/settings', {
      beginnerPassedAt: new Date(Date.now() - 50 * day).toISOString(), beginnerBest: 1, homeDeck: 'intermediate', welcomeDismissed: true, ...reading,
    })
    for (const u of UNITS.slice(0, ui - 1)) await this.api('POST', '/lessons/result', { rowId: unitTestId(u), score: 1 })
  }

  // ---------- Home ----------

  private async home() {
    await this.page.locator('.brand').click()
    await this.page.locator('.plan-steps').waitFor()
  }

  private unitBox(u: Unit) {
    return this.page.locator('.unit').nth(INTERMEDIATE.indexOf(u))
  }

  /** Which of a unit's tiles can be clicked, tests included. */
  private openTiles = (u: Unit) => () => this.unitBox(u).locator('.lesson-tile').evaluateAll(ts => ts.flatMap((t, i) => ((t as HTMLButtonElement).disabled ? [] : [i])))

  async checkUnlocking() {
    const { page: p, unit } = this
    const prev = UNITS[UNITS.indexOf(unit) - 1]
    await p.reload()
    await p.locator('.plan-steps').waitFor()
    if (prev.level === 'basic') {
      const note = p.locator('.locked-note')
      await this.expect('locked tab', 'note', true, async () => (await note.count()) === 1 && (await note.innerText()).includes('Intermediate unlocks after the last Basic unit test.'))
      this.check((await p.locator('.unit').count()) === 0, 'locked tab', `units visible before ${unitTestId(prev)}`)
    } else {
      await this.expect('locked unit', `open tiles before ${unitTestId(prev)}`, [], this.openTiles(unit))
      this.check((await this.unitBox(unit).innerText()).includes('test to open'), 'locked unit', 'does not say which test opens it')
    }
    await this.scan('Home, locked')

    await this.api('POST', '/lessons/result', { rowId: unitTestId(prev), score: 1 })
    await p.reload()
    await p.locator('.unit').first().waitFor()
    await this.expect('unlocked unit', `open tiles after ${unitTestId(prev)}`, [0], this.openTiles(unit))
    await this.scan('Home, unlocked')
  }

  /** Under the automatic setting Basic stays kana with romaji showing. */
  async checkBasicUnchanged() {
    if (reading.romaji !== 'auto' || reading.script !== 'auto') return
    const p = this.page
    const basic = UNITS[0]
    const li = basic.lessons.findIndex(l => l.items[0].type === 'sentence')
    await p.locator('.segmented [role=radio]', { hasText: 'Basic' }).click()
    await p.locator('.unit').first().locator('.lesson-tile').nth(li).click()
    await p.locator('.steps [role=tab]').nth(basic.lessons[li].grammar ? 1 : 0).click()
    await p.locator('.sentence-card').waitFor()
    const s = await p.locator('.sentence-card').evaluate(c => ({
      romaji: c.querySelectorAll('.sent-romaji').length, hidden: c.querySelectorAll('.reveal').length, ruby: c.querySelectorAll('.sent-jp ruby').length,
    }))
    this.check(s.romaji > 0 && s.hidden === 0 && s.ruby === 0, 'Basic lesson', `should be kana with romaji showing, got ${JSON.stringify(s)}`)
    await this.home()
    await p.locator('.segmented [role=radio]', { hasText: 'Intermediate' }).click()
    await p.locator('.unit').first().waitFor()
  }

  // ---------- lessons ----------

  /** Romaji on screen follows the setting: shown, all blurred until touched, or absent. */
  private async checkRomaji(where: string, need: boolean, mode: RomajiMode = this.expected.romaji) {
    const read = () => this.page.locator('.page').evaluate(pg => {
      const all = [...pg.querySelectorAll('.sent-romaji, .word-line-romaji, .glyph-meta .romaji-pill')]
      const readable = all.filter(e => getComputedStyle(e).filter === 'none' && !e.matches(':hover, :focus'))
      return { total: all.length, tap: all.filter(e => e.classList.contains('reveal')).length, readable: readable.length }
    })
    const ok = (s: { total: number; tap: number; readable: number }) =>
      mode === 'hide' ? s.total === 0
        : (!need || s.total > 0) && (mode === 'tap' ? s.tap === s.total && s.readable === 0 : s.tap === 0)
    let s = await read()
    for (let i = 0; i < 25 && !ok(s); i++) { await sleep(40); s = await read() } // blur fades in over 150 ms
    this.check(ok(s), where, `romaji should be "${mode}", got ${JSON.stringify(s)}`)
  }

  /** Each block of the sentence on the card: its text, readings, and which readings wait behind a tap. */
  private async checkSentence(where: string, s: Sentence, solid: Set<string>) {
    const want = s.parts.map((p, i) => {
      const segs = displaySegments(p.jp, p.written, this.expected.script)
      const end = i === s.parts.length - 1 && !/[。？…]$/.test(p.jp) ? s.end ?? '。' : ''
      return {
        text: segs.map(x => x.text).join('') + end,
        rt: segs.flatMap(x => (x.rt ? [x.rt] : [])),
        known: segs.flatMap(x => (x.rt ? [[...x.text].every(c => solid.has(c))] : [])),
      }
    })
    await this.expect(where, 'sentence blocks', want, () => this.page.locator('.sentence-card .sent-jp').evaluateAll(els => els.map(e => {
      const c = e.cloneNode(true) as Element
      c.querySelectorAll('rt').forEach(r => r.remove())
      return {
        text: c.textContent,
        rt: [...e.querySelectorAll('rt')].map(r => r.textContent),
        known: [...e.querySelectorAll('ruby')].map(r => r.classList.contains('known')),
      }
    })))
  }

  private async checkStep(where: string, item: BasicItem, solid: Set<string>) {
    const p = this.page
    const text = (sel: string) => p.locator(sel).first().textContent()
    if (item.type === 'word') {
      this.check((await text('.glyph-word')) === item.kana, where, 'wrong word on the card')
      this.check((await text('.glyph-meaning')) === item.meaning, where, 'wrong meaning on the card')
    } else if (item.type === 'kanji') {
      this.check((await text('.glyph-hero')) === item.char, where, 'wrong kanji on the card')
      this.check((await p.locator('.readings li').count()) === item.readings.length, where, 'readings missing')
      this.check((await p.locator('.kanji-word-list li').count()) === item.words.length, where, 'example words missing')
      this.check((await p.locator('.trace-card canvas').count()) > 0, where, 'no tracing pad')
    } else {
      this.check((await text('.sent-en-lg')) === `"${item.en}"`, where, 'wrong English on the card')
      await this.checkSentence(where, item, solid)
    }
    await this.checkRomaji(where, item.type !== 'kanji')
    await this.expect(where, 'autoplayed audio', itemAudio(item)[0], () => p.evaluate(() => (window as unknown as { __lastSpoken?: string }).__lastSpoken))
  }

  private async playDialogue(lesson: BasicLesson) {
    const p = this.page
    const lines = lesson.grammar!.dialogue!
    const speakers = [...new Set(lines.map(([who]) => who))]
    const fixed: Record<string, string> = { Maria: 'nanami', Tanaka: 'keita', Clerk: 'keita', Teacher: 'keita' }
    const want = lines.map(([who, id]) => `${fixed[who] ?? ['keita', 'nanami'][speakers.indexOf(who) % 2]}:${itemAudio(basicItem(id)!)[0]}`)
    await p.evaluate(() => { (window as unknown as { __voiceLog: string[] }).__voiceLog = [] })
    await p.getByRole('button', { name: 'Play it all' }).click()
    await p.locator('.dialogue-line.on').first().waitFor()
    await p.getByRole('button', { name: 'Play it all' }).waitFor({ timeout: lines.length * (clips ? 15_000 : 3000) })
    const got = await p.evaluate(() => (window as unknown as { __voiceLog: string[] }).__voiceLog)
    this.check(same(got, want), `${lesson.id} dialogue`, `played ${JSON.stringify(got)}, expected ${JSON.stringify(want)}`)
    this.n.dialogueLines += got.length
  }

  private eyeChecked = false
  private async checkEyeButton(where: string) {
    if (this.eyeChecked || this.expected.romaji === 'show') return
    this.eyeChecked = true
    const p = this.page
    await p.getByRole('button', { name: 'Show romaji' }).click()
    await this.checkRomaji(`${where} (eye button on)`, true, 'show')
    await p.getByRole('button', { name: 'Hide romaji' }).click()
    await p.mouse.move(0, 0)
    await this.checkRomaji(`${where} (eye button off)`, false)
  }

  /** Walks one lesson and its quiz. Ends on the results screen; true if every first answer was right. */
  private async lesson(l: BasicLesson): Promise<boolean> {
    const p = this.page
    await p.locator('.basic-lesson').waitFor()
    this.check((await p.locator('.page-title h1').textContent()) === l.title, l.id, 'opened the wrong lesson')
    const solid = new Set(l.items.some(i => i.type === 'sentence')
      ? (await this.api<CardDTO[]>('GET', '/cards')).filter(c => c.id.startsWith('kj:') && c.state === REVIEW_STATE).map(c => c.id.slice(3)) : [])
    const steps: (BasicItem | null)[] = [...(l.grammar ? [null] : []), ...l.items]
    this.check((await p.locator('.steps [role=tab]').count()) === steps.length, l.id, 'wrong number of steps')
    for (const [i, item] of steps.entries()) {
      const where = `${l.id} step ${i + 1}`
      await p.locator('.steps [role=tab]').nth(i).and(p.locator('[aria-selected=true]')).waitFor()
      if (item) {
        await this.checkStep(where, item, solid)
        if (item.type === 'sentence') await this.checkEyeButton(where)
      } else {
        const g = l.grammar!
        this.check((await p.locator('.pattern-block').count()) === g.pattern.length, where, 'pattern blocks missing')
        this.check((await p.locator('.grammar-points li').count()) === g.points.length, where, 'grammar points missing')
        this.check((await p.locator('.dialogue-line').count()) === (g.dialogue?.length ?? 0), where, 'dialogue lines missing')
        if (g.dialogue) await this.playDialogue(l)
      }
      await this.scan(where)
      this.n.steps++
      await p.locator('.lesson-foot .btn.primary').click()
    }
    const score = await this.quiz(l.id, l.items.length, 'lesson')
    this.scores.set(l.id, score)
    this.n.lessons++
    return score === 1
  }

  // ---------- quizzes ----------

  private static readonly MODES: Record<string, string> = {
    'Which word is it?': 'recall', 'What did you hear?': 'hear', 'Type the romaji': 'read',
    'Build it in Japanese': 'build', 'Which particle fills the gap?': 'particle', 'How is this read?': 'reading',
  }

  /** Answers every question on screen until the results; returns the share right on the first try. */
  private async quiz(where: string, size: number, kind: 'lesson' | 'test'): Promise<number> {
    const p = this.page
    let total = size
    let firstRight = 0
    for (let pos = 1; pos <= total; pos++) {
      const at = `${where} question ${pos}`
      const card = p.locator('.quiz-card')
      if (!(await this.expect(at, 'progress', `${pos}/${total}`, async () => (await p.locator('.quiz-top .tabular').textContent({ timeout: 5000 }))?.trim(), 5000))) throw new Error(`${at}: the quiz is out of step`)
      await card.locator('.eyebrow').waitFor()
      const q = await card.evaluate(c => ({
        id: (c as HTMLElement).dataset.item!,
        prompt: c.querySelector('.eyebrow')!.textContent!,
        glyph: c.querySelector('.glyph-quiz-word')?.textContent ?? '',
        blank: [...c.querySelectorAll('.particle-prompt .sent-part')].findIndex(e => e.classList.contains('blank')),
        options: [...c.querySelectorAll('.option')].map(o => (o.querySelector('.option-label') ?? o.querySelector('.glyph'))!.textContent!),
        tiles: [...c.querySelectorAll('.build-bank .tile')].map(t => (t as HTMLElement).dataset.text!),
      }))
      const item = basicItem(q.id)!
      const mode = UnitRun.MODES[q.prompt] ?? (q.prompt.startsWith('What does this') ? 'meaning' : '')
      if (!mode) throw new Error(`${at}: unknown question "${q.prompt}"`)
      const retry = kind === 'lesson' && pos > size
      // Wrong on purpose: each question type once per unit, plus a few more; in the test, two (90% still passes).
      const wrong = !retry && (kind === 'test' ? pos === 4 || pos === 12 : (this.modesRight.has(mode) && !this.modesWrong.has(mode)) || this.rng() < 0.05)

      if (mode === 'hear') {
        await this.expect(at, 'question audio', itemAudio(item)[0], () => p.evaluate(() => (window as unknown as { __lastSpoken?: string }).__lastSpoken))
      }

      let altOrder = false
      let given = ''
      if (mode === 'read' && item.type === 'word') {
        const right = item.alt?.length && this.rng() < 0.3 ? item.alt[Math.floor(this.rng() * item.alt.length)] : item.romaji
        given = wrong ? 'zzz' : right
        await card.locator('.type-answer input').fill(given)
        await card.locator('.type-answer button').click()
      } else if (mode === 'build' && item.type === 'sentence') {
        const seq = this.buildAnswer(item, q.tiles, wrong)
        altOrder = seq.altOrder
        given = seq.tiles.join(' ')
        const free = q.tiles.map(t => ({ t, used: false }))
        for (const t of seq.tiles) {
          const i = free.findIndex(x => x.t === t && !x.used)
          free[i].used = true
          await card.locator('.build-bank .tile').nth(i).click()
        }
        await card.locator('.build-actions .btn.primary').click()
      } else {
        const right = this.rightOptions(item, mode, q)
        const hits = q.options.flatMap((o, i) => (right.includes(o) ? [i] : []))
        if (hits.length !== 1) {
          this.problem(at, `${item.id} ${mode}: ${hits.length} right answers among ${q.options.join(' / ')}`)
          if (!hits.length) throw new Error(`${at}: no right answer offered`)
        }
        let pick = hits[0]
        if (wrong) {
          const others = q.options.map((_, i) => i).filter(i => !hits.includes(i))
          pick = others[Math.floor(this.rng() * others.length)]
        }
        given = q.options[pick]
        await card.locator('.option').nth(pick).click()
      }

      // Right answers other than sentences move on by themselves after 1.5 s, so read the verdict at once.
      await p.locator('.feedback').waitFor({ timeout: 5000 })
      const verdict = await p.locator('.page.quiz').evaluate(pg => ({
        card: pg.querySelector('.quiz-card')!.className.match(/\b(right|wrong)\b/)?.[1],
        feedback: pg.querySelector('.feedback')?.className.match(/\b(right|wrong)\b/)?.[1],
        marked: [...pg.querySelectorAll('.option')].flatMap((o, i) => (o.classList.contains('right') ? [i] : [])),
        detail: !!pg.querySelector('.feedback .item-detail'),
        text: (pg as HTMLElement).innerText,
        saveError: !!pg.querySelector('.error-text'),
      }))
      const want = wrong ? 'wrong' : 'right'
      const graded = verdict.card === want && (verdict.feedback ?? want) === want
      this.check(graded, at, `${item.id} ${mode}: answered "${given}", should be graded ${want}, got ${verdict.card}`)
      if (q.options.length) this.check(verdict.marked.length === 1 && this.rightOptions(item, mode, q).includes(q.options[verdict.marked[0]]), at, `${item.id} ${mode}: marks the wrong option as right`)
      if (wrong || item.type === 'sentence') this.check(verdict.detail, at, `${item.id} ${mode}: no explanation after answering`)
      this.check(!verdict.saveError, at, 'answer was not saved')
      const broken = verdict.text.match(BROKEN)
      if (broken) this.problem(at, `${item.id} ${mode}: broken text "${verdict.text.slice(Math.max(0, broken.index! - 25), broken.index! + 25).replace(/\s+/g, ' ')}"`)
      this.n.screens++
      if (item.type === 'sentence') await this.checkRomaji(at, true)

      this.n.questions++
      ;(wrong ? this.modesWrong : this.modesRight).add(mode)
      if (wrong) { this.n.wrongOnPurpose++; if (graded) this.n.wrongGradedWrong++ }
      if (altOrder) { this.n.altOrders++; if (graded) this.n.altAccepted++ }
      if (!retry && !wrong) firstRight++
      if (kind === 'lesson') {
        this.reviewLog.push(`${item.id} ${mode} ${wrong ? 0 : 1}`)
        if (wrong) total++ // missed items come back once at the end
      }
      const stays = wrong || item.type === 'sentence'
      const go = p.locator('.feedback .btn.primary').click({ timeout: stays ? 5000 : 1600 })
      await (stays ? go : go.catch(() => {})) // it may have moved on by itself
    }

    await p.locator('.page.narrow .tiles-2').waitFor()
    const shown = await p.locator('.tiles-2 .tile-value').allTextContents()
    this.check(same(shown, [`${firstRight}/${size}`, `${Math.round((firstRight / size) * 100)}%`]), `${where} results`, `shows ${shown.join(', ')}, expected ${firstRight}/${size}`)
    await this.scan(`${where} results`)
    return firstRight / size
  }

  private rightOptions(item: BasicItem, mode: string, q: { glyph: string; blank: number; options: string[] }): string[] {
    if (mode === 'recall') return item.type === 'word' ? [item.kana] : []
    if (mode === 'particle') return item.type === 'sentence' ? [item.parts[q.blank].jp] : []
    if (mode === 'reading') return item.type === 'kanji' ? item.words.filter(w => w.written === q.glyph).map(w => w.kana) : []
    return [item.type === 'sentence' ? item.en : item.meaning]
  }

  /** Tiles to tap, in order: an accepted order (another than the main one when there is a choice), or a wrong one. */
  private buildAnswer(s: Sentence, tiles: string[], wrong: boolean): { tiles: string[]; altOrder: boolean } {
    const buildable = (seq: string[]) => {
      const left = [...tiles]
      return seq.every(t => { const i = left.indexOf(t); if (i >= 0) left.splice(i, 1); return i >= 0 })
    }
    const all = acceptedTiles(s)
    const accepted = new Set(all.map(t => t.join('')))
    const [main, ...rest] = all
    if (wrong) {
      const decoy = tiles.find(t => !main.includes(t))
      const tries = [[...main].reverse(), main.slice(0, -1), ...(decoy ? [[...main, decoy]] : [])].filter(t => t.length && !accepted.has(t.join('')))
      return { tiles: tries[Math.floor(this.rng() * tries.length)], altOrder: false }
    }
    const others = rest.filter(t => t.join('') !== main.join('') && buildable(t))
    return others.length && this.rng() < 0.7 ? { tiles: others[Math.floor(this.rng() * others.length)], altOrder: true } : { tiles: main, altOrder: false }
  }

  // ---------- the whole unit ----------

  async walk() {
    const { page: p, unit } = this
    await this.checkBasicUnchanged()
    let onResults = false
    for (const [i, l] of unit.lessons.entries()) {
      const nextButton = p.locator('.actions .btn.primary', { hasText: `Next lesson: ${l.title}` })
      if (onResults) await nextButton.click() // a perfect score offers the next lesson right there
      else {
        await this.home()
        await this.expect(l.id, 'open tiles', [...Array(i + 1).keys()], this.openTiles(unit))
        await this.unitBox(unit).locator('.lesson-tile').nth(i).click()
      }
      onResults = (await this.lesson(l)) && i < unit.lessons.length - 1
    }

    // The unit test.
    await this.home()
    await this.scan('Home, lessons done')
    await this.unitBox(unit).locator('.test-tile').click()
    await p.locator('.exam-rules').waitFor()
    await this.scan('test intro')
    await p.getByRole('button', { name: 'Start', exact: true }).click()
    const score = await this.quiz(unitTestId(unit), unit.test.size, 'test')
    this.n.testScore = `${Math.round(score * 100)}%`
    const next = UNITS[UNITS.indexOf(unit) + 1]
    const h1 = (await p.locator('.page-title h1').innerText()).trim()
    this.check(h1 === (next ? `Intermediate Unit ${unit.n} passed.` : 'Intermediate complete.'), 'test results', `headline "${h1}"`)

    await this.expect('unit test', 'saved score', score, async () => (await this.api<LessonResultDTO[]>('GET', '/lessons')).find(r => r.rowId === unitTestId(unit))?.best)
    await this.home()
    if (next) await this.expect('next unit', `open tiles after ${unitTestId(unit)}`, [0], this.openTiles(next))
    else this.check((await p.locator('.locked-note').innerText()).includes("That's all of Intermediate"), 'Home', 'does not say Intermediate is finished')
    await this.scan('Home, unit passed')

    // What MySQL stored: every quiz answer in order, and every lesson's score.
    await this.expect('database', 'reviews saved', this.reviewLog.length, async () => (await this.api<BackupDTO>('GET', '/export')).reviews.length, 5000)
    const saved = (await this.api<BackupDTO>('GET', '/export')).reviews.map(r => `${r.cardId} ${r.mode} ${r.correct ? 1 : 0}`)
    this.n.reviewsSaved = saved.length
    this.check(same([...saved].sort(), [...this.reviewLog].sort()), 'database', 'saved answers differ from the ones given')
    const results = new Map((await this.api<LessonResultDTO[]>('GET', '/lessons')).map(r => [r.rowId, r]))
    for (const [id, s] of this.scores) this.check(results.get(id)?.best === s && results.get(id)?.attempts === 1, 'database', `${id}: saved ${results.get(id)?.best}, expected ${s}`)
    const missedModes = [...this.modesRight].filter(m => !this.modesWrong.has(m))
    this.check(!missedModes.length, 'coverage', `never answered wrong on purpose: ${missedModes.join(', ')}`)
    const spoken = await p.evaluate(() => (window as unknown as { __browserVoice: string[] }).__browserVoice)
    this.check(!spoken.length, 'audio', `browser voice used for ${spoken.slice(0, 5).join(', ')}`)
  }

  /** Every clip the unit can play, fetched and decoded by the browser in all four voice folders. */
  async decodeClips() {
    const keys = new Set(this.unit.lessons.flatMap(l => l.items).flatMap(i => [
      ...itemAudio(i), ...(i.type === 'kanji' ? i.words.map(w => wordAudioKey(w.kana, w.written)) : []),
    ]))
    const files = [...keys].flatMap(k => FOLDERS.map(f => ({ key: `${k} (${f})`, path: `${f}/${audioFile(k)}` })))
    const bad = await this.page.evaluate(async list => {
      const timing = (await (await fetch('/audio/timing.json')).json()) as Record<string, unknown>
      const ctx = new OfflineAudioContext(1, 1, 48000)
      const out: string[] = []
      const queue = [...list]
      await Promise.all(Array.from({ length: 8 }, async () => {
        for (let f = queue.shift(); f; f = queue.shift()) {
          try {
            const r = await fetch(`/audio/${f.path}`)
            if (!r.ok || !r.headers.get('content-type')?.startsWith('audio/')) { out.push(`${f.key}: not recorded`); continue }
            const b = await ctx.decodeAudioData(await r.arrayBuffer())
            const d = b.getChannelData(0)
            let peak = 0
            for (const x of d) peak = Math.max(peak, Math.abs(x))
            if (b.duration < 0.1 || peak < 0.01) out.push(`${f.key}: silent or empty`)
            else if (!timing[f.path]) out.push(`${f.key}: no timing data`)
          } catch (e) {
            out.push(`${f.key}: ${(e as Error).message}`)
          }
        }
      }))
      return out
    }, files)
    this.n.clips = files.length
    this.n.clipsBad = bad.length
    for (const b of bad.slice(0, 10)) this.problem('clip', b)
    if (bad.length > 10) this.problem('clip', `… and ${bad.length - 10} more`)
  }
}

// ---------- the run ----------

async function runUnit(unit: Unit, browser: Browser, db: Connection): Promise<UnitRun> {
  const context: BrowserContext = await browser.newContext({ reducedMotion: 'reduce', ...(phone
    ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }
    : { viewport: { width: 1280, height: 900 } }) })
  context.setDefaultTimeout(10_000)
  // tsx wraps named functions in a __name() helper that doesn't exist in the page.
  await context.addInitScript(`
    globalThis.__name = f => f
    window.__browserVoice = []
    if (window.speechSynthesis) {
      const speak = speechSynthesis.speak.bind(speechSynthesis)
      speechSynthesis.speak = u => { window.__browserVoice.push(u.text); speak(u) }
    }`)
  if (!clips) {
    await context.route(/\/audio\/.*\.mp3$/, r => r.fulfill({ contentType: 'audio/wav', body: STUB_CLIP }))
    await context.route('**/audio/timing.json', r => r.fulfill({ json: {} }))
  }
  const page = await context.newPage()
  const run = new UnitRun(unit, page)
  // The one expected error: the app asks who is logged in before the account exists.
  page.on('console', m => {
    const expected401 = m.location().url.endsWith('/api/auth/me') && m.text().includes('401')
    if (m.type() === 'error' && !expected401) run.problem('console error', m.text().slice(0, 300))
    if (m.type() === 'warning' && m.text().includes('falling back')) run.problem('console warning', m.text().slice(0, 300))
  })
  page.on('pageerror', e => run.problem('page error', e.message.slice(0, 300)))
  try {
    if (clipsOnly) {
      await page.goto(`http://localhost:${PORT}/`)
      await run.decodeClips()
    } else {
      await run.register(db)
      await run.seed()
      await run.checkUnlocking()
      await run.walk()
      if (clips) await run.decodeClips()
    }
  } catch (e) {
    run.problem('STOPPED', (e as Error).message.split('\n').slice(0, 4).join(' '))
    mkdirSync(RESULTS, { recursive: true })
    await page.screenshot({ path: `${RESULTS}${unit.id}.png`, fullPage: true }).catch(() => {})
  }
  await context.close().catch(() => {})
  return run
}

try {
  takeLock()
} catch (e) {
  console.error((e as Error).message)
  process.exit(1)
}
let server: ViteDevServer | undefined
let browser: Browser | undefined
let db: Connection | undefined
const accounts: string[] = []
let finishing: Promise<void> | undefined
/** Closes only what this run started, and removes only the accounts it made. */
const finish = () => (finishing ??= (async () => {
  await browser?.close().catch(() => {})
  if (db) {
    const made = (await listTestAccounts(db)).filter(a => accounts.includes(a.username)).map(a => a.username)
    for (const d of await deleteAccounts(db, accounts)) console.log(`cleaned up ${d.username} (${d.rows} rows)`)
    if (made.length) {
      const left = (await listTestAccounts(db)).map(a => a.username)
      console.log(left.length ? `other e2e accounts, not made by this run and left alone: ${left.join(', ')}` : 'no test accounts left')
    }
    await db.end()
  }
  await server?.close().catch(() => {})
  releaseLock()
})())
process.on('SIGINT', () => void finish().finally(() => process.exit(130)))

let failed = true
try {
  db = await connect()
  // Its own server and cache, so it never touches a dev server that is already running. No reloads mid-test.
  server = await createServer({ server: { port: PORT, strictPort: true, hmr: false }, cacheDir: 'node_modules/.vite-e2e', logLevel: 'warn' })
  await server.listen()
  browser = await chromium.launch({
    channel: 'chrome',
    headless: false,
    // Several windows overlap: without these Chrome slows down the ones behind.
    args: ['--mute-audio', '--autoplay-policy=no-user-gesture-required', '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding', '--disable-background-timer-throttling'],
  })
  console.log(`${units.map(u => u.id).join(' ')} · ${clipsOnly ? 'clips only' : `romaji ${reading.romaji}, script ${reading.script}, ${phone ? 'phone' : 'desktop'}, clips ${clips ? 'real' : 'stubbed'}`} · ${jobs} at a time`)
  const queue = [...units]
  const runs: UnitRun[] = []
  await Promise.all(Array.from({ length: Math.min(jobs, queue.length) }, async () => {
    for (let u = queue.shift(); u; u = queue.shift()) {
      const t = Date.now()
      const run = await runUnit(u, browser!, db!)
      runs.push(run)
      const n = run.n
      console.log(`\n${run.problems.length ? 'FAIL' : 'PASS'} ${u.id} ${u.title} (${Math.round((Date.now() - t) / 1000)} s)`)
      if (!clipsOnly) {
        console.log(`  ${n.lessons}/${u.lessons.length} lessons, ${n.steps} steps, ${n.screens} screens scanned, dialogue ${n.dialogueLines} lines, test ${n.testScore}`)
        console.log(`  ${n.questions} questions: ${n.wrongGradedWrong}/${n.wrongOnPurpose} deliberate mistakes graded wrong, ${n.altAccepted}/${n.altOrders} other word orders accepted, ${n.reviewsSaved} answers in MySQL`)
      }
      if (clips) console.log(`  ${n.clips - n.clipsBad}/${n.clips} clips decoded`)
      for (const x of run.problems.slice(0, 30)) console.log(`  - ${x}`)
      if (run.problems.length > 30) console.log(`  … and ${run.problems.length - 30} more`)
    }
  }))
  const bad = runs.filter(r => r.problems.length).length
  console.log(`\n${runs.length - bad} of ${runs.length} units passed`)
  failed = bad > 0
} catch (e) {
  console.error((e as Error).message)
} finally {
  await finish()
}
process.exit(failed ? 1 : 0)
