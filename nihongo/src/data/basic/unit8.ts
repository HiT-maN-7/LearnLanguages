import { DE, KA, kanjiFor, lessonsFor, MARIA, NI, sentences, TANAKA, WA, WO, words, type P } from './build'
import type { Unit } from './types'

const lesson = lessonsFor('u8')

// Unit 8 parts.
const KUDASAI: P = ['ください', 'please']
const IMASU_PROG: P = ['います', '(is) …ing']
const NANI: P = ['なに', 'what', '何']

// ---------- Unit 8: requests, the て-form ----------

const verbs = lesson('u8-verbs', 'vocab', 'New verbs for requests',
  'Seven verbs you will mostly hear as requests: wait, write, speak, sit, teach, show, say. Learn them in ます form first; next lesson they transform.',
  words('u8-verbs', 'verb', [
    { id: 'machimasu', kana: 'まちます', written: '待ちます', meaning: 'wait', note: 'Wait. You will hear {ちょっと まってください|chotto matte kudasai|please wait a moment} constantly, usually from Sensei.' },
    { id: 'kakimasu', kana: 'かきます', written: '書きます', meaning: 'write', note: 'Write. Also "draw". Not かきます as in... no, actually there are four other かきます verbs. Context. Always context.' },
    { id: 'hanashimasu', kana: 'はなします', written: '話します', meaning: 'speak, talk', note: 'Speak, talk: {にほんごを はなします|nihongo o hanashimasu|I speak Japanese}. The goal of this entire app, really.' },
    { id: 'suwarimasu', kana: 'すわります', written: '座ります', meaning: 'sit down', note: 'Sit (down). On a chair, on the floor, on the train if you are fast enough.' },
    { id: 'oshiemasu', kana: 'おしえます', written: '教えます', meaning: 'teach; tell', note: 'Teach, and also "tell" (information): {なまえを おしえてください|namae o oshiete kudasai|please tell me your name}. Sensei\'s favourite verb.' },
    { id: 'misemasu', kana: 'みせます', written: '見せます', meaning: 'show', note: 'Show: "make someone see". {みせてください|misete kudasai|please show me} is the shop phrase for "can I see it?".' },
    { id: 'iimasu', kana: 'いいます', written: '言います', meaning: 'say', note: 'Say. {もう いちど いってください|mō ichido itte kudasai|please say it again} will save your life in Japan. Use it without shame.' },
  ]))

const teRu = lesson('u8-te-ru', 'grammar', 'The て-form: the easy verbs',
  'The て-form joins verbs to other things: requests, "doing now", "and then". For most verbs ending in える or いる, and for します / きます, it is easy: swap ます for て.',
  words('u8-te-ru', 'teform', [
    { id: 'tabete', kana: 'たべて', written: '食べて', meaning: 'eat (て-form)', note: 'たべ*ます* → たべ*て*. Swap ます for て. That is the whole rule for this group.' },
    { id: 'mite', kana: 'みて', written: '見て', meaning: 'see, watch (て-form)', note: 'み*ます* → み*て*. Also how Japanese says "look!": {みて！|mite!|look!}.' },
    { id: 'nete', kana: 'ねて', written: '寝て', meaning: 'sleep (て-form)', note: 'ね*ます* → ね*て*. {はやく ねてください|hayaku nete kudasai|please go to bed early}: said by every Japanese parent.' },
    { id: 'oshiete', kana: 'おしえて', written: '教えて', meaning: 'teach, tell (て-form)', note: 'おしえ*ます* → おしえ*て*. {おしえてください|oshiete kudasai|please tell me} is how you ask for directions, names, anything.' },
    { id: 'misete', kana: 'みせて', written: '見せて', meaning: 'show (て-form)', note: 'みせ*ます* → みせ*て*. {みせてください|misete kudasai|please show me}.' },
    { id: 'shite', kana: 'して', meaning: 'do (て-form)', note: 'し*ます* → し*て*. Irregular verb, regular て-form. Japan threw you a bone.' },
    { id: 'kite', kana: 'きて', written: '来て', meaning: 'come (て-form)', note: 'き*ます* → き*て*. {きてください|kite kudasai|please come}. The other irregular, also kind here.' },
  ]),
  {
    pattern: [{ jp: 'たべます', gloss: 'eat' }, { jp: '→ たべて', gloss: 'て-form' }],
    points: [
      'For these verbs, *ます → て*: {たべます|tabemasu|eat} → {たべて|tabete|eat (て-form)}, {みます|mimasu|see} → {みて|mite|see (て-form)}.',
      'The two irregular verbs are easy here too: {します|shimasu|do} → して, {きます|kimasu|come} → きて.',
      'The て-form is never a sentence on its own in polite speech. It always connects to something: ください, います, or another verb. Coming up.',
    ],
  })

const teU = lesson('u8-te-u', 'grammar', 'The て-form: the other verbs',
  'The rest of the verbs change sound before て, depending on the syllable before ます. It sounds scary. It is a pattern of four rules, and one rebel. Sensei will sing it once.',
  words('u8-te-u', 'teform', [
    { id: 'nonde', kana: 'のんで', written: '飲んで', meaning: 'drink (て-form)', note: 'の*み*ます → の*んで*. み / び / に before ます become *んで*.' },
    { id: 'yonde', kana: 'よんで', written: '読んで', meaning: 'read (て-form)', note: 'よ*み*ます → よ*んで*. Same rule as のんで. Also "call (someone)": {よんでください|yonde kudasai|please call (them)}.' },
    { id: 'katte', kana: 'かって', written: '買って', meaning: 'buy (て-form)', note: 'か*い*ます → か*って*. い / ち / り before ます become *って*.' },
    { id: 'matte', kana: 'まって', written: '待って', meaning: 'wait (て-form)', note: 'ま*ち*ます → ま*って*. Same って rule. {まって！|matte!|wait!} is what you shout at a closing train door. It will not wait.' },
    { id: 'kaette', kana: 'かえって', written: '帰って', meaning: 'go home (て-form)', note: 'かえ*り*ます → かえ*って*. Same って rule. Careful: it looks like a "swap ます" verb, but it is not.' },
    { id: 'kaite', kana: 'かいて', written: '書いて', meaning: 'write (て-form)', note: 'か*き*ます → か*いて*. き before ます becomes *いて*.' },
    { id: 'hanashite', kana: 'はなして', written: '話して', meaning: 'speak (て-form)', note: 'はな*し*ます → はな*して*. し before ます becomes *して*.' },
    { id: 'itte', kana: 'いって', written: '行って', meaning: 'go (て-form)', note: 'The rebel: い*き*ます should become いいて, but it is *いって*. The only exception in the whole system. It is also the same sound as いって ("say"). Japanese enjoys this.' },
  ]),
  {
    pattern: [{ jp: 'み・び・に → んで', gloss: 'のみます → のんで' }, { jp: 'い・ち・り → って', gloss: 'かいます → かって' }, { jp: 'き → いて', gloss: 'かきます → かいて' }, { jp: 'し → して', gloss: 'はなします → はなして' }],
    points: [
      'Look at the syllable before ます. *み / び / に → んで*: {のみます|nomimasu|drink} → のんで.',
      '*い / ち / り → って*: {まちます|machimasu|wait} → まって. *き → いて*: {かきます|kakimasu|write} → かいて. *し → して*: {はなします|hanashimasu|speak} → はなして. (ぎ → いで exists too; you will meet it later.)',
      'One rebel: {いきます|ikimasu|go} → *いって*, not いいて. And some verbs ending in える / いる (like かえります) follow these rules instead of "swap ます". The dictionary tells you which; for now, these cards do.',
    ],
  })

const kudasai = lesson('u8-kudasai', 'grammar', '〜てください: please do',
  'The て-form + ください = a polite request. The single most useful structure in this unit. Possibly in Basic.',
  sentences('u8-kudasai', [
    { parts: [['ちょっと', 'a moment'], ['まって', 'wait', '待って'], KUDASAI], en: 'Please wait a moment.' },
    { parts: [['ここ', 'here'], NI, ['なまえ', 'name', '名前'], WO, ['かいて', 'write', '書いて'], KUDASAI], en: 'Please write your name here.', note: 'ここ = here (こ / そ / あ / ど again). Place に + thing を + て-form ください.' },
    { parts: [['もういちど', 'once more', 'もう一度', 'mou ichido'], ['いって', 'say', '言って'], KUDASAI], en: 'Please say it once more.', note: 'Your new best friend. Use it freely. Japanese people will happily repeat themselves.' },
    { parts: [['ゆっくり', 'slowly'], ['はなして', 'speak', '話して'], KUDASAI], en: 'Please speak slowly.', note: 'Pair it with the one above and you can survive any conversation. Slowly.' },
    { parts: [['すわって', 'sit', '座って'], KUDASAI], en: 'Please sit down.' },
  ]),
  {
    pattern: [{ jp: '〜て', gloss: 'て-form' }, { jp: 'ください', gloss: 'please' }],
    points: [
      '*て-form + ください* = "please do it": {まってください|matte kudasai|please wait}, {みせてください|misete kudasai|please show me}.',
      'Polite enough for strangers, shops and teachers. Add {すみません|sumimasen|excuse me} in front to be extra polite.',
      'Compare with Unit 3: thing を ください = "please give me (the thing)"; て-form ください = "please do (the action)".',
    ],
  })

const teimasu = lesson('u8-teimasu', 'grammar', '〜ています: doing it right now',
  'The て-form + います = something happening right now, "-ing". Also used for ongoing states. Today: the "right now" part.',
  sentences('u8-teimasu', [
    { parts: [['いま', 'now', '今'], NANI, WO, ['して', 'do'], IMASU_PROG, KA], en: 'What are you doing now?' },
    { parts: [['テレビ', 'TV'], WO, ['みて', 'watch', '見て'], IMASU_PROG], en: 'I\'m watching TV.' },
    { parts: [MARIA, WA, ['としょかん', 'library', '図書館'], DE, ['べんきょうして', 'study', '勉強して', 'benkyou shite'], IMASU_PROG], en: 'Maria is studying at the library.' },
    { parts: [['ねこ', 'cat', '猫'], WA, ['ねて', 'sleep', '寝て'], IMASU_PROG], en: 'The cat is sleeping.', note: 'The cat is always sleeping. Statistically this sentence is true right now.' },
    { parts: [TANAKA, WA, ['コーヒー', 'coffee'], WO, ['のんで', 'drink', '飲んで'], IMASU_PROG], en: 'Tanaka-san is drinking coffee.' },
  ]),
  {
    pattern: [{ jp: '〜て', gloss: 'て-form' }, { jp: 'います', gloss: 'is …ing' }],
    points: [
      '*て-form + います* = happening now: {たべています|tabete imasu|I\'m eating}, {よんでいます|yonde imasu|I\'m reading}.',
      'It conjugates like any ます verb: {みていません|mite imasen|I\'m not watching}, {みていました|mite imashita|I was watching}.',
      'In fast speech the い often disappears: たべてます. You will hear it constantly; write it with the い.',
    ],
  })

const tekara = lesson('u8-then', 'grammar', '〜て、〜: and then',
  'The て-form also chains actions in order: get up, then drink coffee, then go. The last verb sets the tense for the whole chain.',
  sentences('u8-then', [
    { parts: [['あさ', 'morning', '朝'], ['おきて、', 'get up, and', '起きて、', 'okite'], ['コーヒー', 'coffee'], WO, ['のみます', 'drink', '飲みます']], en: 'In the morning I get up and drink coffee.' },
    { parts: [['うち', 'home'], NI, ['かえって、', 'go home, and', '帰って、', 'kaette'], ['ねます', 'sleep', '寝ます']], en: 'I go home and sleep.' },
    { parts: [['ごはん', 'meal', 'ご飯'], WO, ['たべて、', 'eat, and', '食べて、', 'tabete'], ['テレビ', 'TV'], WO, ['みました', 'watched', '見ました']], en: 'I ate and then watched TV.', note: 'たべて has no tense of its own: みました at the end makes the whole chain past.' },
    { parts: [['デパート', 'department store'], NI, ['いって、', 'go, and', '行って、', 'itte'], ['くつ', 'shoes', '靴'], WO, ['かいました', 'bought', '買いました']], en: 'I went to the department store and bought shoes.' },
  ]),
  {
    pattern: [{ jp: 'A〜て、', gloss: 'do A, and' }, { jp: 'B〜ます', gloss: 'then do B' }],
    points: [
      '*Verb て、verb* = first this, then that: {おきて、たべます|okite, tabemasu|I get up and eat}.',
      'Only the last verb carries the tense: {たべて、ねました|tabete, nemashita|I ate and went to bed} is all in the past.',
      'Chain as many as you like: {おきて、たべて、いきます|okite, tabete, ikimasu|I get up, eat and go}. Japanese sentences can go on for a while.',
    ],
  })

const kanji = kanjiFor('u8-kanji')
const kanjiLesson = lesson('u8-kanji', 'kanji', 'Kanji: say, speak, write, wait, read',
  'The kanji behind this unit\'s request verbs. Two of them share a "words" part on the left: {言|gen|say} appears inside {話|hanashi|talk} and {読|yomi|read}.',
  [
    kanji('言', 'say', [{ kana: 'い', where: 'in {言います|iimasu|say}' }],
      [{ written: '言います', kana: 'いいます', meaning: 'say' }],
      'A mouth ({口|kuchi|mouth}) at the bottom with lines of speech floating up out of it. Talking.'),
    kanji('話', 'speak, talk', [{ kana: 'はな', where: 'in {話します|hanashimasu|speak}' }],
      [{ written: '話します', kana: 'はなします', meaning: 'speak, talk' }],
      'Words ({言|gen|say}) on the left, a tongue ({舌|shita|tongue}) on the right. Words + tongue = talking.'),
    kanji('書', 'write', [{ kana: 'か', where: 'in {書きます|kakimasu|write}' }],
      [{ written: '書きます', kana: 'かきます', meaning: 'write' }],
      'A hand holding a brush, above a sun ({日|hi|sun, day}): writing all day long. The calligrapher\'s life.'),
    kanji('待', 'wait', [{ kana: 'ま', where: 'in {待ちます|machimasu|wait}' }],
      [{ written: '待ちます', kana: 'まちます', meaning: 'wait' }],
      'A person on the road on the left, a temple on the right: waiting at the temple. People have been waiting in Japanese queues for centuries.'),
    kanji('読', 'read', [{ kana: 'よ', where: 'in {読みます|yomimasu|read}' }],
      [{ written: '読みます', kana: 'よみます', meaning: 'read' }],
      'Words ({言|gen|say}) on the left, "sell" on the right: a merchant reading out the goods. Reading aloud, the old way.'),
  ])

const classroom = lesson('u8-class', 'grammar', 'Put it together: in class',
  'A Japanese class, start to finish: the teacher gives instructions, you ask them to slow down, and someone is caught doing something else. Every class, everywhere.',
  sentences('u8-class', [
    { parts: [['みなさん、', 'everyone,', '皆さん、', 'minasan'], ['すわって', 'sit', '座って'], KUDASAI], en: 'Everyone, please sit down.' },
    { parts: [['ほん', 'book', '本'], WO, ['よんで', 'read', '読んで'], KUDASAI], en: 'Please read the book.' },
    { parts: [['すみません、', 'excuse me,'], ['ゆっくり', 'slowly'], ['はなして', 'speak', '話して'], KUDASAI], en: 'Excuse me, please speak slowly.' },
    { parts: [TANAKA, WA, NANI, WO, ['して', 'do'], IMASU_PROG, KA], en: 'Tanaka-san, what are you doing?', note: 'The teacher asks with name + は instead of "you", as always. Tanaka is not reading the book.' },
    { parts: [['ゲーム', 'game'], WO, ['して', 'play'], IMASU_PROG], en: 'I\'m playing a game.', note: 'Honest, at least. Sensei respects the honesty. Not the game.' },
  ]),
  {
    pattern: [{ jp: '〜てください', gloss: 'please do' }, { jp: '〜ています', gloss: 'doing now' }],
    points: [
      'Teachers give instructions with 〜てください: {よんでください|yonde kudasai|please read}, {かいてください|kaite kudasai|please write}.',
      'Students survive with {ゆっくり はなしてください|yukkuri hanashite kudasai|please speak slowly} and {もう いちど いってください|mō ichido itte kudasai|please say it again}.',
      'Catch someone in the act with 〜ていますか: {なにを していますか|nani o shite imasu ka|what are you doing?}.',
    ],
    dialogue: [['Teacher', 's:u8-class-1'], ['Teacher', 's:u8-class-2'], ['Maria', 's:u8-class-3'], ['Teacher', 's:u8-class-4'], ['Tanaka', 's:u8-class-5']],
  })

export const UNIT8: Unit = {
  id: 'u8',
  level: 'basic',
  n: 8,
  title: 'Requests: the て-form',
  canDo: 'ask people to do things, say what is happening now, and chain actions together',
  jp: 'て形',
  romaji: 'te-kei',
  meaning: 'the te-form',
  blurb: 'The て-form, the hinge of Japanese grammar: making it (the easy verbs, then the four sound rules and the いく rebel), 〜てください (please do), 〜ています (doing now), 〜て、〜 (and then), and five kanji: 言 話 書 待 読.',
  lessons: [verbs, teRu, teU, kudasai, teimasu, tekara, kanjiLesson, classroom],
  test: { size: 20, pass: 0.8 },
}
