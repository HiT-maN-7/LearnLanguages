import { DESU, KA, kanjiFor, lessonsFor, sentences, TANAKA, WA, WATASHI, words, type P } from './build'
import type { Unit } from './types'

const lesson = lessonsFor('u5')

// Unit 5 parts.
const KONO: P = ['この', 'this …']
const HON: P = ['ほん', 'book', '本']
const NIHONGO: P = ['にほんご', 'Japanese', '日本語']
const KYOU: P = ['きょう', 'today', '今日']
const KINOU: P = ['きのう', 'yesterday', '昨日']
const TOTEMO: P = ['とても', 'very']
const NA: P = ['な', '(links to a noun)']

// ---------- Unit 5: adjectives ----------

const iAdj = lesson('u5-iadj', 'vocab', 'い-adjectives',
  'Describing words that end in い. They behave like little verbs: they change their own ending for "not" and for the past. Next lessons. First, meet them.',
  words('u5-iadj', 'adjective', [
    { id: 'ookii', kana: 'おおきい', written: '大きい', meaning: 'big', note: 'Big. Long お: おお. Say "okii" and it sounds like you are not sure how big.' },
    { id: 'chiisai', kana: 'ちいさい', written: '小さい', meaning: 'small', note: 'Small. Like your vocabulary, for now.' },
    { id: 'atarashii', kana: 'あたらしい', written: '新しい', meaning: 'new', note: 'New: things, not people. A new phone, a new book. A "new person" is a different word. Japanese is precise about who is new.' },
    { id: 'furui', kana: 'ふるい', written: '古い', meaning: 'old (things)', note: 'Old, for *things*: an old house, an old phone. Never for people. Call a person ふるい and you are calling them obsolete. To their face.' },
    { id: 'oishii', kana: 'おいしい', written: '美味しい', meaning: 'tasty, delicious', note: 'Delicious. The word you will say most in Japan, usually with your mouth full. {おいしい！|oishii!|delicious!} on its own is a full sentence.' },
    { id: 'omoshiroi', kana: 'おもしろい', written: '面白い', meaning: 'interesting; funny', note: 'Interesting AND funny: one word for both. Sensei is おもしろい. Pick whichever meaning flatters me.' },
    { id: 'tanoshii', kana: 'たのしい', written: '楽しい', meaning: 'fun, enjoyable', note: 'Fun, for experiences: the trip was たのしい. A funny *person* is おもしろい instead.' },
    { id: 'muzukashii', kana: 'むずかしい', written: '難しい', meaning: 'difficult', note: 'Difficult. As in kanji. As in this unit. As in everything Sensei assigns.' },
    { id: 'atsui', kana: 'あつい', written: '暑い', meaning: 'hot (weather)', note: 'Hot weather. Japanese summers are あつい in a way that rewrites your personality. Hot *things* (tea) use a different kanji, same sound.' },
    { id: 'samui', kana: 'さむい', written: '寒い', meaning: 'cold (weather)', note: 'Cold weather. Japanese houses have thin walls and no central heating, so さむい happens indoors too. Buy socks.' },
  ]))

const naAdj = lesson('u5-naadj', 'vocab', 'な-adjectives',
  'The other family. They look like nouns, take な before a noun, and let です do all the changing. Lazy adjectives. Sensei approves.',
  words('u5-naadj', 'adjective', [
    { id: 'shizuka', kana: 'しずか', written: '静か', meaning: 'quiet', note: 'Quiet. Before a noun it needs な: {しずかな としょかん|shizuka na toshokan|a quiet library}. Japanese libraries are terrifyingly しずか.' },
    { id: 'nigiyaka', kana: 'にぎやか', meaning: 'lively, busy (place)', note: 'Lively, bustling: a busy street, a noisy festival. The opposite of しずか. Usually written in kana; the kanji is a monster.' },
    { id: 'kirei', kana: 'きれい', meaning: 'pretty; clean', note: 'Pretty AND clean. Trap: it ends in い but it is a *な*-adjective. {きれいな へや|kirei na heya|a clean room}. It is the most famous liar in this unit.' },
    { id: 'genki', kana: 'げんき', written: '元気', meaning: 'healthy, energetic', note: 'Well, lively, energetic. {おげんきですか|ogenki desu ka|how are you?} literally asks "are you energetic?". The answer is always はい, whatever the truth.' },
    { id: 'yuumei', kana: 'ゆうめい', written: '有名', meaning: 'famous', note: 'Famous. {ゆうめいな レストラン|yūmei na resutoran|a famous restaurant}. Usually comes with a queue.' },
    { id: 'shinsetsu', kana: 'しんせつ', written: '親切', meaning: 'kind, helpful', note: 'Kind, helpful: the stranger who walks you to the station. Japan has many. Say ありがとうございます. Twice.' },
    { id: 'benri', kana: 'べんり', written: '便利', meaning: 'convenient', note: 'Convenient. Japanese convenience stores ({コンビニ|konbini|convenience store}) are so べんり they pay bills, print documents and sell underwear.' },
    { id: 'hima', kana: 'ひま', written: '暇', meaning: 'free (not busy)', note: 'Free, with nothing to do. {ひまですか|hima desu ka|are you free?} is how invitations start. Answer carefully.' },
  ]))

const desu = lesson('u5-desu', 'grammar', 'Adjective + です, adjective + noun',
  'Two jobs for an adjective: describing with です ("is big"), and sitting in front of a noun ("a big bag"). な-adjectives need な for the second job.',
  sentences('u5-desu', [
    { parts: [KONO, HON, WA, ['おもしろい', 'interesting', '面白い'], DESU], en: 'This book is interesting.' },
    { parts: [NIHONGO, WA, ['むずかしい', 'difficult', '難しい'], DESU], en: 'Japanese is difficult.', note: 'Sensei agrees. Sensei is also not sorry.' },
    { parts: [['としょかん', 'library', '図書館'], WA, ['しずか', 'quiet', '静か'], DESU], en: 'The library is quiet.', note: 'な-adjective + です: no な here. な only appears right before a noun.' },
    { parts: [['おおきい', 'big', '大きい'], ['かばん', 'bag', '鞄'], DESU], en: 'It\'s a big bag.' },
    { parts: [['しずか', 'quiet', '静か'], NA, ['レストラン', 'restaurant'], DESU], en: 'It\'s a quiet restaurant.', note: 'しずか + *な* + noun. Forget the な and you sound like a robot listing words.' },
  ]),
  {
    pattern: [{ jp: 'おおきい かばん', gloss: 'い-adj + noun' }, { jp: 'しずかな レストラン', gloss: 'な-adj + な + noun' }, { jp: '〜です', gloss: 'is …' }],
    points: [
      'To describe: *adjective + です*. {おおきいです|ōkii desu|it\'s big}, {しずかです|shizuka desu|it\'s quiet}.',
      'Before a noun, い-adjectives go straight in: {おおきい かばん|ōkii kaban|a big bag}.',
      'な-adjectives add *な* before a noun: {しずかな レストラン|shizuka na resutoran|a quiet restaurant}. Watch out for きれい: it ends in い but takes な.',
    ],
  })

const neg = lesson('u5-neg', 'grammar', 'Not: くない and じゃありません',
  'Saying something is NOT big, NOT fun, NOT quiet. The two families split up here. い-adjectives change themselves; な-adjectives lean on です.',
  sentences('u5-neg', [
    { parts: [KONO, HON, WA, ['おもしろくない', 'not interesting', '面白くない'], DESU], en: 'This book isn\'t interesting.', note: 'おもしろ*い* → おもしろ*くない*. Drop the い, add くない.' },
    { parts: [KYOU, WA, ['さむくない', 'not cold', '寒くない'], DESU], en: 'It isn\'t cold today.' },
    { parts: [KONO, ['レストラン', 'restaurant'], WA, ['しずか', 'quiet', '静か'], ['じゃありません', 'is not', undefined, 'ja arimasen']], en: 'This restaurant isn\'t quiet.', note: 'な-adjectives do not change: the です part does, exactly like a noun. しずかです → しずかじゃありません.' },
    { parts: [WATASHI, WA, ['ひま', 'free', '暇'], ['じゃありません', 'am not', undefined, 'ja arimasen']], en: 'I\'m not free.', note: 'The polite way out of an invitation. Add {すみません|sumimasen|sorry} in front for full effect.' },
    { parts: [KONO, ['コーヒー', 'coffee'], WA, ['よくない', 'not good', '良くない'], DESU], en: 'This coffee isn\'t good.', note: 'The one rebel: いい (good) becomes *よくない*, never いくない. It borrows an older form, よい.' },
  ]),
  {
    pattern: [{ jp: '〜い → 〜くないです', gloss: 'い-adj: not' }, { jp: '〜 じゃありません', gloss: 'な-adj: not' }, { jp: 'いい → よくないです', gloss: 'the exception' }],
    points: [
      '*い-adjectives*: drop the final い, add *くない*: {たのしい|tanoshii|fun} → {たのしくないです|tanoshikunai desu|it\'s not fun}.',
      '*な-adjectives* stay the same; swap です for *じゃありません*: {べんりじゃありません|benri ja arimasen|it\'s not convenient}. Same as nouns.',
      '*いい → よくない*. The only irregular one, and you will use it daily.',
    ],
  })

const past = lesson('u5-past', 'grammar', 'Was: かった and でした',
  'Adjectives in the past. Same split as before: い-adjectives change their ending, な-adjectives hand the job to です. Sensei promises this is the last split. For now.',
  sentences('u5-past', [
    { parts: [KINOU, WA, ['さむかった', 'was cold', '寒かった'], DESU], en: 'It was cold yesterday.', note: 'さむ*い* → さむ*かった*. The です stays exactly as it is.' },
    { parts: [['しゅうまつ', 'weekend', '週末'], WA, ['たのしかった', 'was fun', '楽しかった'], DESU], en: 'The weekend was fun.' },
    { parts: [['テスト', 'test'], WA, ['むずかしかった', 'was difficult', '難しかった'], DESU], en: 'The test was difficult.' },
    { parts: [['レストラン', 'restaurant'], WA, ['しずか', 'quiet', '静か'], ['でした', 'was']], en: 'The restaurant was quiet.', note: 'な-adjective + でした. Same as nouns: {にちようびでした|nichiyōbi deshita|it was Sunday}.' },
    { parts: [['りょこう', 'trip', '旅行'], WA, ['よかった', 'was good', '良かった'], DESU], en: 'The trip was good.', note: 'いい → *よかった*. The rebel again. Never いかった.' },
  ]),
  {
    pattern: [{ jp: '〜い → 〜かったです', gloss: 'い-adj: was' }, { jp: '〜でした', gloss: 'な-adj: was' }, { jp: 'いい → よかったです', gloss: 'the exception' }],
    points: [
      '*い-adjectives*: drop い, add *かった*: {たのしい|tanoshii|fun} → {たのしかったです|tanoshikatta desu|it was fun}. Keep です at the end; it just adds politeness.',
      '*な-adjectives*: です → *でした*: {しずかでした|shizuka deshita|it was quiet}.',
      'Not + past exists too: {たのしくなかったです|tanoshikunakatta desu|it wasn\'t fun}. Recognize it for now; it is in your reviews later.',
    ],
  })

const degree = lesson('u5-degree', 'grammar', 'とても, あまり, どう, どんな',
  'Turning the volume up and down, and asking what something is like. Small words, huge mileage.',
  [
    ...words('u5-degree', 'degree', [
      { id: 'totemo', kana: 'とても', meaning: 'very', note: 'Very. Goes right before the adjective: {とても おいしい|totemo oishii|very tasty}.' },
      { id: 'amari', kana: 'あまり', meaning: 'not very (with a negative)', note: '"Not very", but only with a negative form: {あまり おいしくない|amari oishikunai|not very tasty}. The polite way to say "bad". Japan runs on this word.' },
      { id: 'dou', kana: 'どう', meaning: 'how (is it)?', note: 'How? {どうですか|dō desu ka|how is it?} asks for an opinion. Past: {どうでしたか|dō deshita ka|how was it?}.' },
      { id: 'donna', kana: 'どんな', meaning: 'what kind of …?', note: 'What kind of (+ noun): {どんな ひと|donna hito|what kind of person?}. Part of the こんな / そんな / あんな / どんな set. Same こそあど system as これ / それ / あれ.' },
    ]),
    ...sentences('u5-degree', [
      { parts: [NIHONGO, WA, TOTEMO, ['おもしろい', 'interesting', '面白い'], DESU], en: 'Japanese is very interesting.' },
      { parts: [KONO, HON, WA, ['あまり', 'not very'], ['おもしろくない', 'not interesting', '面白くない'], DESU], en: 'This book isn\'t very interesting.', note: 'あまり + negative. Never あまり with a positive: "あまり おもしろい" is broken Japanese.' },
      { parts: [['にほん', 'Japan', '日本'], WA, ['どう', 'how'], DESU, KA], en: 'How is Japan?' },
      { parts: [TANAKA, WA, TOTEMO, ['しんせつ', 'kind', '親切'], NA, ['ひと', 'person', '人'], DESU], en: 'Tanaka-san is a very kind person.' },
    ]),
  ],
  {
    pattern: [{ jp: 'とても + adj', gloss: 'very' }, { jp: 'あまり + adj-ない', gloss: 'not very' }, { jp: 'どう / どんな', gloss: 'how? / what kind?' }],
    points: [
      '*とても* before an adjective = very: {とても たのしいです|totemo tanoshii desu|it\'s very fun}.',
      '*あまり* only works with a negative: {あまり たかくないです|amari takakunai desu|it\'s not very expensive}.',
      'Ask for an opinion with {どうですか|dō desu ka|how is it?}, and for a description with どんな + noun: {どんな レストランですか|donna resutoran desu ka|what kind of restaurant is it?}.',
    ],
  })

const kanji = kanjiFor('u5-kanji')
const kanjiLesson = lesson('u5-kanji', 'kanji', 'Kanji: big, small, high, cheap, new, old',
  'Six adjective kanji, in three opposite pairs. The kana after each one (the い, the しい) carries the grammar, so the kanji never has to change.',
  [
    kanji('大', 'big', [{ kana: 'おお', where: 'in {大きい|ōkii|big}' }],
      [{ written: '大きい', kana: 'おおきい', meaning: 'big' }],
      'A person ({人|hito|person}) spreading their arms as wide as they can: "it was THIS big".'),
    kanji('小', 'small', [{ kana: 'ちい', where: 'in {小さい|chiisai|small}' }],
      [{ written: '小さい', kana: 'ちいさい', meaning: 'small' }],
      'A tiny stick with two crumbs falling off either side. Small enough to lose in your pocket.'),
    kanji('高', 'high; expensive', [{ kana: 'たか', where: 'in {高い|takai|expensive, tall}' }],
      [{ written: '高い', kana: 'たかい', meaning: 'expensive; tall' }],
      'A tall tower with a roof, a window and a door. Tall things are expensive. Ask anyone renting in Tokyo.'),
    kanji('安', 'cheap; peaceful', [{ kana: 'やす', where: 'in {安い|yasui|cheap}' }],
      [{ written: '安い', kana: 'やすい', meaning: 'cheap' }],
      'A woman ({女|onna|woman}) under a roof: safe and at peace. Also means cheap. Peace of mind, at a discount.'),
    kanji('新', 'new', [{ kana: 'あたら', where: 'in {新しい|atarashii|new}' }],
      [{ written: '新しい', kana: 'あたらしい', meaning: 'new' }],
      'Standing ({立|tatsu|stand}) over a tree ({木|ki|tree}) with an axe ({斤|kin|axe}) beside it: freshly cut wood. New.'),
    kanji('古', 'old', [{ kana: 'ふる', where: 'in {古い|furui|old}' }],
      [{ written: '古い', kana: 'ふるい', meaning: 'old (things)' }],
      'Ten ({十|jū|ten}) over a mouth ({口|kuchi|mouth}): a story told by ten generations of mouths. Old.'),
  ])

const trip = lesson('u5-trip', 'grammar', 'Put it together: how was the trip?',
  'Talking about a trip: how it was, what was good, what was not. Opinions, at last. Sensei has many.',
  [
    ...words('u5-trip', 'phrase', [
      { id: 'demo', kana: 'でも', meaning: 'but; however', note: 'But, at the start of a sentence: {でも、たかいです|demo, takai desu|but it\'s expensive}. The word right before the bad news.' },
    ]),
    ...sentences('u5-trip', [
      { parts: [['マリアさん、', 'Maria,', undefined, 'Maria-san'], ['りょこう', 'trip', '旅行'], WA, ['どう', 'how'], ['でした', 'was'], KA], en: 'Maria, how was your trip?' },
      { parts: [TOTEMO, ['たのしかった', 'was fun', '楽しかった'], DESU], en: 'It was very fun.' },
      { parts: [['ごはん', 'food', 'ご飯'], WA, TOTEMO, ['おいしかった', 'was tasty', '美味しかった'], DESU], en: 'The food was very tasty.' },
      { parts: [['でも、', 'but,'], TOTEMO, ['あつかった', 'was hot', '暑かった'], DESU], en: 'But it was very hot.' },
    ]),
  ],
  {
    pattern: [{ jp: '〜は どうでしたか', gloss: 'how was …?' }, { jp: 'とても 〜かったです', gloss: 'it was very …' }, { jp: 'でも、〜', gloss: 'but …' }],
    points: [
      'Ask about something in the past with {どうでしたか|dō deshita ka|how was it?}.',
      'Answer with a past adjective, turned up with とても or down with あまり: {あまり たかくなかったです|amari takakunakatta desu|it wasn\'t very expensive}.',
      'Add the downside with {でも|demo|but}. Every Japanese trip review has one.',
    ],
    dialogue: [['Tanaka', 's:u5-trip-1'], ['Maria', 's:u5-trip-2'], ['Maria', 's:u5-trip-3'], ['Maria', 's:u5-trip-4'], ['Tanaka', 'w:soudesuka']],
  })

export const UNIT5: Unit = {
  id: 'u5',
  level: 'basic',
  n: 5,
  title: 'Adjectives',
  canDo: 'describe things, say what they are not, and how things were',
  jp: '形容詞',
  romaji: 'keiyōshi',
  meaning: 'adjective',
  blurb: 'い and な adjectives: big, new, tasty, quiet, famous. Adjective + noun, "not" (くない / じゃありません), "was" (かった / でした), とても / あまり, どう / どんな, and six adjective kanji.',
  lessons: [iAdj, naAdj, desu, neg, past, degree, kanjiLesson, trip],
  test: { size: 20, pass: 0.8 },
}
