import { DESU, KA, kanjiFor, lessonsFor, NO, sentences, TANAKA, WA, WATASHI, WO, words, type P } from './build'
import type { Unit } from './types'

const lesson = lessonsFor('u3')

// Unit 3 vocabulary as sentence parts.
const KORE: P = ['これ', 'this']
const SORE: P = ['それ', 'that (near you)']
const ARE: P = ['あれ', 'that (over there)']
const KONO: P = ['この', 'this …']
const SONO: P = ['その', 'that … (near you)']
const ANO: P = ['あの', 'that … (over there)']
const NAN: P = ['なん', 'what', '何']
const KASA: P = ['かさ', 'umbrella', '傘']
const KABAN: P = ['かばん', 'bag', '鞄']
const TOKEI: P = ['とけい', 'watch', '時計']
const SHATSU: P = ['シャツ', 'shirt']
const PEN: P = ['ペン', 'pen']
const KUTSU: P = ['くつ', 'shoes', '靴']
const IKURA: P = ['いくら', 'how much']
const KUDASAI: P = ['ください', 'please (give me)', '下さい']

// ---------- Unit 3: shopping & numbers ----------

const things = lesson('u3-things', 'vocab', 'Things in a shop',
  'Eight things to point at and buy. Next lesson you learn to point. Sensei is very proud of this lesson plan.',
  words('u3-things', 'thing', [
    { id: 'kaban', kana: 'かばん', written: '鞄', meaning: 'bag', note: 'Any bag: school bag, handbag, briefcase. Usually written in kana; the kanji is a monster even Japanese people avoid.' },
    { id: 'tokei', kana: 'とけい', written: '時計', meaning: 'watch; clock', note: 'Literally "time measurer". One word for the clock on the wall and the watch on your wrist. Read it "tokee": えい is a long e.' },
    { id: 'kasa', kana: 'かさ', written: '傘', meaning: 'umbrella', note: 'Japan has more umbrella stands than people. Leave yours in one and it may still be there next week. Or someone "borrowed" it. Both happen.' },
    { id: 'kutsu', kana: 'くつ', written: '靴', meaning: 'shoes', note: 'Shoes, which you take off at the door. Every door. Wear socks without holes, Sensei is begging you.' },
    { id: 'shatsu', kana: 'シャツ', meaning: 'shirt', note: 'From "shirt". The final t becomes ツ (tsu) because Japanese words cannot end in a bare t. Collared shirts are {ワイシャツ|waishatsu|dress shirt}: "white shirt", misheard.' },
    { id: 'pen', kana: 'ペン', meaning: 'pen', note: 'Pen. ペ + ン. The easiest word in this unit. Do not get it wrong.' },
    { id: 'nooto', kana: 'ノート', meaning: 'notebook', note: 'From "notebook", chopped. A note you leave someone is {メモ|memo|memo}. Japanese loanwords take detours.' },
    { id: 'omiyage', kana: 'おみやげ', written: 'お土産', meaning: 'souvenir', note: 'Souvenirs, but serious: after any trip you bring snacks back for your coworkers. Forget once and they will remember forever.' },
  ]))

const kosoado = lesson('u3-kore', 'grammar', 'これ, それ, あれ: this and that',
  'Japanese has two kinds of "that": near you, and far from both of us. Use the wrong one and you are pointing at the wrong umbrella.',
  [
    ...words('u3-kore', 'pointer', [
      { id: 'kore', kana: 'これ', meaning: 'this (near me)', note: 'The thing near *me*, the speaker. In my hand, on my desk.' },
      { id: 'sore', kana: 'それ', meaning: 'that (near you)', note: 'The thing near *you*, the listener. English just says "that". Japanese wants to know whose side it is on.' },
      { id: 'are', kana: 'あれ', meaning: 'that (over there)', note: 'Far from both of us: across the room, on the shelf, the mountain on the horizon. Also how you say "huh?" when confused: あれ？. Expect to say it a lot.' },
      { id: 'dore', kana: 'どれ', meaning: 'which one?', note: 'Which one (of three or more)? The こ / そ / あ / ど set comes back everywhere: here, there, over there, where. Japanese built a system and stuck to it. Respect.' },
      { id: 'nan', kana: 'なん', written: '何', meaning: 'what (before です)', note: 'You know {なに|nani|what}. Before です it shortens to なん: {なんですか|nan desu ka|what is it?}. Same kanji, lazier mouth.' },
    ]),
    ...sentences('u3-kore', [
      { parts: [KORE, WA, NAN, DESU, KA], en: 'What is this?', note: 'The most useful sentence in a Japanese shop. Point and ask. Repeat until poor.' },
      { parts: [SORE, WA, KASA, DESU], en: 'That (near you) is an umbrella.' },
      { parts: [ARE, WA, WATASHI, NO, KABAN, DESU], en: 'That (over there) is my bag.' },
      { parts: [KORE, WA, TOKEI, ['じゃありません', 'is not', undefined, 'ja arimasen']], en: 'This is not a watch.' },
    ]),
  ],
  {
    pattern: [{ jp: 'これ', gloss: 'near me' }, { jp: 'それ', gloss: 'near you' }, { jp: 'あれ', gloss: 'over there' }, { jp: 'どれ', gloss: 'which?' }],
    points: [
      '*これ / それ / あれ* stand alone as "this one / that one": {これは かさです|kore wa kasa desu|this is an umbrella}.',
      'Pick by distance: これ near the speaker, それ near the listener, あれ far from both. If someone hands you something, it was それ for them and これ for you.',
      'Ask "what is it?" with {なんですか|nan desu ka|what is it?}, "which one?" with {どれですか|dore desu ka|which one is it?}.',
    ],
  })

const kono = lesson('u3-kono', 'grammar', 'この, その, あの + a thing',
  'これ stands alone. この needs a noun after it. Same distances, different grammar. Japanese loves a matching set.',
  [
    ...words('u3-kono', 'pointer', [
      { id: 'kono', kana: 'この', meaning: 'this … (+ noun)', note: 'この + noun = "this (thing)": {この かさ|kono kasa|this umbrella}. Never alone. Saying "kono" by itself is like saying "this" and walking away.' },
      { id: 'sono', kana: 'その', meaning: 'that … (near you)', note: 'その + noun = "that (thing) near you".' },
      { id: 'ano', kana: 'あの', meaning: 'that … (over there)', note: 'あの + noun = "that (thing) over there". Also the Japanese "umm…": あの… when you are about to ask something awkward.' },
    ]),
    ...sentences('u3-kono', [
      { parts: [KONO, KASA, WA, WATASHI, NO, DESU], en: 'This umbrella is mine.', note: 'わたしの with nothing after it = "mine". The thing is already obvious, so Japanese drops it.' },
      { parts: [SONO, PEN, WA, TANAKA, NO, DESU], en: 'That pen (near you) is Tanaka-san\'s.' },
      { parts: [ANO, KUTSU, WA, ['いいです', 'are nice', undefined, 'ii desu'], ['ね', 'aren\'t they', undefined, 'ne']], en: 'Those shoes over there are nice, aren\'t they?' },
    ]),
  ],
  {
    pattern: [{ jp: 'この / その / あの', gloss: 'this / that' }, { jp: 'thing', gloss: '+ a noun' }],
    points: [
      '*この / その / あの always take a noun*: {この とけい|kono tokei|this watch}. これ / それ / あれ never do.',
      'Same distances as before: こ near me, そ near you, あ over there.',
      '*Person + の* with nothing after it means "theirs": {わたしのです|watashi no desu|it\'s mine}, {たなかさんのです|Tanaka-san no desu|it\'s Tanaka-san\'s}.',
    ],
  })

const tens = lesson('u3-tens', 'grammar', 'Numbers 11–99',
  'Japanese numbers are pure logic: 34 is "three ten four". No "thirteen", no "forty". Sensei suspects English was designed to cause pain.',
  words('u3-tens', 'number', [
    { id: 'juuichi', kana: 'じゅういち', meaning: '11 (eleven)', cue: '11', note: 'じゅう (10) + いち (1). Ten one. That is all eleven is.' },
    { id: 'juugo', kana: 'じゅうご', meaning: '15 (fifteen)', cue: '15', note: 'Ten five. You could have guessed this one, and that is the point.' },
    { id: 'nijuu', kana: 'にじゅう', meaning: '20 (twenty)', cue: '20', note: 'に (2) + じゅう (10): two tens. Number in front = multiply, number after = add.' },
    { id: 'sanjuuyon', kana: 'さんじゅうよん', meaning: '34 (thirty-four)', cue: '34', note: 'Three ten four. よん, not し, as always for 4.' },
    { id: 'yonjuunana', kana: 'よんじゅうなな', meaning: '47 (forty-seven)', cue: '47', note: 'Four ten seven. よん and なな: the safe readings, no death, no confusion.' },
    { id: 'kyuujuukyuu', kana: 'きゅうじゅうきゅう', meaning: '99 (ninety-nine)', cue: '99', note: 'Nine ten nine. The longest-sounding number below 100. Practice it until your tongue stops complaining.' },
  ]),
  {
    pattern: [{ jp: 'さん', gloss: 'how many tens' }, { jp: 'じゅう', gloss: 'ten' }, { jp: 'よん', gloss: 'plus ones' }],
    points: [
      '*Tens × じゅう + ones*: 34 = {さんじゅうよん|sanjūyon|34}, three-ten-four. 20 = {にじゅう|nijū|20}, two-ten.',
      'Just じゅう for 10-19: 11 = {じゅういち|jūichi|11}, not "one ten one".',
      'Use よん (4), なな (7) and きゅう (9) in big numbers. They are the safe readings.',
    ],
  })

const big = lesson('u3-big', 'vocab', 'Hundreds, thousands & yen',
  'Big numbers, for prices. Three of them change sound to keep things interesting. Japanese calls this euphony. Sensei calls it spite.',
  words('u3-big', 'number', [
    { id: 'hyaku', kana: 'ひゃく', written: '百', meaning: '100 (a hundred)', cue: '100', note: 'A hundred. Just ひゃく, never "one hundred". 200 is にひゃく, 500 is ごひゃく. Regular, until the next card.' },
    { id: 'sanbyaku', kana: 'さんびゃく', written: '三百', meaning: '300', cue: '300', alt: ['sambyaku'], note: 'Not さんひゃく. After さん, ひゃく softens to *びゃく*. One of the three troublemakers.' },
    { id: 'roppyaku', kana: 'ろっぴゃく', written: '六百', meaning: '600', cue: '600', note: 'Not ろくひゃく: ろく + ひゃく squash into *ろっぴゃく*. Small っ, then p. Your hiragana lessons are paying off.' },
    { id: 'happyaku', kana: 'はっぴゃく', written: '八百', meaning: '800', cue: '800', note: 'Same trick: はち + ひゃく = *はっぴゃく*. Troublemaker number three.' },
    { id: 'sen', kana: 'せん', written: '千', meaning: '1,000 (a thousand)', cue: '1,000', note: 'A thousand. 3,000 is {さんぜん|sanzen|3,000}, with a z, because さん softens everything after it. 8,000 is {はっせん|hassen|8,000}. Same suspects.' },
    { id: 'sanzen', kana: 'さんぜん', written: '三千', meaning: '3,000', cue: '3,000', note: 'さん + せん = *さんぜん*. The さん effect again: it voices whatever comes next.' },
    { id: 'ichiman', kana: 'いちまん', written: '一万', meaning: '10,000', cue: '10,000', note: 'Japanese counts in ten-thousands (まん), not thousands. 100,000 is "ten man", a million is "a hundred man". Your brain will reboot several times.' },
    { id: 'en', kana: 'えん', written: '円', meaning: 'yen', note: 'Yen, but Japanese says "en". The "y" was a 19th-century spelling quirk that stuck. Goes after the number: {ひゃくえん|hyaku en|100 yen}.' },
  ]))

const shop = lesson('u3-shop', 'vocab', 'At the shop',
  'Shop words. The clerk will speak first, loudly, the moment you walk in. Do not panic. It is a greeting, not an accusation.',
  words('u3-shop', 'shop', [
    { id: 'irasshaimase', kana: 'いらっしゃいませ', meaning: 'welcome (shop greeting)', note: 'Shouted by staff when you enter. You do not reply. Just nod and walk in like a regular. Replying with いらっしゃいませ marks you as a tourist instantly.' },
    { id: 'ikura', kana: 'いくら', meaning: 'how much?', note: '{いくらですか|ikura desu ka|how much is it?}. The question that ends many shopping trips.' },
    { id: 'kudasai', kana: 'ください', written: '下さい', meaning: 'please (give me)', note: 'Thing + を + ください = "this, please". The fastest way to buy anything. Point, say これを ください, done.' },
    { id: 'zenbude', kana: 'ぜんぶで', written: '全部で', meaning: 'all together (total)', note: 'ぜんぶ (all) + で. What the cashier says right before the number that hurts.' },
    { id: 'mise', kana: 'みせ', written: '店', meaning: 'shop; store', note: 'Shop. Small shops, restaurants, bars: all みせ. Polite form {おみせ|omise|shop}.' },
    { id: 'takai', kana: 'たかい', written: '高い', meaning: 'expensive (also: tall)', note: 'Expensive, and also high or tall. A tall shelf, an expensive watch: たかい. Adjectives get their own unit later.' },
    { id: 'yasui', kana: 'やすい', written: '安い', meaning: 'cheap', note: 'Cheap. The opposite of たかい. Your favourite word by the end of any trip.' },
  ]))

const ikura = lesson('u3-ikura', 'grammar', 'いくらですか & ください',
  'Asking the price, hearing it, and buying it. Everything else in shopping is pointing.',
  sentences('u3-ikura', [
    { parts: [KORE, WA, IKURA, DESU, KA], en: 'How much is this?' },
    { parts: [KONO, KABAN, WA, ['さんぜんえん', '3,000 yen', '三千円', 'sanzen en'], DESU], en: 'This bag is 3,000 yen.' },
    { parts: [SONO, SHATSU, WO, KUDASAI], en: 'That shirt (near you), please.', note: 'Thing + を + ください: "give me". Polite enough for any shop.' },
    { parts: [['ぜんぶで', 'all together', '全部で'], ['せんごひゃくえん', '1,500 yen', '千五百円', 'sengohyaku en'], DESU], en: 'That\'s 1,500 yen all together.', note: 'せん (1,000) + ごひゃく (500) + えん. Big number first, then smaller, like English.' },
    { parts: [KONO, TOKEI, WA, ['たかい', 'expensive', '高い'], DESU, ['ね', "isn't it", undefined, 'ne']], en: 'This watch is expensive, isn\'t it?', note: 'Adjective + です: "is expensive". No "is" word needed besides です. Adjectives get a full unit soon.' },
  ]),
  {
    pattern: [{ jp: 'これは いくらですか', gloss: 'how much is this?' }, { jp: 'thing を ください', gloss: 'this, please' }],
    points: [
      'Ask the price: {これは いくらですか|kore wa ikura desu ka|how much is this?}. Swap in この + thing: {この かばんは いくらですか|kono kaban wa ikura desu ka|how much is this bag?}.',
      'Prices are number + えん: {さんぜんえん|sanzen en|3,000 yen}.',
      'Buy it: thing + *を ください*: {それを ください|sore o kudasai|that one, please}.',
    ],
  })

const kanji = kanjiFor('u3-kanji')
const kanjiLesson = lesson('u3-kanji', 'kanji', 'Kanji: numbers and yen',
  'The friendliest kanji in Japanese: one line for 1, two for 2, three for 3. Then it stops being friendly. Prices in shops are written with these.',
  [
    kanji('一', 'one', [{ kana: 'いち', where: 'one, and in {十一|jūichi|11}' }],
      [{ written: '一', kana: 'いち', meaning: 'one' }, { written: '十一', kana: 'じゅういち', meaning: '11' }],
      'One line. One. If you miss this, Sensei is retiring.'),
    kanji('二', 'two', [{ kana: 'に', where: 'two, and in {二十|nijū|20}' }],
      [{ written: '二', kana: 'に', meaning: 'two' }, { written: '二十', kana: 'にじゅう', meaning: '20' }],
      'Two lines. The bottom one is longer, like a table with a shelf above it.'),
    kanji('三', 'three', [{ kana: 'さん', where: 'three, and in {三百|sanbyaku|300}' }],
      [{ written: '三', kana: 'さん', meaning: 'three' }, { written: '三百', kana: 'さんびゃく', meaning: '300' }],
      'Three lines. The pattern ends here. Four is {四|yon|four}, and it looks nothing like four lines. Enjoy the betrayal later.'),
    kanji('十', 'ten', [{ kana: 'じゅう', where: 'ten, and in {三十四|sanjūyon|34}' }],
      [{ written: '十', kana: 'じゅう', meaning: 'ten' }, { written: '三十四', kana: 'さんじゅうよん', meaning: '34' }],
      'A plus sign. Ten fingers, crossed. Not an x: that would be a different, angrier kanji.'),
    kanji('百', 'hundred', [{ kana: 'ひゃく', where: 'a hundred' }, { kana: 'びゃく', where: 'after さん: {三百|sanbyaku|300}' }],
      [{ written: '百', kana: 'ひゃく', meaning: '100' }, { written: '三百', kana: 'さんびゃく', meaning: '300' }],
      'One ({一|ichi|one}) on top of white ({白|shiro|white}). A hundred is "one white"? Nobody knows why. Just memorize the shape.'),
    kanji('円', 'yen; circle', [{ kana: 'えん', where: 'yen, after a price' }],
      [{ written: '円', kana: 'えん', meaning: 'yen' }, { written: '百円', kana: 'ひゃくえん', meaning: '100 yen' }],
      'A cash register drawer, seen from the front. Also means "circle", because coins are round. Prices end with it: {三千円|sanzen en|3,000 yen}.'),
  ])

const buying = lesson('u3-buying', 'grammar', 'Put it together: buying a bag',
  'A whole shopping trip, start to finish: greeting, asking, the price, buying. Then the unit test. Bring your wallet.',
  sentences('u3-buying', [
    { parts: [['すみません、', 'excuse me,'], KONO, KABAN, WA, IKURA, DESU, KA], en: 'Excuse me, how much is this bag?' },
    { parts: [SORE, WA, ['にせんえん', '2,000 yen', '二千円', 'nisen en'], DESU], en: 'That one (near you) is 2,000 yen.', note: 'The clerk says それ because the bag is in *your* hand. From your side it is これ. Distance is relative.' },
    { parts: [['じゃあ、', 'well then,'], KORE, WO, KUDASAI], en: 'Well then, I\'ll take this one, please.', note: 'じゃあ = "well then", the word before every decision.' },
  ]),
  {
    pattern: [{ jp: 'いらっしゃいませ', gloss: 'welcome' }, { jp: 'いくらですか', gloss: 'how much?' }, { jp: '〜えんです', gloss: 'it\'s … yen' }, { jp: 'これを ください', gloss: 'I\'ll take it' }],
    points: [
      'The clerk greets you with {いらっしゃいませ|irasshaimase|welcome}. You do not answer it.',
      'Get their attention with {すみません|sumimasen|excuse me}, ask {いくらですか|ikura desu ka|how much?}, and buy with {これを ください|kore o kudasai|this, please}.',
      'Watch the distance words flip: the clerk\'s それ is your これ.',
    ],
    dialogue: [['Clerk', 'w:irasshaimase'], ['Maria', 's:u3-buying-1'], ['Clerk', 's:u3-buying-2'], ['Maria', 's:u3-buying-3'], ['Clerk', 'w:arigatou']],
  })

export const UNIT3: Unit = {
  id: 'u3',
  level: 'basic',
  n: 3,
  title: 'Shopping & numbers',
  canDo: 'point at things, count to 10,000 and buy them',
  jp: '買い物',
  romaji: 'kaimono',
  meaning: 'shopping',
  blurb: 'これ / それ / あれ and この / その / あの, numbers up to 10,000 (with the three troublemakers), yen, asking the price and buying things. Plus six number kanji.',
  lessons: [things, kosoado, kono, tens, big, shop, ikura, kanjiLesson, buying],
  test: { size: 20, pass: 0.8 },
}

