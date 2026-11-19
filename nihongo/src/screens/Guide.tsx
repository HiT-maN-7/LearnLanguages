import { ArrowRight } from 'lucide-react'
import { useEffect } from 'react'
import { Furigana, Jp, Sensei } from '../components/ui'
import type { Nav } from '../nav'

const TOC = [
  { id: 'start', title: 'How it works' },
  { id: 'reviews', title: 'Reviews & waiting' },
  { id: 'lessons', title: 'Lessons & retrying' },
  { id: 'quiz', title: 'Question types' },
  { id: 'scripts', title: 'The three scripts' },
  { id: 'marks', title: 'Special marks' },
  { id: 'exam', title: 'Graduation exam' },
  { id: 'basic', title: 'Basic level' },
  { id: 'intermediate', title: 'Intermediate level' },
  { id: 'glossary', title: 'Japanese in this app' },
]

const INTERVALS = ['Learn it', '~10 min', '1 day', '~3 days', '~1 week', '~3 weeks', 'months']

const GLOSSARY: [jp: string, romaji: string, meaning: string][] = [
  ['先生', 'sensei', 'teacher. Your rude one.'],
  ['師', 'shi', 'master, teacher. The red seal next to Sensei.'],
  ['日本語', 'nihongo', 'the Japanese language. The app\'s name.'],
  ['日', 'hi / ni', 'sun, day. The app\'s logo; first character of 日本 (Nihon), Japan.'],
  ['おかえり', 'okaeri', 'welcome back (said to someone coming home).'],
  ['ひらがな', 'hiragana', 'the rounded script.'],
  ['カタカナ', 'katakana', 'the angular script.'],
  ['漢字', 'kanji', 'Chinese-origin characters with meanings.'],
  ['ローマ字', 'rōmaji', 'Japanese written in the Latin alphabet: "sushi".'],
  ['ふりがな', 'furigana', 'small kana printed above kanji to show how it\'s read.'],
  ['入門', 'nyūmon', 'entry, introduction. Level 1.'],
  ['初級', 'shokyū', 'basic level. Level 2.'],
  ['中級', 'chūkyū', 'intermediate. Level 3.'],
  ['会話', 'kaiwa', 'conversation. Level 4.'],
  ['上級', 'jōkyū', 'advanced. Level 5.'],
  ['自己紹介', 'jikoshōkai', 'self-introduction. Basic Unit 1.'],
  ['女', 'onna', 'woman (female voice).'],
  ['男', 'otoko', 'man (male voice).'],
]

export function Guide({ nav, section }: { nav: Nav; section?: string }) {
  useEffect(() => {
    if (section) document.getElementById(section)?.scrollIntoView({ block: 'start' })
  }, [section])

  return (
    <div className="page guide">
      <div className="page-title">
        <span className="eyebrow">Guide</span>
        <h1>How this works</h1>
      </div>
      <Sensei mood="smug" line="Read this once. It's short. Then you'll stop wondering why I won't let you review yet." compact />

      <nav className="toc" aria-label="Guide sections">
        {TOC.map(t => <a key={t.id} href={`#${t.id}`} onClick={e => { e.preventDefault(); document.getElementById(t.id)?.scrollIntoView({ behavior: 'smooth' }) }}>{t.title}</a>)}
      </nav>

      <section id="start" className="card pad guide-section">
        <h2>How it works</h2>
        <p>Every day, do three things, in this order. Home's <strong>Today's plan</strong> walks you through them.</p>
        <ol className="guide-steps">
          <li><strong>Reviews.</strong> Characters you already learned, brought back right before you'd forget them. Takes 2–5 minutes.</li>
          <li><strong>One new lesson</strong> (about 5 characters): see, hear, trace, then a short quiz. Take at most 2 a day.</li>
          <li><strong>Extra practice</strong> if you want more. Optional.</li>
        </ol>
        <p className="muted">That's it. About 15 minutes a day gets you through both alphabets in 3–4 weeks.</p>
      </section>

      <section id="reviews" className="card pad guide-section">
        <h2>Reviews &amp; why you sometimes have to wait</h2>
        <p>
          The app uses <strong>spaced repetition</strong>: each character comes back for review at the moment you're about to forget it.
          Remembering something just before it slips is what moves it into long-term memory. Reviewing it while it's still fresh barely helps.
        </p>
        <div className="intervals" aria-label="Typical review intervals">
          {INTERVALS.map((s, i) => (
            <span key={s} className="interval">
              {s}
              {i < INTERVALS.length - 1 && <ArrowRight size={13} />}
            </span>
          ))}
        </div>
        <p className="muted small">Each correct answer pushes the next review further out. Get it wrong and it comes back sooner. Fast correct answers stretch the gap more than slow ones.</p>
        <dl className="faq">
          <dt>Why can't I review right now?</dt>
          <dd>Nothing is <em>due</em> yet. Right after a lesson, those characters come back in about 10 minutes. Home shows a live countdown. Meanwhile, do the next lesson or use <strong>Practice now</strong>.</dd>
          <dt>What does "due" mean?</dt>
          <dd>Due = its review time has arrived. The "Due now" number is how many are waiting.</dd>
          <dt>What does "solid" mean?</dt>
          <dd>A character is solid once it has graduated to long-term review (days apart instead of minutes). The bar under each lesson shows how much of it is solid.</dd>
          <dt>Does extra practice count?</dt>
          <dd>It helps you, but it doesn't move the schedule. Only real reviews do, so the timing stays honest.</dd>
        </dl>
      </section>

      <section id="lessons" className="card pad guide-section">
        <h2>Lessons &amp; retrying</h2>
        <p>A lesson shows each character with its sound (two voices, plus a slow version), Sensei's memory trick, a real word that uses it, and a tracing pad. Then <strong>Done, quiz me</strong> starts a quick quiz on just those characters.</p>
        <p>Your <strong>best score</strong> for each lesson is saved and shown on its tile. Anything under 100% gets a <strong>Retry</strong> button, and you can redo a lesson as often as you like. Retrying also counts as review.</p>
        <p className="muted">Lessons unlock in order. Katakana opens after the 46 basic hiragana. After 2 new lessons in a day, Sensei will tell you to stop: memory consolidates while you sleep.</p>
      </section>

      <section id="quiz" className="card pad guide-section">
        <h2>Question types</h2>
        <ul className="guide-list">
          <li><strong>Type the romaji:</strong> see あ, type "a". Spelling variants are accepted: "shi"/"si", "kōhī"/"koohii"/"ko-hi-".</li>
          <li><strong>Which one did you hear?</strong> Listen, pick the character. Press R to replay; the snail plays it slowly.</li>
          <li><strong>Which kana is this?</strong> See "ka", pick か from look-alikes.</li>
          <li><strong>Same sound in katakana?</strong> See あ, pick ア. Appears once you know both.</li>
          <li><strong>Words with っ and long vowels:</strong> tell コーヒー from コヒー by ear.</li>
        </ul>
        <p className="muted small">Keyboard: 1–4 to pick, Enter to continue, R to replay. Missed items come back at the end of the session.</p>
      </section>

      <section id="scripts" className="card pad guide-section">
        <h2>The three scripts</h2>
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Script</th><th>Looks</th><th>Used for</th><th>Example</th></tr></thead>
            <tbody>
              <tr><td><Jp romaji="hiragana" meaning="the rounded script">ひらがな</Jp></td><td>rounded</td><td>native words, grammar endings, particles</td><td><Jp romaji="neko" meaning="cat">ねこ</Jp></td></tr>
              <tr><td><Jp romaji="katakana" meaning="the angular script">カタカナ</Jp></td><td>angular</td><td>loanwords, foreign names, brands, emphasis</td><td><Jp romaji="kōhī" meaning="coffee">コーヒー</Jp></td></tr>
              <tr><td><Jp romaji="kanji" meaning="characters with meanings">漢字</Jp></td><td>complex</td><td>most nouns and verb stems; each has a meaning</td><td><Furigana kanji="猫" reading="ねこ" /> (cat)</td></tr>
            </tbody>
          </table>
        </div>
        <p>Hiragana and katakana spell <strong>the same sounds</strong>: あ and ア are both "a". Beginner covers both. Kanji starts in the next level; until then, any kanji you see in examples has its reading printed on top.</p>
      </section>

      <section id="marks" className="card pad guide-section">
        <h2>Special marks</h2>
        <ul className="guide-list">
          <li><strong>゛ (dakuten)</strong> voices a consonant: か ka → が ga. <strong>゜ (handakuten)</strong> turns h into p: は ha → ぱ pa.</li>
          <li><strong>Small ゃ ゅ ょ</strong> squash into the kana before: き + ゃ = きゃ "kya" (one beat, not two).</li>
          <li><strong>Small っ</strong> is a one-beat pause that doubles the next consonant: きって "kitte".</li>
          <li><strong>ー</strong> (katakana) holds the vowel one extra beat: コーヒー "kōhī". Hiragana writes long vowels with an extra vowel: おかあさん "okāsan".</li>
        </ul>
      </section>

      <section id="exam" className="card pad guide-section">
        <h2>Graduation exam</h2>
        <p>Unlocks when every hiragana and katakana lesson is done: 30 questions (12 hiragana, 12 katakana, 6 words). Score 85% to complete Beginner. It doesn't touch your review schedule, and you can retake it anytime.</p>
      </section>

      <section id="basic" className="card pad guide-section">
        <h2>Basic level</h2>
        <p>Opens after the graduation exam. Lessons come in units; each unit ends with a test (80% to pass). There are three kinds of lesson:</p>
        <ul className="guide-list">
          <li><strong>Vocabulary:</strong> about 8 words, each with audio, Sensei's notes and a sentence that uses it.</li>
          <li><strong>Grammar:</strong> one rule, shown as labelled blocks, then example sentences broken down part by part: the kana, how it sounds, and what each part does.</li>
          <li><strong>Kanji:</strong> characters behind words you already know, with their meaning, readings and a tracing pad. Kanji always comes with its reading on top.</li>
        </ul>
        <h3 className="h-sub">New question types</h3>
        <ul className="guide-list">
          <li><strong>What does this mean?</strong> See a word, sentence or kanji, pick the English.</li>
          <li><strong>Which word is it?</strong> See the English (or a number), pick the Japanese.</li>
          <li><strong>What did you hear?</strong> Listen, pick the meaning. R replays, the snail plays it slowly.</li>
          <li><strong>Build it in Japanese:</strong> tap the blocks into the right order. There's always a block or two that doesn't belong. Any natural word order counts ("at home, rice, eat" or "rice, at home, eat"). Backspace undoes, Enter checks.</li>
          <li><strong>Which particle fills the gap?</strong> は, か, の, を, に, で… Particles are tiny and do all the work. Where two are equally right (に and へ for "go to"), either counts.</li>
          <li><strong>How is this read?</strong> See a word in kanji, pick its reading.</li>
        </ul>
        <p className="muted small">Particles are highlighted in red in every sentence breakdown. One trap: the particle は is pronounced "wa".</p>
      </section>

      <section id="intermediate" className="card pad guide-section">
        <h2>Intermediate level</h2>
        <p>Opens after the last Basic unit test (Unit 8). It works exactly like Basic: units of vocabulary, grammar and kanji lessons, the same question types, and a unit test at the end of each unit (80% to pass). Everything goes into the same review queue.</p>
        <p>What changes is the Japanese. Basic taught the polite <Jp romaji="desu / masu" meaning="the polite verb endings">です / ます</Jp> forms; Intermediate adds the <strong>plain forms</strong> that friends, books and most grammar are built on, then casual speech, permission and rules, experiences, comparisons, reasons, ability, and giving and receiving. Roughly JLPT N4.</p>
        <h3 className="h-sub">Reading changes from here</h3>
        <ul className="guide-list">
          <li><strong>Sentences use kanji.</strong> They are written the way Japanese is really written, with the reading in small kana on top of every kanji.</li>
          <li><strong>Readings fade as you learn.</strong> Once a kanji's card is solid in your reviews, its reading hides until you tap or hover it. Kanji you haven't learned always keep their reading.</li>
          <li><strong>Romaji waits behind a tap.</strong> You read kana fluently by now; romaji only slows you down. Tap any blurred romaji to see it, or use the eye button in a lesson or quiz to show it all for a moment.</li>
          <li>Prefer the old way? <strong>Settings → Reading</strong> has Romaji (Auto / Show / Tap to reveal / Hide) and Sentences (Auto / Kana only / Kanji + readings).</li>
        </ul>
      </section>

      <section id="glossary" className="card pad guide-section">
        <h2>Japanese you'll see in this app</h2>
        <p className="muted small">Hover or tap any Japanese in the interface to see this too.</p>
        <ul className="glossary">
          {GLOSSARY.map(([jp, romaji, meaning]) => (
            <li key={jp}>
              <span className="glossary-jp" lang="ja">{jp}</span>
              <span className="glossary-romaji">{romaji}</span>
              <span className="muted">{meaning}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="actions">
        <button className="btn primary" onClick={() => nav({ name: 'home' })}>Back to today's plan <ArrowRight size={16} /></button>
      </div>
    </div>
  )
}
