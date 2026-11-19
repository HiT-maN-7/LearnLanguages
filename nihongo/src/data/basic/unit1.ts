import { DESU, KA, kanjiFor, lessonsFor, MARIA, NO, sentences, TANAKA, WA, WATASHI, words } from './build'
import type { Unit } from './types'

const lesson = lessonsFor('u1')

// ---------- Unit 1: introducing yourself ----------

const hello = lesson('u1-hello', 'vocab', 'Greetings',
  'Eight phrases that cover most first meetings. Get these wrong and nobody will stay long enough to hear your grammar.',
  words('u1-hello', 'greeting', [
    { id: 'ohayou', kana: 'おはようございます', romaji: 'ohayou gozaimasu', alt: ['ohayo gozaimasu'], meaning: 'good morning', note: 'Polite "good morning". With friends it shrinks to {おはよう|ohayō|morning}. Say the long one to Sensei. Before 11 am, or whenever you crawl out of bed.' },
    { id: 'konnichiwa', kana: 'こんにちは', romaji: 'konnichiwa', meaning: 'hello; good afternoon', note: 'The last は is read *wa*, not ha. It is a fossil of the particle は, which you meet later in this unit. Also a bit formal: friends rarely say it to each other.' },
    { id: 'konbanwa', kana: 'こんばんは', romaji: 'konbanwa', alt: ['kombanwa'], meaning: 'good evening', note: 'The evening version of こんにちは. Same fossil: the は at the end is *wa*.' },
    { id: 'sayounara', kana: 'さようなら', romaji: 'sayounara', alt: ['sayonara'], meaning: 'goodbye', note: 'Sounds dramatic because it is: a "we may never meet again" goodbye. Friends say {じゃあね|jā ne|see ya}. Save さようなら for exes and the last day of school.' },
    { id: 'arigatou', kana: 'ありがとうございます', romaji: 'arigatou gozaimasu', alt: ['arigato gozaimasu'], meaning: 'thank you', note: 'Polite thank you. With friends, drop the ございます: {ありがとう|arigatō|thanks}. Sensei expects the long version. Always.' },
    { id: 'sumimasen', kana: 'すみません', romaji: 'sumimasen', meaning: 'excuse me; sorry', note: 'The Swiss army knife of Japanese: sorry, excuse me, thanks for the trouble, and "waiter, over here". When in doubt, すみません.' },
    { id: 'hajimemashite', kana: 'はじめまして', written: '初めまして', romaji: 'hajimemashite', meaning: 'nice to meet you', note: 'Literally "for the first time". Only for the very first meeting. Say it twice to the same person and they will assume memory loss.' },
    { id: 'yoroshiku', kana: 'よろしくおねがいします', written: 'よろしくお願いします', romaji: 'yoroshiku onegaishimasu', meaning: 'please treat me kindly', note: 'No real English match: "please be kind to me, I am in your hands". Ends every self-introduction. A small bow helps. Not too deep, this is not an apology.' },
  ]))

const people = lesson('u1-people', 'vocab', 'People',
  'Who you are and who you are talking to. Mostly nouns, so no grammar yet. Enjoy the peace while it lasts.',
  words('u1-people', 'person', [
    { id: 'watashi', kana: 'わたし', written: '私', meaning: 'I, me', note: 'The default "I": polite, neutral, never wrong. Japanese also drops "I" whenever it is obvious, which is most of the time.' },
    { id: 'anata', kana: 'あなた', meaning: 'you', note: 'Textbook "you". In real life it can sound cold, or like a wife talking to her husband. Use the person\'s name + さん instead. Sensei is being serious for once.' },
    { id: 'san', kana: 'さん', meaning: 'Mr./Ms. (after a name)', note: 'Goes *after* other people\'s names: {たなかさん|Tanaka-san|Mr./Ms. Tanaka}. Works for anyone, any gender. Never put it after your own name. That is how Sensei spots a beginner.' },
    { id: 'namae', kana: 'なまえ', written: '名前', meaning: 'name', note: 'Polite version when asking someone else\'s: {おなまえ|onamae|(your) name}. The お is a politeness prefix. You will see it everywhere.' },
    { id: 'gakusei', kana: 'がくせい', written: '学生', meaning: 'student', note: 'がく (study) + せい (life). Someone whose life is studying. Or so they claim.' },
    { id: 'sensei', kana: 'せんせい', written: '先生', meaning: 'teacher', note: 'Teachers, doctors, lawyers. Never call *yourself* せんせい: it is like calling yourself "the honorable me". I am allowed. You are not.' },
    { id: 'kaishain', kana: 'かいしゃいん', written: '会社員', meaning: 'office worker', note: 'Literally "company member". The default adult answer to "what do you do?". Soul sold separately.' },
    { id: 'tomodachi', kana: 'ともだち', written: '友達', meaning: 'friend', note: 'You will need these. Sensei does not count.' },
  ]))

const numbers = lesson('u1-numbers', 'vocab', 'Numbers 1–10',
  'Count to ten. Two numbers have a spare reading, because Japan thinks you have too much free time.',
  words('u1-numbers', 'number', [
    { id: 'ichi', kana: 'いち', meaning: '1 (one)', cue: '1', note: 'One. Short and sharp: i-chi.' },
    { id: 'ni', kana: 'に', meaning: '2 (two)', cue: '2', note: 'Two. Same sound as the kana に. Easy points.' },
    { id: 'san3', kana: 'さん', meaning: '3 (three)', cue: '3', note: 'Three. Sounds exactly like さん (Mr./Ms.). Context tells them apart. "Three Tanaka" is not a thing.' },
    { id: 'yon', kana: 'よん', alt: ['shi', 'si'], meaning: '4 (four)', cue: '4', note: 'Four is usually よん. The other reading, し, also means "death", so people avoid it. Hospitals skip room 4. You have been warned.' },
    { id: 'go', kana: 'ご', meaning: '5 (five)', cue: '5', note: 'Five. One syllable. Go.' },
    { id: 'roku', kana: 'ろく', meaning: '6 (six)', cue: '6', note: 'Six. The r is the light tap from the R-row. Do not growl it.' },
    { id: 'nana', kana: 'なな', alt: ['shichi', 'sichi'], meaning: '7 (seven)', cue: '7', note: 'Seven is usually なな. The other reading, しち, is easy to mishear as いち, so なな wins on the phone.' },
    { id: 'hachi', kana: 'はち', meaning: '8 (eight)', cue: '8', note: 'Eight. Also the word for "bee". Count carefully near hives.' },
    { id: 'kyuu', kana: 'きゅう', alt: ['ku'], meaning: '9 (nine)', cue: '9', note: 'Nine is usually きゅう (a long kyū). The other reading, く, also means "suffering". Japanese numbers are emotionally complicated.' },
    { id: 'juu', kana: 'じゅう', meaning: '10 (ten)', cue: '10', note: 'Ten. Long vowel: jū, not ju. From here, 11 is just じゅういち: "ten one". Japanese math is honest like that.' },
  ]))

const world = lesson('u1-world', 'vocab', 'Countries & languages',
  'Country + じん = a person from there. Country + ご = its language. That is the whole system. No "-ese", "-ish", "-ian" nonsense.',
  words('u1-world', 'country', [
    { id: 'nihon', kana: 'にほん', written: '日本', meaning: 'Japan', note: 'Literally "origin of the sun": the land of the rising sun. You will learn both kanji in this unit.' },
    { id: 'nihonjin', kana: 'にほんじん', written: '日本人', meaning: 'Japanese (person)', note: 'にほん + じん (person). A Japanese person.' },
    { id: 'nihongo', kana: 'にほんご', written: '日本語', meaning: 'Japanese (language)', note: 'にほん + ご (language). What you are failing to learn right now. Kidding. Mostly.' },
    { id: 'amerika', kana: 'アメリカ', meaning: 'America (USA)', note: 'Katakana, because it is a foreign name. Every country outside East Asia is in katakana. Your country probably is too.' },
    { id: 'amerikajin', kana: 'アメリカじん', written: 'アメリカ人', meaning: 'American (person)', note: 'アメリカ + じん. See? The system works. Try it with your own country.' },
    { id: 'igirisu', kana: 'イギリス', meaning: 'the UK', note: 'From the Portuguese "Inglês". Japan learned "England" from Portuguese sailors in the 1500s and never updated.' },
    { id: 'chuugoku', kana: 'ちゅうごく', written: '中国', meaning: 'China', note: 'Literally "middle country". Written in kanji, not katakana: East Asian countries get kanji names.' },
    { id: 'indo', kana: 'インド', meaning: 'India', note: 'Katakana again. インドじん is an Indian person, インドの (Indian) curry is a Japanese national obsession.' },
  ]))

const wa = lesson('u1-wa', 'grammar', 'は and です: "X is Y"',
  'Your first grammar. One particle, one ending, infinite introductions.',
  sentences('u1-wa', [
    { parts: [WATASHI, WA, ['がくせい', 'student', '学生'], DESU], en: 'I am a student.' },
    { parts: [TANAKA, WA, ['せんせい', 'teacher', '先生'], DESU], en: 'Tanaka-san is a teacher.', note: 'No "a", no "the". Japanese simply does not have them. One less thing to get wrong.' },
    { parts: [WATASHI, WA, ['アメリカじん', 'American', 'アメリカ人'], DESU], en: 'I am American.' },
    { parts: [['ともだち', 'friend', '友達'], WA, ['にほんじん', 'Japanese', '日本人'], DESU], en: 'My friend is Japanese.', note: 'Nobody said "my". When it is obvious whose friend, Japanese leaves it out.' },
    { parts: [MARIA, WA, ['かいしゃいん', 'office worker', '会社員'], DESU], en: 'Maria is an office worker.' },
  ]),
  {
    pattern: [{ jp: 'X', gloss: 'topic' }, { jp: 'は', gloss: 'wa', particle: true }, { jp: 'Y', gloss: 'what it is' }, { jp: 'です', gloss: 'is / am / are' }],
    points: [
      '*は marks the topic*: "as for X...". As a particle it is pronounced *wa*, even though the kana is は (ha). Sensei warned you about this in hiragana.',
      '*です goes at the very end* and means "is / am / are", politely. It never changes for I, you or they.',
      'Topic first, verb last: {わたしは がくせいです|watashi wa gakusei desu|I am a student} is literally "as for me, student is". Yoda was onto something.',
    ],
  })

const ka = lesson('u1-ka', 'grammar', 'か: questions, yes and no',
  'Questions in Japanese: add one syllable. Answers: also easy. Sensei is suspicious of how easy this is.',
  [
    ...words('u1-ka', 'answer', [
      { id: 'hai', kana: 'はい', meaning: 'yes', note: 'Yes. Also "I am listening" and "here!" when the teacher calls your name. Japanese people say はい constantly, often without agreeing to anything.' },
      { id: 'iie', kana: 'いいえ', meaning: 'no', note: 'No. Honestly, a bit blunt in real life: people soften it to {いえいえ|ie ie|no no (modest)} or just say ちょっと... and let you work it out.' },
    ]),
    ...sentences('u1-ka', [
      { parts: [TANAKA, WA, ['せんせい', 'teacher', '先生'], DESU, KA], en: 'Is Tanaka-san a teacher?' },
      { parts: [['はい、', 'yes,'], ['せんせい', 'teacher', '先生'], DESU], en: 'Yes, he is a teacher.', note: 'No "he" or "she" in the answer: it is obvious who we mean, so Japanese drops it.' },
      { parts: [['いいえ、', 'no,'], ['せんせい', 'teacher', '先生'], ['じゃありません', 'is not', undefined, 'ja arimasen']], en: 'No, he is not a teacher.', note: 'じゃありません replaces です for "is not". You will also hear the stiffer ではありません. Same meaning.' },
      { parts: [MARIA, WA, ['にほんじん', 'Japanese', '日本人'], DESU, KA], en: 'Is Maria Japanese?' },
      { parts: [['いいえ、', 'no,'], ['アメリカじん', 'American', 'アメリカ人'], DESU], en: 'No, she is American.' },
    ]),
  ],
  {
    pattern: [{ jp: '…です', gloss: 'a statement' }, { jp: 'か', gloss: '?', particle: true }],
    points: [
      '*Add か to the end* and a statement becomes a question. No word shuffling. Japanese writes 。 after it; a question mark is optional.',
      'Answer with *はい* (yes) or *いいえ* (no), then repeat the important bit.',
      'For "is *not*", swap です for *じゃありません*: {がくせいじゃありません|gakusei ja arimasen|(I) am not a student}.',
    ],
  })

const no = lesson('u1-no', 'grammar', 'の: my, your, of',
  'One particle that means "my", "your", "Tanaka\'s" and "of". Efficient. Unlike you.',
  sentences('u1-no', [
    { parts: [WATASHI, NO, ['なまえ', 'name', '名前'], WA, ['マリア', 'Maria', undefined, 'Maria'], DESU], en: 'My name is Maria.' },
    { parts: [TANAKA, WA, WATASHI, NO, ['ともだち', 'friend', '友達'], DESU], en: 'Tanaka-san is my friend.' },
    { parts: [['やまださん', 'Mr./Ms. Yamada', '山田さん', 'Yamada-san'], WA, ['にほんご', 'Japanese', '日本語'], NO, ['せんせい', 'teacher', '先生'], DESU], en: 'Yamada-san is a Japanese teacher.', note: 'にほんごの せんせい is a teacher *of Japanese*. "Japanese teacher" is ambiguous in English. Not here.' },
    { parts: [WATASHI, NO, ['せんせい', 'teacher', '先生'], WA, ['にほんじん', 'Japanese', '日本人'], DESU], en: 'My teacher is Japanese.' },
  ]),
  {
    pattern: [{ jp: 'X', gloss: 'owner' }, { jp: 'の', gloss: 'no', particle: true }, { jp: 'Y', gloss: 'thing' }],
    points: [
      '*X の Y = X\'s Y*. {わたしの なまえ|watashi no namae|my name}, {たなかさんの ともだち|Tanaka-san no tomodachi|Tanaka\'s friend}.',
      'The order matches English "\'s": owner first, thing second.',
      'It also does "of / about": {にほんごの せんせい|nihongo no sensei|a teacher of Japanese}.',
    ],
  })

const kanji = kanjiFor('u1-kanji')

const kanjiLesson = lesson('u1-kanji', 'kanji', 'First kanji: sun, book, person, study, life',
  'You already know words that use these five. Now meet the characters behind them. Each kanji has a meaning, and its reading changes with the word.',
  [
    kanji('日', 'sun, day', [{ kana: 'に', where: 'in {日本|nihon|Japan}' }, { kana: 'ひ', where: 'on its own: sun, day' }],
      [{ written: '日本', kana: 'にほん', meaning: 'Japan' }],
      'A window with the sun shining through it. Or a sun drawn by someone who only owns a ruler.'),
    kanji('本', 'book; origin', [{ kana: 'ほん', where: 'in {日本|nihon|Japan}, and alone: book' }],
      [{ written: '日本', kana: 'にほん', meaning: 'Japan ("sun origin")' }, { written: '本', kana: 'ほん', meaning: 'book' }],
      'A tree ({木|ki|tree}) with a line marking its root: the origin. Also "book", because books come from trees. {日本|nihon|Japan} = where the sun originates. Poetic. Unlike your handwriting.'),
    kanji('人', 'person', [{ kana: 'じん', where: 'after a country: {日本人|nihonjin|Japanese person}' }, { kana: 'ひと', where: 'on its own: a person' }],
      [{ written: '人', kana: 'ひと', meaning: 'person' }, { written: '日本人', kana: 'にほんじん', meaning: 'Japanese person' }, { written: 'アメリカ人', kana: 'アメリカじん', meaning: 'American' }],
      'A person walking: two legs, nothing else. The easiest kanji you will ever meet. Savor it.'),
    kanji('学', 'study, learning', [{ kana: 'がく', where: 'in {学生|gakusei|student}' }],
      [{ written: '学生', kana: 'がくせい', meaning: 'student' }],
      'A child ({子|ko|child}) under a schoolhouse roof, with three sparks of knowledge on top. The sparks are optimism. They fade.'),
    kanji('生', 'life, birth', [{ kana: 'せい', where: 'in {学生|gakusei|student} and {先生|sensei|teacher}' }],
      [{ written: '学生', kana: 'がくせい', meaning: 'student ("study life")' }, { written: '先生', kana: 'せんせい', meaning: 'teacher ("born before")' }],
      'A plant sprouting out of the ground: life. {先生|sensei|teacher} literally means "born before", which is why teachers think they know better. We do.'),
  ])

const intro = lesson('u1-intro', 'grammar', 'Put it together: introduce yourself',
  'A real first meeting, start to finish, using only what you learned in this unit. Then the unit test. No pressure.',
  [
    ...words('u1-intro', 'phrase', [
      { id: 'soudesuka', kana: 'そうですか', romaji: 'sou desu ka', alt: ['so desu ka'], meaning: 'I see; is that so?', note: 'The reply to anything you do not have a reply to. Falling tone = "I see". Rising tone = "really?". Japanese conversations run on this.' },
    ]),
    ...sentences('u1-intro', [
      { parts: [['はじめまして、', 'nice to meet you,', '初めまして、'], ['たなか', 'Tanaka', '田中', 'Tanaka'], DESU], en: 'Nice to meet you, I am Tanaka.', note: 'Your own name: no さん. Ever.' },
      { parts: [['はじめまして、', 'nice to meet you,', '初めまして、'], ['マリア', 'Maria', undefined, 'Maria'], DESU], en: 'Nice to meet you, I am Maria.' },
      { parts: [MARIA, WA, ['がくせい', 'student', '学生'], DESU, KA], en: 'Maria, are you a student?', note: 'Tanaka uses her name instead of あなた (you). That is the polite, normal way.' },
      { parts: [['はい、', 'yes,'], ['にほんご', 'Japanese', '日本語'], NO, ['がくせい', 'student', '学生'], DESU], en: 'Yes, I am a student of Japanese.' },
      { parts: [WATASHI, WA, ['アメリカじん', 'American', 'アメリカ人'], ['です。', 'am'], ['よろしくおねがいします', 'nice to meet you', 'よろしくお願いします', 'yoroshiku onegaishimasu']], en: 'I am American. Nice to meet you.' },
    ]),
  ],
  {
    pattern: [{ jp: 'はじめまして', gloss: 'hello (first time)' }, { jp: '[name] です', gloss: 'I am ...' }, { jp: '[country]じんです', gloss: 'I am from ...' }, { jp: 'よろしくおねがいします', gloss: 'please be kind' }],
    points: [
      'A Japanese self-introduction ({じこしょうかい|jikoshōkai|self-introduction}) follows a script. Stick to it and you sound fine.',
      'Use the other person\'s *name + さん* instead of "you". Never put さん after your own name.',
      'Swap in your own name and country: {わたしは ○○じんです|watashi wa ○○-jin desu|I am (nationality)}. Katakana your country if you need to.',
    ],
    dialogue: [['Tanaka', 's:u1-intro-1'], ['Maria', 's:u1-intro-2'], ['Tanaka', 's:u1-intro-3'], ['Maria', 's:u1-intro-4'], ['Maria', 's:u1-intro-5'], ['Tanaka', 'w:soudesuka']],
  })

export const UNIT1: Unit = {
  id: 'u1',
  level: 'basic',
  n: 1,
  title: 'Introducing yourself',
  canDo: 'introduce yourself in Japanese',
  jp: '自己紹介',
  romaji: 'jikoshōkai',
  meaning: 'self-introduction',
  blurb: 'Greetings, people, numbers, countries, your first three particles (は, か, の) and your first five kanji. By the end you can introduce yourself properly.',
  lessons: [hello, people, numbers, world, wa, ka, no, kanjiLesson, intro],
  test: { size: 20, pass: 0.8 },
}
