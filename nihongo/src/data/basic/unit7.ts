import { DESU, HE, KA, kanjiFor, lessonsFor, or, sentences, TANAKA, WA, WATASHI, WO, words, type P } from './build'
import type { Unit } from './types'

const lesson = lessonsFor('u7')

// Unit 7 parts.
const GA: P = ['が', 'subject']
const TO: P = ['と', 'and / with']
const SUKI: P = ['すき', 'like', '好き']
const EIGA: P = ['えいが', 'movie', '映画']
const ISSHONI: P = ['いっしょに', 'together', '一緒に', 'issho ni']

// ---------- Unit 7: likes & wants ----------

const hobby = lesson('u7-hobby', 'vocab', 'Hobbies',
  'Things people do for fun. You will need them for every "what do you like?" conversation, which is most conversations.',
  words('u7-hobby', 'hobby', [
    { id: 'shumi', kana: 'しゅみ', written: '趣味', meaning: 'hobby', note: '{しゅみは なんですか|shumi wa nan desu ka|what\'s your hobby?} is a standard getting-to-know-you question. "Studying Japanese" is an acceptable answer. Barely.' },
    { id: 'supootsu', kana: 'スポーツ', meaning: 'sport(s)', note: 'Sport, from English, with the vowels Japanese insists on: su-poo-tsu.' },
    { id: 'sakkaa', kana: 'サッカー', meaning: 'soccer, football', note: 'Football. You drilled the small ッ and the ー in katakana. Japan says サッカー; American "football" is {アメフト|amefuto|American football}.' },
    { id: 'tenisu', kana: 'テニス', meaning: 'tennis', note: 'Tennis. Played, in Japanese, with します: {テニスを します|tenisu o shimasu|I play tennis}.' },
    { id: 'eiga', kana: 'えいが', written: '映画', meaning: 'movie', note: 'Movie. Watched with みます: {えいがを みます|eiga o mimasu|I watch a movie}. A cinema is {えいがかん|eigakan|movie theater}: "movie building".' },
    { id: 'ryouri', kana: 'りょうり', written: '料理', meaning: 'cooking; cuisine', note: 'Cooking, and also a cuisine: {にほんりょうり|nihon ryōri|Japanese food}. "Making" it is りょうりを します.' },
    { id: 'uta', kana: 'うた', written: '歌', meaning: 'song', note: 'Song. Karaoke ({カラオケ|karaoke|karaoke}) is "empty orchestra". A Japanese invention. You will be made to sing.' },
    { id: 'geemu', kana: 'ゲーム', meaning: 'video game', note: 'Game, usually video games. {ゲームを します|gēmu o shimasu|I play games}. Japan made most of the ones you grew up with.' },
  ]))

const suki = lesson('u7-suki', 'grammar', 'すき, きらい, じょうず, へた: likes and skills',
  'Liking, disliking, being good or bad at things. All four are な-adjectives, and all four use が for the thing. Not を. Sensei will be checking.',
  [
    ...words('u7-suki', 'feeling', [
      { id: 'suki', kana: 'すき', written: '好き', meaning: 'like', note: 'Like. Grammatically a な-adjective: "X is likeable to me". So it takes が: {ねこが すきです|neko ga suki desu|I like cats}. Also how people confess love. No pressure.' },
      { id: 'daisuki', kana: 'だいすき', written: '大好き', meaning: 'love, really like', note: 'だい (big) + すき: "big like". For food, hobbies and people. Very common, not as heavy as English "love".' },
      { id: 'kirai', kana: 'きらい', written: '嫌い', meaning: 'dislike, hate', note: 'Dislike. Strong-ish: Japanese people often prefer {あまり すきじゃありません|amari suki ja arimasen|I don\'t really like it}. Also: きらい ends in い but is a *な*-adjective. A liar, like きれい.' },
      { id: 'jouzu', kana: 'じょうず', written: '上手', meaning: 'good at, skilled', note: 'Good at something. Japanese people will say {にほんご、じょうずですね|nihongo, jōzu desu ne|your Japanese is good!} after you say こんにちは. It is politeness, not a review.' },
      { id: 'heta', kana: 'へた', written: '下手', meaning: 'bad at, unskilled', note: 'Bad at something. Kanji: "lower hand". Say it about yourself, never about others: the polite reply to じょうずですね is {まだ へたです|mada heta desu|I\'m still bad at it}.' },
    ]),
    ...sentences('u7-suki', [
      { parts: [WATASHI, WA, ['ねこ', 'cats', '猫'], GA, SUKI, DESU], en: 'I like cats.' },
      { parts: [TANAKA, WA, ['サッカー', 'soccer'], GA, ['じょうず', 'good at', '上手'], DESU], en: 'Tanaka-san is good at soccer.' },
      { parts: [WATASHI, WA, ['りょうり', 'cooking', '料理'], GA, ['へた', 'bad at', '下手'], DESU], en: 'I\'m bad at cooking.' },
      { parts: [['なに', 'what', '何'], GA, SUKI, DESU, KA], en: 'What do you like?', note: 'Question words take が here too: なにが すきですか.' },
      { parts: [['やさい', 'vegetables', '野菜'], GA, ['きらい', 'dislike', '嫌い'], DESU], en: 'I don\'t like vegetables.' },
    ]),
  ],
  {
    pattern: [{ jp: 'person は', gloss: 'who' }, { jp: 'thing が', gloss: 'what' }, { jp: 'すき / きらい / じょうず / へた', gloss: 'like / dislike / good / bad at' }, { jp: 'です', gloss: '' }],
    points: [
      '*Thing が すきです* = I like the thing: {ねこが すきです|neko ga suki desu|I like cats}. The thing takes *が*, not を: this is the #1 mistake with すき.',
      'Same pattern for きらい (dislike), じょうず (good at) and へた (bad at): {サッカーが じょうずです|sakkā ga jōzu desu|is good at soccer}.',
      'They are な-adjectives: before a noun, add な: {すきな たべもの|suki na tabemono|favourite food}.',
    ],
  })

const hoshii = lesson('u7-hoshii', 'grammar', 'ほしい: I want (a thing)',
  'Wanting things. ほしい is an い-adjective meaning "wanted", so the thing takes が. And you only use it for yourself: other people\'s wants are their business.',
  [
    ...words('u7-hoshii', 'feeling', [
      { id: 'hoshii', kana: 'ほしい', written: '欲しい', meaning: 'want (a thing)', note: 'Want, for things: {くるまが ほしいです|kuruma ga hoshii desu|I want a car}. An い-adjective, so: ほしくない (don\'t want), ほしかった (wanted).' },
    ]),
    ...sentences('u7-hoshii', [
      { parts: [WATASHI, WA, ['くるま', 'car', '車'], GA, ['ほしい', 'want', '欲しい'], DESU], en: 'I want a car.' },
      { parts: [['あたらしい', 'new', '新しい'], ['パソコン', 'computer'], GA, ['ほしい', 'want', '欲しい'], DESU], en: 'I want a new computer.', note: 'パソコン = "personal computer", chopped Japanese-style.' },
      { parts: [['なに', 'what', '何'], GA, ['ほしい', 'want', '欲しい'], DESU, KA], en: 'What do you want?', note: 'Fine for friends and kids. To a superior it sounds blunt: Japanese avoids asking people directly what they want.' },
      { parts: [['いぬ', 'dog', '犬'], GA, ['ほしい', 'want', '欲しい'], DESU], en: 'I want a dog.' },
    ]),
  ],
  {
    pattern: [{ jp: 'thing が', gloss: 'what' }, { jp: 'ほしいです', gloss: 'I want' }],
    points: [
      '*Thing が ほしいです* = I want the thing: {いぬが ほしいです|inu ga hoshii desu|I want a dog}.',
      'ほしい is an い-adjective: {ほしくないです|hoshikunai desu|I don\'t want it}, {ほしかったです|hoshikatta desu|I wanted it}.',
      'Only for *your own* wants (and questions to friends). "Tanaka-san wants a car" needs a different form, coming in a later level.',
    ],
  })

const tai = lesson('u7-tai', 'grammar', '〜たい: I want to (do)',
  'Wanting to DO something: take the ます off a verb and add たい. Then it behaves like an い-adjective. Japanese recycles grammar shamelessly.',
  sentences('u7-tai', [
    { parts: [['すし', 'sushi', '寿司'], or(GA, 'を'), ['たべたい', 'want to eat', '食べたい'], DESU], en: 'I want to eat sushi.', note: 'たべ*ます* → たべ*たい*. The thing can take が or を here; both are fine.' },
    { parts: [['にほん', 'Japan', '日本'], or(HE, 'に'), ['いきたい', 'want to go', '行きたい'], DESU], en: 'I want to go to Japan.', note: 'Sensei assumes this is why you are here.' },
    { parts: [EIGA, or(WO, 'が'), ['みたい', 'want to watch', '見たい'], DESU], en: 'I want to watch a movie.' },
    { parts: [['なに', 'what', '何'], or(WO, 'が'), ['したい', 'want to do'], DESU, KA], en: 'What do you want to do?' },
    { parts: [['きょう', 'today', '今日'], WA, ['はたらきたくない', 'don\'t want to work', '働きたくない'], DESU], en: 'I don\'t want to work today.', note: 'たい → *たくない*, exactly like an い-adjective. The most relatable sentence in the unit.' },
  ]),
  {
    pattern: [{ jp: 'たべます', gloss: 'eat' }, { jp: '→ たべたい', gloss: 'want to eat' }, { jp: '→ たべたくない', gloss: 'don\'t want to' }],
    points: [
      'Verb *ます-stem + たい*: {のみます|nomimasu|drink} → {のみたいです|nomitai desu|I want to drink}, {いきます|ikimasu|go} → {いきたいです|ikitai desu|I want to go}.',
      'It now acts like an い-adjective: {いきたくないです|ikitakunai desu|I don\'t want to go}, {いきたかったです|ikitakatta desu|I wanted to go}.',
      'The object can take が or を: {すしが たべたい|sushi ga tabetai|I want to eat sushi} and {すしを たべたい|sushi o tabetai|I want to eat sushi} are both fine.',
    ],
  })

const invite = lesson('u7-invite', 'grammar', 'ませんか & ましょう: invitations',
  'Inviting people, accepting, and the ancient art of saying no without saying no. The most important social skill in Japan.',
  [
    ...words('u7-invite', 'phrase', [
      { id: 'isshoni', kana: 'いっしょに', written: '一緒に', romaji: 'issho ni', alt: ['isshoni'], meaning: 'together (with me)', note: 'Together: {いっしょに たべませんか|issho ni tabemasen ka|won\'t you eat with me?}. You drilled いっしょ for its small っ in hiragana.' },
    ]),
    ...sentences('u7-invite', [
      { parts: [ISSHONI, EIGA, WO, ['みませんか', 'won\'t you watch?', '見ませんか', 'mimasen ka']], en: 'Won\'t you watch a movie with me?', note: 'Negative question = invitation: "won\'t you…?". Softer than a direct "let\'s".' },
      { parts: [['いいですね。', 'sounds good.', undefined, 'ii desu ne'], ['みましょう', 'let\'s watch', '見ましょう']], en: 'Sounds good. Let\'s watch it.' },
      { parts: [['ごはん', 'meal', 'ご飯'], WO, ['たべましょう', 'let\'s eat', '食べましょう']], en: 'Let\'s eat.' },
      { parts: [['あした', 'tomorrow', '明日'], ['テニス', 'tennis'], WO, ['しませんか', 'won\'t you play?', undefined, 'shimasen ka']], en: 'Won\'t you play tennis tomorrow?' },
      { parts: [['すみません、', 'sorry,'], ['あした', 'tomorrow', '明日'], WA, ['ちょっと', 'is a bit…']], en: 'Sorry, tomorrow is a bit… (difficult).', trails: true, note: 'The polite Japanese "no": start the reason and let it trail off. Nobody finishes this sentence. Everybody understands it.' },
    ]),
  ],
  {
    pattern: [{ jp: '〜ませんか', gloss: 'won\'t you …?' }, { jp: '〜ましょう', gloss: 'let\'s …' }, { jp: 'ちょっと…', gloss: 'a polite no' }],
    points: [
      'Invite with *ます → ませんか*: {いきませんか|ikimasen ka|won\'t you go (with me)?}. Literally "won\'t you go?", which is softer than "let\'s go".',
      'Accept with *ます → ましょう*: {いきましょう|ikimashō|let\'s go}. Often after {いいですね|ii desu ne|sounds good}.',
      'Refuse with *ちょっと…* and an apology: {すみません、ちょっと…|sumimasen, chotto…|sorry, it\'s a bit…}. Do not finish the sentence. Finishing it is rude.',
    ],
  })

const toLesson = lesson('u7-to', 'grammar', 'と: and, with',
  'One particle for "and" between things, and "with" for people you do things with. Short, cheap, everywhere.',
  sentences('u7-to', [
    { parts: [['パン', 'bread'], TO, ['コーヒー', 'coffee'], WO, ['ください', 'please give me', '下さい']], en: 'Bread and coffee, please.', note: 'と links nouns into a complete list: bread and coffee, nothing else.' },
    { parts: [['ともだち', 'friend', '友達'], TO, EIGA, WO, ['みました', 'watched', '見ました']], en: 'I watched a movie with a friend.', note: 'Person + と = with that person.' },
    { parts: [['いぬ', 'dog', '犬'], TO, ['ねこ', 'cat', '猫'], GA, ['います', 'there are']], en: 'There\'s a dog and a cat.' },
    { parts: [['だれ', 'who', '誰'], TO, ['いきます', 'go', '行きます'], KA], en: 'Who are you going with?' },
  ]),
  {
    pattern: [{ jp: 'A と B', gloss: 'A and B' }, { jp: 'person と', gloss: 'with someone' }],
    points: [
      '*Noun と noun* = "A and B" (a complete list): {パンと コーヒー|pan to kōhī|bread and coffee}. Only between nouns, never between sentences.',
      '*Person と + verb* = do it with that person: {ともだちと たべます|tomodachi to tabemasu|I eat with a friend}.',
      'Ask "with whom?" with {だれと|dare to|with whom}: {だれと いきますか|dare to ikimasu ka|who are you going with?}.',
    ],
  })

const kanji = kanjiFor('u7-kanji')
const kanjiLesson = lesson('u7-kanji', 'kanji', 'Kanji: like, child, friend, what, rest',
  'Five kanji hiding in words you already use: すき, こども, ともだち, なに and やすみます.',
  [
    kanji('好', 'like, fond of', [{ kana: 'す', where: 'in {好き|suki|like}' }],
      [{ written: '好き', kana: 'すき', meaning: 'like' }, { written: '大好き', kana: 'だいすき', meaning: 'love, really like' }],
      'A woman ({女|onna|woman}) holding a child ({子|ko|child}). What is there not to like?'),
    kanji('子', 'child', [{ kana: 'こ', where: 'in {子供|kodomo|child}' }],
      [{ written: '子供', kana: 'こども', meaning: 'child' }],
      'A baby wrapped up tight, arms out, legs bundled into one. It also hides inside {学|gaku|study} and {好|su|like}.'),
    kanji('友', 'friend', [{ kana: 'とも', where: 'in {友達|tomodachi|friend}' }],
      [{ written: '友達', kana: 'ともだち', meaning: 'friend' }],
      'Two hands reaching for each other. Friendship, before smartphones.'),
    kanji('何', 'what', [{ kana: 'なに', where: 'on its own: what' }, { kana: 'なん', where: 'before です and counters: {何時|nanji|what time}' }],
      [{ written: '何', kana: 'なに', meaning: 'what' }, { written: '何時', kana: 'なんじ', meaning: 'what time?' }],
      'A person ({人|hito|person}) next to a box with a hook: someone carrying a mystery package. What is it? Exactly.'),
    kanji('休', 'rest', [{ kana: 'やす', where: 'in {休みます|yasumimasu|rest}' }],
      [{ written: '休みます', kana: 'やすみます', meaning: 'rest; take a day off' }],
      'A person ({人|hito|person}) leaning against a tree ({木|ki|tree}). Resting. The most relatable kanji in this unit.'),
  ])

const invitation = lesson('u7-plans', 'grammar', 'Put it together: are you free on Saturday?',
  'A complete invitation: are you free, won\'t you come, what do you want to see. Everything from this unit, in one conversation.',
  sentences('u7-plans', [
    { parts: [['マリアさん、', 'Maria,', undefined, 'Maria-san'], ['どようび', 'Saturday', '土曜日'], WA, ['ひま', 'free', '暇'], DESU, KA], en: 'Maria, are you free on Saturday?' },
    { parts: [['はい、', 'yes,'], ['ひま', 'free', '暇'], DESU], en: 'Yes, I\'m free.' },
    { parts: [ISSHONI, ['えいがかん', 'cinema', '映画館'], or(HE, 'に'), ['いきませんか', 'won\'t you go?', '行きませんか', 'ikimasen ka']], en: 'Won\'t you go to the cinema with me?' },
    { parts: [['いいですね。', 'sounds good.', undefined, 'ii desu ne'], ['なに', 'what', '何'], or(GA, 'を'), ['みたい', 'want to watch', '見たい'], DESU, KA], en: 'Sounds good. What do you want to watch?' },
    { parts: [['アニメ', 'anime'], or(GA, 'を'), ['みたい', 'want to watch', '見たい'], DESU], en: 'I want to watch an anime.', note: 'アニメ: from "animation". Japan has strong feelings about this word, and so do you, apparently.' },
  ]),
  {
    pattern: [{ jp: '〜は ひまですか', gloss: 'are you free?' }, { jp: '〜ませんか', gloss: 'won\'t you …?' }, { jp: '〜ましょう', gloss: 'let\'s …' }, { jp: '〜たいです', gloss: 'I want to …' }],
    points: [
      'Check first: {どようびは ひまですか|doyōbi wa hima desu ka|are you free on Saturday?}. Asking before inviting saves face on both sides.',
      'Invite with 〜ませんか, accept with いいですね + 〜ましょう.',
      'Talk wants with 〜たいです: {なにが みたいですか|nani ga mitai desu ka|what do you want to watch?}.',
    ],
    dialogue: [['Tanaka', 's:u7-plans-1'], ['Maria', 's:u7-plans-2'], ['Tanaka', 's:u7-plans-3'], ['Maria', 's:u7-plans-4'], ['Tanaka', 's:u7-plans-5']],
  })

export const UNIT7: Unit = {
  id: 'u7',
  level: 'basic',
  n: 7,
  title: 'Likes & wants',
  canDo: 'say what you like, want and want to do, and invite people out',
  jp: '好きなこと',
  romaji: 'suki na koto',
  meaning: 'things you like',
  blurb: 'Hobbies, すき / きらい / じょうず / へた with が, ほしい (want a thing), 〜たい (want to do), invitations with 〜ませんか / 〜ましょう and the polite "no" (ちょっと…), the particle と, and five kanji: 好 子 友 何 休.',
  lessons: [hobby, suki, hoshii, tai, invite, toLesson, kanjiLesson, invitation],
  test: { size: 20, pass: 0.8 },
}
