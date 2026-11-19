import { DE, HE, KA, kanjiFor, lessonsFor, NI, or, sentences, swap, TANAKA, WA, WATASHI, WO, words, type P } from './build'
import type { Unit } from './types'

const lesson = lessonsFor('u2')

// Unit 2 vocabulary as sentence parts.
const PAN: P = ['パン', 'bread']
const KOOHII: P = ['コーヒー', 'coffee']
const GOHAN: P = ['ごはん', 'meal / rice', 'ご飯']
const NIKU: P = ['にく', 'meat', '肉']
const TEREBI: P = ['テレビ', 'TV']
const HON: P = ['ほん', 'book', '本']
const ONGAKU: P = ['おんがく', 'music', '音楽']
const NIHONGO: P = ['にほんご', 'Japanese', '日本語']
const GAKKOU: P = ['がっこう', 'school', '学校']
const UCHI: P = ['うち', 'home']
const KAISHA: P = ['かいしゃ', 'office', '会社']
const EKI: P = ['えき', 'station', '駅']
const SUUPAA: P = ['スーパー', 'supermarket']
const RESUTORAN: P = ['レストラン', 'restaurant']
const TOSHOKAN: P = ['としょかん', 'library', '図書館']
const ASHITA: P = ['あした', 'tomorrow', '明日']
const MAINICHI: P = ['まいにち', 'every day', '毎日']

// ---------- Unit 2: daily life, your first verbs ----------

const food = lesson('u2-food', 'vocab', 'Food & drink',
  'Before verbs, things to verb. Eight foods and drinks. Sensei recommends not studying this one hungry.',
  words('u2-food', 'food', [
    { id: 'gohan', kana: 'ごはん', written: 'ご飯', meaning: 'rice; a meal', note: 'Cooked rice, and also "a meal" in general. In Japan, a meal without rice is arguably a snack. Sensei agrees.' },
    { id: 'pan', kana: 'パン', meaning: 'bread', note: 'From Portuguese "pão". The same sailors who gave Japan the word for England also gave it bread. Busy people.' },
    { id: 'mizu', kana: 'みず', written: '水', meaning: 'water', note: 'Cold water. Hot water is a different word entirely ({おゆ|oyu|hot water}). Japanese has opinions about temperature.' },
    { id: 'ocha', kana: 'おちゃ', written: 'お茶', meaning: 'tea (green)', note: 'Default tea = green tea. The お is the politeness prefix again. Nobody will bring you milk and sugar.' },
    { id: 'koohii', kana: 'コーヒー', meaning: 'coffee', note: 'You met it in katakana as a word with long vowels. Now you can actually order it. Progress.' },
    { id: 'sakana', kana: 'さかな', written: '魚', meaning: 'fish', note: 'Eaten raw, grilled, dried, and in shapes you cannot identify. Welcome to Japan.' },
    { id: 'niku', kana: 'にく', written: '肉', meaning: 'meat', note: 'Meat in general. Beef is {ぎゅうにく|gyūniku|beef}: "cow meat". Pork is {ぶたにく|butaniku|pork}: "pig meat". Honest naming.' },
    { id: 'yasai', kana: 'やさい', written: '野菜', meaning: 'vegetables', note: 'Eat them. Sensei is not your mother, but still.' },
  ]))

const verbs1 = lesson('u2-verbs1', 'vocab', 'Verbs: eat, drink, watch, read',
  'Your first verbs, all in the polite ます form. Plus three things to watch, read and listen to, so the verbs have something to do.',
  [
    ...words('u2-verbs1', 'verb', [
      { id: 'tabemasu', kana: 'たべます', written: '食べます', meaning: 'eat', note: 'Every verb in this unit ends in ます: the polite form. One form covers "eat", "eats" and "will eat", for I, you and they. Japanese verbs refuse to care who is eating.' },
      { id: 'nomimasu', kana: 'のみます', written: '飲みます', meaning: 'drink', note: 'Drink. Also used for taking medicine: you "drink" pills in Japanese. Do not overthink it.' },
      { id: 'mimasu', kana: 'みます', written: '見ます', meaning: 'see; watch', note: 'See, look, watch: one verb for all of it. TV, films, your mistakes.' },
      { id: 'yomimasu', kana: 'よみます', written: '読みます', meaning: 'read', note: 'Read. You can do this now. Two scripts down, a few thousand kanji to go.' },
      { id: 'kikimasu', kana: 'ききます', written: '聞きます', meaning: 'listen; hear', note: 'Listen, hear, and also "ask". Japanese assumes you listen to the answer. Optimistic.' },
      { id: 'kaimasu', kana: 'かいます', written: '買います', meaning: 'buy', note: 'Buy. Not to be confused with {かえります|kaerimasu|go home}, coming up later. One extra syllable and you go home instead of shopping.' },
    ]),
    ...words('u2-verbs1', 'thing', [
      { id: 'terebi', kana: 'テレビ', meaning: 'TV', note: 'Television, chopped down to three katakana. Japan shortens every loanword it can get its hands on.' },
      { id: 'hon', kana: 'ほん', written: '本', tts: 'ほん', meaning: 'book', note: 'You know its kanji already, from {日本|nihon|Japan}: {本|hon|book; origin}. Same character, origin and book.' },
      { id: 'ongaku', kana: 'おんがく', written: '音楽', meaning: 'music', note: 'Literally "sound enjoyment". Accurate, unless it is Sensei singing.' },
    ]),
  ])

const wo = lesson('u2-wo', 'grammar', 'を: what you do it to',
  'A new particle that points at the thing being eaten, drunk, watched or read. And the verb goes last. Always.',
  sentences('u2-wo', [
    { parts: [PAN, WO, ['たべます', 'eat', '食べます']], en: 'I eat bread.', note: 'No "I": when you are the one talking, Japanese assumes it is you.' },
    { parts: [KOOHII, WO, ['のみます', 'drink', '飲みます']], en: 'I drink coffee.' },
    { parts: [TEREBI, WO, ['みます', 'watch', '見ます']], en: 'I watch TV.' },
    { parts: [HON, WO, ['よみます', 'read', '読みます']], en: 'I read a book.', note: '"A book", "the book", "books": Japanese does not mark any of that. Context does the work.' },
    { parts: [WATASHI, WA, ONGAKU, WO, ['ききます', 'listen', '聞きます']], en: 'I listen to music.', note: 'With わたしは it sounds like "me, I listen to music", as if someone else doesn\'t.' },
  ]),
  {
    pattern: [{ jp: 'X', gloss: 'thing' }, { jp: 'を', gloss: 'o', particle: true }, { jp: '〜ます', gloss: 'verb' }],
    points: [
      '*を marks the object*: the thing being eaten, drunk, watched or read. It is pronounced *o*, exactly like お. The spelling is a museum piece.',
      '*The verb goes last.* "Bread eat." Your English brain will object. Ignore it.',
      'Nobody says "I" unless it matters: {パンを たべます|pan o tabemasu|(I) eat bread} is a complete sentence.',
    ],
  })

const places = lesson('u2-places', 'vocab', 'Places',
  'Places to go and things to do there. Next lessons: how to actually get to them.',
  words('u2-places', 'place', [
    { id: 'gakkou', kana: 'がっこう', written: '学校', meaning: 'school', note: 'Small っ and a long こう: you drilled this exact word in hiragana. Sensei recycles. It is called efficiency.' },
    { id: 'uchi', kana: 'うち', meaning: 'home; house', note: 'Home, the place you belong. There is also {いえ|ie|house}, the building. うち is warmer. Also means "us, our family".' },
    { id: 'kaisha', kana: 'かいしゃ', written: '会社', meaning: 'company; office', note: 'かいしゃいん from Unit 1 is "company + member". Now you know the company part.' },
    { id: 'eki', kana: 'えき', written: '駅', meaning: 'station', note: 'Train station. Tokyo has hundreds. You will get lost in at least one of them. Everyone does.' },
    { id: 'suupaa', kana: 'スーパー', meaning: 'supermarket', note: 'Short for "supermarket". Again, Japan shortened it. Again, you drilled the long vowel in katakana.' },
    { id: 'resutoran', kana: 'レストラン', meaning: 'restaurant', note: 'Restaurant, in katakana. Every sound gets its own vowel: re-su-to-ra-n. Japanese does not do consonant clusters.' },
    { id: 'toshokan', kana: 'としょかん', written: '図書館', meaning: 'library', note: 'Literally "picture-book-building". The quietest room in Japan, which is saying something.' },
  ]))

const verbs2 = lesson('u2-verbs2', 'vocab', 'Going, coming & doing',
  'Movement verbs, the do-anything verb します, and three words to say when and what.',
  [
    ...words('u2-verbs2', 'verb', [
      { id: 'ikimasu', kana: 'いきます', written: '行きます', meaning: 'go', note: 'Go. From where you are to somewhere else. The somewhere else gets に or へ, next lesson.' },
      { id: 'kimasu', kana: 'きます', written: '来ます', meaning: 'come', note: 'Come. Careful: きます (come) and ききます (listen) differ by one き. Mumble and you will be listening to the station.' },
      { id: 'kaerimasu', kana: 'かえります', written: '帰ります', meaning: 'go home; return', note: 'Go back to where you belong: home, your country, your desk. Not かいます (buy). Unless shopping is your home.' },
      { id: 'shimasu', kana: 'します', meaning: 'do', note: 'The most useful verb in Japanese. Stick a noun in front and it becomes a verb: {べんきょうします|benkyō shimasu|study}, {テニスを します|tenisu o shimasu|play tennis}.' },
      { id: 'benkyoushimasu', kana: 'べんきょうします', written: '勉強します', romaji: 'benkyou shimasu', alt: ['benkyoushimasu', 'benkyo shimasu'], meaning: 'study', note: 'べんきょう (study) + します (do). "Do study". What you are doing right now, Sensei hopes.' },
    ]),
    ...words('u2-verbs2', 'time', [
      { id: 'ashita', kana: 'あした', written: '明日', meaning: 'tomorrow', note: 'Tomorrow. No particle needed: {あした いきます|ashita ikimasu|I will go tomorrow}. Also where Sensei keeps your motivation.' },
      { id: 'mainichi', kana: 'まいにち', written: '毎日', meaning: 'every day', note: 'まい (every) + にち (day). Every day, like your reviews. Hint.' },
      { id: 'nani', kana: 'なに', written: '何', meaning: 'what', note: 'What. {なにを しますか|nani o shimasu ka|what will you do?}. Before です it shrinks to なん: {なんですか|nan desu ka|what is it?}.' },
    ]),
  ])

const ni = lesson('u2-ni', 'grammar', 'に and へ: going places',
  'Two particles for "to". Both work for going somewhere. Japanese gave you a choice. Enjoy it, it will not happen often.',
  sentences('u2-ni', [
    { parts: [GAKKOU, or(NI, 'へ'), ['いきます', 'go', '行きます']], en: 'I go to school.' },
    { parts: [EKI, or(HE, 'に'), ['いきます', 'go', '行きます']], en: 'I go to the station.', note: 'へ here is pronounced *e*. Another particle that lies about its spelling.' },
    { parts: [UCHI, or(NI, 'へ'), ['かえります', 'go home', '帰ります']], en: 'I go home.' },
    { parts: [ASHITA, KAISHA, or(NI, 'へ'), ['いきます', 'go', '行きます']], en: 'Tomorrow I will go to the office.', note: 'ます is also the future: "go" and "will go" are the same word. あした tells you which.', orders: [[1, 2, 0, 3]] },
    { parts: [TANAKA, WA, MAINICHI, GAKKOU, or(NI, 'へ'), ['きます', 'come', '来ます']], en: 'Tanaka-san comes to school every day.', orders: [[2, 0, 1, 3, 4, 5]] },
  ]),
  {
    pattern: [{ jp: 'place', gloss: 'where to' }, { jp: 'に / へ', gloss: 'ni / e', particle: true }, { jp: 'いきます', gloss: 'go / come / return' }],
    points: [
      '*Place + に or へ + いきます / きます / かえります* = go / come / go home *to* that place.',
      '*へ is pronounced e* as a particle. に is more common in speech; both are correct with movement verbs, and the quizzes accept either.',
      'Time words like {あした|ashita|tomorrow} and {まいにち|mainichi|every day} need no particle. Put them near the start.',
    ],
  })

const de = lesson('u2-de', 'grammar', 'で: where it happens',
  'に is where you go. で is where you do things. Mix them up and you will be "eating to the restaurant".',
  sentences('u2-de', [
    { parts: [UCHI, DE, GOHAN, WO, ['たべます', 'eat', '食べます']], en: 'I have a meal at home.', note: 'ごはんを たべます is literally "eat a meal": the normal way to say you are eating. Japanese likes its eating to have an object.', orders: [swap(5, [0, 1], [2, 3])] },
    { parts: [TOSHOKAN, DE, ['べんきょうします', 'study', '勉強します', 'benkyou shimasu']], en: 'I study at the library.' },
    { parts: [RESUTORAN, DE, KOOHII, WO, ['のみます', 'drink', '飲みます']], en: 'I drink coffee at a restaurant.', orders: [swap(5, [0, 1], [2, 3])] },
    { parts: [SUUPAA, DE, PAN, WO, ['かいます', 'buy', '買います']], en: 'I buy bread at the supermarket.', orders: [swap(5, [0, 1], [2, 3])] },
    { parts: [GAKKOU, DE, NIHONGO, WO, ['べんきょうします', 'study', '勉強します', 'benkyou shimasu']], en: 'I study Japanese at school.', orders: [swap(5, [0, 1], [2, 3])] },
  ]),
  {
    pattern: [{ jp: 'place', gloss: 'where' }, { jp: 'で', gloss: 'de', particle: true }, { jp: 'thing を', gloss: 'what' }, { jp: '〜ます', gloss: 'verb' }],
    points: [
      '*で marks where an action happens*: eat *at* home, study *at* the library.',
      '*に is where you go, で is where you do.* {がっこうに いきます|gakkō ni ikimasu|I go to school} vs {がっこうで べんきょうします|gakkō de benkyō shimasu|I study at school}.',
      'Usual order: place で, then thing を, then the verb. Swapping the first two is fine too; the verb still goes last.',
    ],
  })

const neg = lesson('u2-neg', 'grammar', 'ません & ますか: not, and questions',
  'Saying no to things, and asking people what they do. The two skills that make up most of adult life.',
  sentences('u2-neg', [
    { parts: [KOOHII, WO, ['のみます', 'drink', '飲みます'], KA], en: 'Do you drink coffee?' },
    { parts: [['はい、', 'yes,'], ['のみます', 'drink', '飲みます']], en: 'Yes, I do.', note: 'Answer with the verb itself. No "yes I do", just "yes, drink". Efficient.' },
    { parts: [['いいえ、', 'no,'], ['のみません', "don't drink", '飲みません']], en: 'No, I don\'t.' },
    { parts: [NIKU, or(WO, 'は'), ['たべません', "don't eat", '食べません']], en: 'I don\'t eat meat.', note: 'With "not", を often becomes は: にくは たべません sounds like "meat, I don\'t eat". Both are correct here.' },
    { parts: [ASHITA, GAKKOU, or(NI, 'へ'), ['いきます', 'go', '行きます'], KA], en: 'Are you going to school tomorrow?', orders: [[1, 2, 0, 3, 4]] },
  ]),
  {
    pattern: [{ jp: '〜ます', gloss: 'do' }, { jp: '〜ません', gloss: "don't" }, { jp: '〜ますか', gloss: 'do you?' }],
    points: [
      '*ます → ません* makes any verb negative: {たべます|tabemasu|eat} → {たべません|tabemasen|don\'t eat}.',
      '*Add か* to ask, same as Unit 1: {のみますか|nomimasu ka|do you drink?}.',
      'Answer with the verb: {はい、のみます|hai, nomimasu|yes, I drink (it)} or {いいえ、のみません|iie, nomimasen|no, I don\'t}.',
    ],
  })

const kanji = kanjiFor('u2-kanji')
const kanjiLesson = lesson('u2-kanji', 'kanji', 'Kanji: eat, drink, see, go, come',
  'Five verbs you already know, now with their kanji. In writing, the kanji carries the meaning and the kana after it carries the grammar.',
  [
    kanji('食', 'eat; food', [{ kana: 'た', where: 'in {食べます|tabemasu|eat}' }],
      [{ written: '食べます', kana: 'たべます', meaning: 'eat' }],
      'A roof over a bowl of rice on a stand. Someone is about to eat it. Probably not you, you are studying.'),
    kanji('飲', 'drink', [{ kana: 'の', where: 'in {飲みます|nomimasu|drink}' }],
      [{ written: '飲みます', kana: 'のみます', meaning: 'drink' }],
      'On the left, {食|shoku|eat} squeezed thin. On the right, a person with their mouth wide open ({欠|ken|yawn}). Food side + open mouth = drink.'),
    kanji('見', 'see; look', [{ kana: 'み', where: 'in {見ます|mimasu|see}' }],
      [{ written: '見ます', kana: 'みます', meaning: 'see; watch' }],
      'A giant eye ({目|me|eye}) on legs, walking around looking at things. Including your homework. Or the lack of it.'),
    kanji('行', 'go', [{ kana: 'い', where: 'in {行きます|ikimasu|go}' }],
      [{ written: '行きます', kana: 'いきます', meaning: 'go' }],
      'A crossroads seen from above. Pick a road and go.'),
    kanji('来', 'come', [{ kana: 'き', where: 'in {来ます|kimasu|come}' }],
      [{ written: '来ます', kana: 'きます', meaning: 'come' }],
      'A tree ({木|ki|tree}) with an extra pair of arms waving at you: come here! Note the reading: {来ます|kimasu|come} starts with *ki*.'),
  ])

const day = lesson('u2-day', 'grammar', 'Put it together: plans for tomorrow',
  'A real conversation about tomorrow, using only this unit. Then the unit test. Sensei has sharpened the red pen.',
  [
    ...words('u2-day', 'phrase', [
      { id: 'iidesune', kana: 'いいですね', romaji: 'ii desu ne', alt: ['iidesune'], meaning: 'that sounds nice', note: 'いい (good) + です + ね ("isn\'t it?"). The friendly reply to almost any plan. The ね invites agreement, so use it when you mean it.' },
    ]),
    ...sentences('u2-day', [
      { parts: [['マリアさん、', 'Maria,', undefined, 'Maria-san'], ASHITA, ['なに', 'what', '何'], WO, ['します', 'do'], KA], en: 'Maria, what are you doing tomorrow?', orders: [[0, 2, 3, 1, 4, 5]] },
      { parts: [TOSHOKAN, DE, NIHONGO, WO, ['べんきょうします', 'study', '勉強します', 'benkyou shimasu']], en: 'I\'m studying Japanese at the library.', orders: [swap(5, [0, 1], [2, 3])] },
      { parts: [TANAKA, WA], en: 'And you, Tanaka-san?', question: true, note: 'Name + は with a rising voice = "and what about you?". The laziest, most useful question in Japanese.' },
      { parts: [WATASHI, WA, UCHI, DE, TEREBI, WO, ['みます', 'watch', '見ます']], en: 'I\'m watching TV at home.', orders: [swap(7, [2, 3], [4, 5])] },
    ]),
  ],
  {
    pattern: [{ jp: 'あした', gloss: 'when' }, { jp: 'place で', gloss: 'where' }, { jp: 'thing を', gloss: 'what' }, { jp: '〜ます', gloss: 'do' }],
    points: [
      'A full sentence about your day: *when*, *where* (で), *what* (を), then the verb.',
      'Ask "what will you do?" with {なにを しますか|nani o shimasu ka|what will you do?}, and bounce it back with name + は: {たなかさんは？|Tanaka-san wa?|and you, Tanaka-san?}.',
      'Agree with a plan: {いいですね|ii desu ne|sounds nice}.',
    ],
    dialogue: [['Tanaka', 's:u2-day-1'], ['Maria', 's:u2-day-2'], ['Maria', 's:u2-day-3'], ['Tanaka', 's:u2-day-4'], ['Maria', 'w:iidesune']],
  })

export const UNIT2: Unit = {
  id: 'u2',
  level: 'basic',
  n: 2,
  title: 'Daily life: your first verbs',
  canDo: 'say what you eat, drink, watch and where you go',
  jp: '毎日',
  romaji: 'mainichi',
  meaning: 'every day',
  blurb: 'Food, places and your first verbs in the polite ます form. Four new particles (を, に, へ, で), saying "don\'t", asking "do you?", and five verb kanji.',
  lessons: [food, verbs1, wo, places, verbs2, ni, de, neg, kanjiLesson, day],
  test: { size: 20, pass: 0.8 },
}

