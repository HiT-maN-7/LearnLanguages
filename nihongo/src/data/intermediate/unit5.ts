import { kanjiFor, lessonsFor, MARIA, NO, or, sentences, swap, TANAKA, WA, WATASHI, WO, words, type P } from '../basic/build'
import type { Unit } from '../basic/types'

const lesson = lessonsFor('i5')

// Unit 5 parts.
const YORI: P = ['より', 'than']
const GA: P = ['が', 'subject']
const DE: P = ['で', 'among']
const TO: P = ['と', 'and']
const HOU_NO: P = ['の', '(links to ほう)']
const HOU: P = ['ほう', 'the (…er) one', '方']
const DOCHIRA: P = ['どちら', 'which (of two)']
const DOCHIRAMO: P = ['どちらも', 'both']
const ICHIBAN: P = ['いちばん', 'the most', '一番']
const NAKA: P = ['なか', 'among', '中']
const KASA: P = ['かさ', 'umbrella', '傘']
const DESU: P = ['です', 'is']
const KA: P = ['か', '?']

// ---------- Intermediate Unit 5: comparisons ----------

const adj = lesson('i5-adj', 'vocab', 'Long, many, near, fast',
  'Comparing needs adjectives worth comparing. Four opposite pairs, plus one sound that means two different things. Sensei will explain. Slowly. Or quickly. Depends which one.',
  words('i5-adj', 'adjective', [
    { id: 'nagai', kana: 'ながい', written: '長い', meaning: 'long', note: 'Long, in length or in time: {ながい えいが|nagai eiga|a long movie}. Sensei\'s explanations are ながい. You are welcome.' },
    { id: 'mijikai', kana: 'みじかい', written: '短い', meaning: 'short (not long)', note: 'Short in *length* or time: a short pen, a short holiday. Short *people* are {ひくい|hikui|low} instead. Calling your friend みじかい makes them sound like a pencil.' },
    { id: 'ooi', kana: 'おおい', written: '多い', meaning: 'many, a lot', note: 'Many, a lot. It likes the end of the sentence: {ひとが おおい|hito ga ōi|there are a lot of people}. It is おおきい minus the き. Mix them up and your "many people" become "big people".' },
    { id: 'sukunai', kana: 'すくない', written: '少ない', meaning: 'few, not much', note: 'Few, not much. Same habit as おおい: {ひとが すくない|hito ga sukunai|there are few people}. It ends in ない but it is not a negative. It just looks gloomy.' },
    { id: 'chikai', kana: 'ちかい', written: '近い', meaning: 'near, close (not far)', note: 'Near, close: {えきが ちかい|eki ga chikai|the station is close}. You know {ちかく|chikaku|nearby} already. Same root: ちかい describes, ちかく is the place nearby.' },
    { id: 'tooi', kana: 'とおい', written: '遠い', meaning: 'far', note: 'Far. Spelled とお, not とう: one of the few words that writes a long お with お, like {おおきい|ōkii|big}. Japanese spelling has favourites.' },
    { id: 'hayai', kana: 'はやい', written: '早い', meaning: 'early', note: 'Early, for *time*: an early morning, an early train time. Written {早い|hayai|early}. The next card sounds exactly the same. Brace yourself.' },
    { id: 'hayai-fast', kana: 'はやい', written: '速い', meaning: 'fast, quick', note: 'Fast, for *speed*: a fast dog, a fast car. Written {速い|hayai|fast}, a different kanji. Ask "when?" and it is {早い|hayai|early}; ask "how fast?" and it is this one. In speech, context decides.' },
    { id: 'osoi', kana: 'おそい', written: '遅い', meaning: 'slow; late', note: 'Slow AND late: one word, one kanji ({遅い|osoi|slow, late}), the opposite of both はやい. Japanese gave you two はやい and one おそい. Generous, for once.' },
  ]))

const yori = lesson('i5-yori', 'grammar', 'A は B より: more than',
  'Japanese adjectives have no "-er" and no "more". {おおきい|ōkii|big} already means "bigger" if you put the right particle next to it. That particle is より: "than".',
  sentences('i5-yori', [
    { parts: [['いぬ', 'dogs', '犬'], WA, ['ねこ', 'cats', '猫'], YORI, ['おおきい', 'big', '大きい'], DESU], en: 'Dogs are bigger than cats.', note: 'より goes right after the thing being beaten. おおきい stays おおきい: the より turns it into "bigger".' },
    { parts: [['きょう', 'today', '今日'], WA, ['きのう', 'yesterday', '昨日'], YORI, ['さむい', 'cold', '寒い'], DESU], en: 'Today is colder than yesterday.' },
    { parts: [['としょかん', 'library', '図書館'], WA, ['がっこう', 'school', '学校'], YORI, ['しずか', 'quiet', '静か'], DESU], en: 'The library is quieter than the school.', note: 'な-adjectives work the same way. No な here: it only appears before a noun.' },
    { parts: [WATASHI, NO, ['ペン', 'pen'], WA, MARIA, NO, ['ペン', 'pen'], YORI, ['ながい', 'long', '長い'], DESU], en: 'My pen is longer than Maria\'s pen.' },
    { parts: [WATASHI, NO, ['いぬ', 'dog', '犬'], WA, TANAKA, NO, ['いぬ', 'dog', '犬'], YORI, ['はやい', 'fast', '速い'], DESU], en: 'My dog is faster than Tanaka-san\'s dog.', note: 'The *fast* はやい, {速い|hayai|fast}. A dog is not "early". Usually.' },
    { parts: [['くじ', '9:00', '九時'], WA, ['しちじ', '7:00', '七時'], YORI, ['おそい', 'late', '遅い'], DESU], en: 'Nine o\'clock is later than seven.', note: 'おそい for time = late. The same word does "slow".' },
  ]),
  {
    pattern: [{ jp: 'A は', gloss: 'A (topic)' }, { jp: 'B より', gloss: 'than B', particle: true }, { jp: 'adjective です', gloss: 'is more …' }],
    points: [
      '*A は B より adjective です* = A is more … than B. {いぬは ねこより おおきいです|inu wa neko yori ōkii desu|dogs are bigger than cats}.',
      'The adjective never changes. No "-er", no "more": より does all the comparing.',
      'Same for な-adjectives: {としょかんは がっこうより しずかです|toshokan wa gakkō yori shizuka desu|the library is quieter than the school}.',
      'Careful with the two はやい: {早い|hayai|early} is about time, {速い|hayai|fast} is about speed. Same sound, same grammar.',
    ],
  })

const seasons = lesson('i5-season', 'vocab', 'The four seasons',
  'Japan will tell you, proudly and often, that it has four seasons. So does most of the planet. Nod, and learn their names: you will be asked which one you like best.',
  words('i5-season', 'time', [
    { id: 'haru', kana: 'はる', written: '春', meaning: 'spring', note: 'Spring: cherry blossoms, picnics under them, and the new school and work year in April. Also pollen. Lots of pollen.' },
    { id: 'natsu', kana: 'なつ', written: '夏', meaning: 'summer', note: 'Summer: あつい, humid, loud with cicadas. Festivals, fireworks, and sweating through your shirt by 8 a.m.' },
    { id: 'aki', kana: 'あき', written: '秋', meaning: 'autumn, fall', note: 'Autumn: red leaves, good food, perfect weather. Ask a Japanese person their favourite season and it is often あき.' },
    { id: 'fuyu', kana: 'ふゆ', written: '冬', meaning: 'winter', note: 'Winter: さむい, inside and out. Japanese houses are not heated so much as politely reminded about heat.' },
    { id: 'kisetsu', kana: 'きせつ', written: '季節', meaning: 'season', note: 'Season. {どの きせつが すきですか|dono kisetsu ga suki desu ka|which season do you like?} is small talk in Japan, right after the weather.' },
  ]))

const hou = lesson('i5-hou', 'grammar', 'B より A の ほうが: A is more …',
  'Flip it around: the loser first with より, then the winner with の ほうが. ほう means "side": "compared with cats, the dog side is the one I like".',
  [
    ...words('i5-hou', 'compare', [
      { id: 'hou', kana: 'ほう', written: '方', meaning: 'side; the (…er) one', note: 'Literally "side, direction". In comparisons it marks the winner: {いぬの ほうが|inu no hō ga|dogs (are the ones that)}. After a noun it always needs の.' },
    ]),
    ...sentences('i5-hou', [
      { parts: [['ねこ', 'cats', '猫'], YORI, ['いぬ', 'dogs', '犬'], HOU_NO, HOU, GA, ['すき', 'like', '好き'], DESU], en: 'I like dogs more than cats.', orders: [swap(8, [0, 1], [2, 5])], note: 'すき takes が, and so does ほう. They get along.' },
      { parts: [['ふゆ', 'winter', '冬'], YORI, ['なつ', 'summer', '夏'], HOU_NO, HOU, GA, ['たのしい', 'fun', '楽しい'], DESU], en: 'Summer is more fun than winter.', orders: [swap(8, [0, 1], [2, 5])] },
      { parts: [['くじ', '9:00', '九時'], YORI, ['しちじ', '7:00', '七時'], HOU_NO, HOU, GA, ['はやい', 'early', '早い'], DESU], en: 'Seven o\'clock is earlier than nine.', orders: [swap(8, [0, 1], [2, 5])], note: 'Time, so the *early* はやい: {早い|hayai|early}.' },
      { parts: [['どようび', 'Saturday', '土曜日'], YORI, ['にちようび', 'Sunday', '日曜日'], HOU_NO, HOU, GA, ['ひま', 'free', '暇'], DESU], en: 'I have more free time on Sunday than on Saturday.', orders: [swap(8, [0, 1], [2, 5])], note: 'Literally "compared with Saturday, the Sunday side is free".' },
      { parts: [['この', 'this'], ['みせ', 'shop', '店'], HOU_NO, HOU, GA, ['やすい', 'cheap', '安い'], DESU], en: 'This shop is cheaper.', note: 'No より part: the other shop is obvious from context. の ほうが alone still means "the cheaper one".' },
    ]),
  ],
  {
    pattern: [{ jp: 'B より', gloss: 'than B', particle: true }, { jp: 'A の ほうが', gloss: 'A (is the one)' }, { jp: 'adjective です', gloss: 'is more …' }],
    points: [
      '*B より A の ほうが adjective* = A is more … than B. {ねこより いぬの ほうが すきです|neko yori inu no hō ga suki desu|I like dogs more than cats}.',
      'A の ほうが puts the spotlight on the winner. It takes *が*, not は.',
      'The halves can swap: {いぬの ほうが ねこより すきです|inu no hō ga neko yori suki desu|I like dogs more than cats}. Same meaning, and both count.',
      'Drop the より part when the other thing is obvious: {この みせの ほうが やすいです|kono mise no hō ga yasui desu|this shop is cheaper}.',
    ],
  })

const dochira = lesson('i5-dochira', 'grammar', 'どちらが: which of the two?',
  'Asking someone to choose between two things. The question lists both with と, the answer uses the の ほうが you just learned. Or, for the indecisive, どちらも.',
  [
    ...words('i5-dochira', 'compare', [
      { id: 'dochira', kana: 'どちら', meaning: 'which (of two)?', note: 'Which one, out of *two*. For three or more, use {どれ|dore|which one?} or {なに|nani|what}. With friends it shrinks to {どっち|dotchi|which (casual)}.' },
      { id: 'dochiramo', kana: 'どちらも', meaning: 'both', note: 'Both: {どちらも すきです|dochira mo suki desu|I like both}. With a negative it flips to "neither": {どちらも すきじゃありません|dochira mo suki ja arimasen|I like neither}. The diplomat\'s answer, either way.' },
    ]),
    ...sentences('i5-dochira', [
      { parts: [['コーヒー', 'coffee'], TO, ['おちゃ', 'tea', 'お茶'], or(TO, 'で'), DOCHIRA, GA, ['すき', 'like', '好き'], DESU, KA], en: 'Which do you like better, coffee or tea?', note: 'A と B と どちらが. The second と sounds odd to English ears, but it belongs there.' },
      { parts: [['コーヒー', 'coffee'], YORI, ['おちゃ', 'tea', 'お茶'], HOU_NO, HOU, GA, ['すき', 'like', '好き'], DESU], en: 'I like tea better than coffee.', orders: [swap(8, [0, 1], [2, 5])], note: 'The answer only needs {おちゃの ほうが すきです|ocha no hō ga suki desu|I like tea better}. The より part is a bonus.' },
      { parts: [['えき', 'station', '駅'], TO, ['としょかん', 'library', '図書館'], or(TO, 'で'), DOCHIRA, GA, ['ちかい', 'close', '近い'], DESU, KA], en: 'Which is closer, the station or the library?' },
      { parts: [DOCHIRAMO, ['とおい', 'far', '遠い'], DESU], en: 'They\'re both far.', note: 'Not the answer anyone wanted. どちらも + adjective = both are ….' },
      { parts: [['なつ', 'summer', '夏'], TO, ['ふゆ', 'winter', '冬'], or(TO, 'で'), DOCHIRA, GA, ['すき', 'like', '好き'], DESU, KA], en: 'Which do you like better, summer or winter?' },
      { parts: [DOCHIRAMO, ['すき', 'like', '好き'], DESU], en: 'I like both.' },
    ]),
  ],
  {
    pattern: [{ jp: 'A と B と', gloss: 'A and B' }, { jp: 'どちらが', gloss: 'which one' }, { jp: 'adjective ですか', gloss: 'is more …?' }],
    points: [
      'Ask with *A と B と どちらが adjective ですか*: {コーヒーと おちゃと どちらが すきですか|kōhī to ocha to dochira ga suki desu ka|which do you like better, coffee or tea?}.',
      'A question word takes *が*, never は: どちら*が*.',
      'Answer with *A の ほうが*: {おちゃの ほうが すきです|ocha no hō ga suki desu|I like tea better}. For two things, never いちばん: that is for groups (next lesson).',
      'Can\'t choose? {どちらも|dochira mo|both}: {どちらも すきです|dochira mo suki desu|I like both}.',
    ],
  })

const ichiban = lesson('i5-ichiban', 'grammar', 'いちばん: the most',
  'More than two things? Then nobody is "more", somebody is "the most". Draw a circle around the group with の なかで, ask with a question word, and crown the winner with いちばん.',
  [
    ...words('i5-ichiban', 'degree', [
      { id: 'ichiban', kana: 'いちばん', written: '一番', meaning: 'the most; number one', note: 'Literally "number one": {いちばん すき|ichiban suki|like the most}, {いちばん やすい|ichiban yasui|the cheapest}. It goes right before the adjective. No "-est" needed.' },
    ]),
    ...sentences('i5-ichiban', [
      { parts: [['スポーツ', 'sports'], NO, NAKA, or(DE, 'の'), ['なに', 'what', '何'], GA, ICHIBAN, ['すき', 'like', '好き'], DESU, KA], en: 'Of all sports, which do you like best?', note: 'Sports are a *kind* of thing, so the question word is なに.' },
      { parts: [WATASHI, WA, ['サッカー', 'soccer'], GA, ICHIBAN, ['すき', 'like', '好き'], DESU], en: 'I like soccer best.', note: 'The question had なにが, so the answer has サッカーが.' },
      { parts: [['かぞく', 'family', '家族'], NO, NAKA, or(DE, 'の'), ['だれ', 'who', '誰'], GA, ICHIBAN, ['げんき', 'energetic', '元気'], DESU, KA], en: 'Who\'s the most energetic in your family?', note: 'People, so だれ.' },
      { parts: [['いもうと', 'younger sister', '妹'], DESU], en: 'It\'s my younger sister.', note: 'The short answer. Nobody repeats the whole question back. Except in textbooks.' },
      { parts: [['この', 'this'], NAKA, or(DE, 'の'), ['どれ', 'which one'], GA, ICHIBAN, ['やすい', 'cheap', '安い'], DESU, KA], en: 'Which of these is the cheapest?', note: '{このなかで|kono naka de|among these}: things right in front of you, so どれ.' },
      { parts: [['これ', 'this one'], GA, ICHIBAN, ['やすい', 'cheap', '安い'], DESU], en: 'This one is the cheapest.' },
    ]),
  ],
  {
    pattern: [{ jp: 'X の なかで', gloss: 'among X' }, { jp: 'なに / だれ / どれ が', gloss: 'what / who / which' }, { jp: 'いちばん adjective ですか', gloss: 'is the most …?' }],
    points: [
      '*X の なかで … が いちばん adjective ですか* = among X, what is the most …? {スポーツの なかで なにが いちばん すきですか|supōtsu no naka de nani ga ichiban suki desu ka|of all sports, which do you like best?}.',
      'Pick the question word: {なに|nani|what} for kinds of things, {だれ|dare|who} for people, {どこ|doko|where} for places, {どれ|dore|which one?} for things right in front of you.',
      'Answer with が: {サッカーが いちばん すきです|sakkā ga ichiban suki desu|I like soccer best}.',
      'Places can skip なか: {にほんで どこが いちばん すきですか|nihon de doko ga ichiban suki desu ka|where in Japan do you like best?}.',
    ],
  })

const kanji = kanjiFor('i5-kanji')
const kanjiLesson = lesson('i5-kanji', 'kanji', 'Kanji: long, many, few, early, near, far',
  'Six kanji for this unit\'s adjectives: two opposite pairs ({多い|ōi|many} and {少ない|sukunai|few}, {近い|chikai|near} and {遠い|tōi|far}), plus {長い|nagai|long} and {早い|hayai|early}. As always, the kana after the kanji carries the grammar.',
  [
    kanji('長', 'long', [{ kana: 'なが', where: 'in {長い|nagai|long}' }],
      [{ written: '長い', kana: 'ながい', meaning: 'long' }],
      'An old man with hair so long it flows all the way down to the ground. He has been waiting for Sensei to finish explaining. Long.'),
    kanji('多', 'many', [{ kana: 'おお', where: 'in {多い|ōi|many}' }],
      [{ written: '多い', kana: 'おおい', meaning: 'many, a lot' }],
      'Two evenings ({夕|yū|evening}) stacked on top of each other. Evening after evening after evening: many of them.'),
    kanji('少', 'few, a little', [{ kana: 'すく', where: 'in {少ない|sukunai|few}' }],
      [{ written: '少ない', kana: 'すくない', meaning: 'few, not much' }],
      'Small ({小|chiisai|small}) with a stroke sweeping a piece away underneath. Small to begin with, and now there is even less. Few.'),
    kanji('早', 'early', [{ kana: 'はや', where: 'in {早い|hayai|early}' }],
      [{ written: '早い', kana: 'はやい', meaning: 'early' }],
      'The sun ({日|hi|sun}) only just above a plant: very early morning. The *fast* はやい has its own kanji, {速い|hayai|fast}. Do not mix them up; the dawn is not in a hurry.'),
    kanji('近', 'near', [{ kana: 'ちか', where: 'in {近い|chikai|near} and {近く|chikaku|nearby}' }],
      [{ written: '近い', kana: 'ちかい', meaning: 'near, close' }, { written: '近く', kana: 'ちかく', meaning: 'near; nearby' }],
      'The "road" shape along the bottom left (the same one as in {週|shū|week}), with an axe ({斤|kin|axe}) on it: the axe is just a short walk down the road. Near.'),
    kanji('遠', 'far', [{ kana: 'とお', where: 'in {遠い|tōi|far}' }],
      [{ written: '遠い', kana: 'とおい', meaning: 'far' }],
      'The same "road" shape, carrying a person in a long, heavy robe. Walking anywhere dressed like that, every place is far.'),
  ])

const shop = lesson('i5-shop', 'grammar', 'Put it together: choosing an umbrella',
  'Maria needs an umbrella. The shop has two, one clerk, and a pricing strategy. Watch her compare, ask, and choose like a local.',
  [
    ...words('i5-shop', 'degree', [
      { id: 'motto', kana: 'もっと', meaning: 'more, even more', note: 'More, even more: {もっと やすい|motto yasui|cheaper (still)}. The word for when what is in front of you is not quite enough. Sensei uses it when correcting homework.' },
    ]),
    ...sentences('i5-shop', [
      { parts: [['すみません、', 'excuse me,'], ['この', 'this'], KASA, TO, ['あの', 'that … over there'], KASA, or(TO, 'で'), DOCHIRA, GA, ['ながい', 'long', '長い'], DESU, KA], en: 'Excuse me, which is longer, this umbrella or that one over there?' },
      { parts: [['あの', 'that … over there'], KASA, HOU_NO, HOU, GA, ['ながい', 'long', '長い'], DESU], en: 'The one over there is longer.' },
      { parts: [['あの', 'that … over there'], KASA, WA, ['この', 'this'], KASA, YORI, ['たかい', 'expensive', '高い'], DESU, KA], en: 'Is that one more expensive than this one?' },
      { parts: [['はい、', 'yes,'], ICHIBAN, ['たかい', 'expensive', '高い'], KASA, DESU], en: 'Yes, it\'s our most expensive umbrella.', note: 'いちばん + adjective + noun: "the most expensive umbrella". The clerk says it proudly.' },
      { parts: [['もっと', 'more'], ['やすい', 'cheap', '安い'], KASA, WA, ['あります', 'there is'], KA], en: 'Do you have a cheaper umbrella?', note: 'もっと やすい = "even cheaper". The polite way to say "too expensive".' },
      { parts: [['この', 'this'], KASA, GA, ICHIBAN, ['やすい', 'cheap', '安い'], DESU], en: 'This umbrella is the cheapest.', note: 'It is also the shortest. You get what you pay for.' },
      { parts: [['それ', 'that one'], WO, ['ください', 'please']], en: 'That one, please.', note: 'The clerk is holding it, so it is それ (near you), not これ.' },
    ]),
  ],
  {
    pattern: [{ jp: 'A と B と どちらが', gloss: 'which, A or B?' }, { jp: 'A の ほうが', gloss: 'A is more' }, { jp: 'いちばん', gloss: 'the most' }],
    points: [
      'Two things: ask with {どちらが|dochira ga|which one}, answer with {の ほうが|no hō ga|the … one}.',
      'Check a price against another with より: {この かさより たかいですか|kono kasa yori takai desu ka|is it more expensive than this one?}.',
      'Not cheap enough? {もっと やすい かさは ありますか|motto yasui kasa wa arimasu ka|do you have a cheaper umbrella?}. Then {それを ください|sore o kudasai|that one, please}.',
    ],
    dialogue: [['Clerk', 'w:irasshaimase'], ['Maria', 's:i5-shop-1'], ['Clerk', 's:i5-shop-2'], ['Maria', 's:i5-shop-3'], ['Clerk', 's:i5-shop-4'], ['Maria', 's:i5-shop-5'], ['Clerk', 's:i5-shop-6'], ['Maria', 's:i5-shop-7']],
  })

export const INTER5: Unit = {
  id: 'i5',
  level: 'intermediate',
  n: 5,
  title: 'Comparisons',
  canDo: 'compare two things, ask which one is more …, and pick the best of a group',
  jp: '比較',
  romaji: 'hikaku',
  meaning: 'comparison',
  blurb: 'Saying more, the most, and both: A は B より (more than), B より A の ほうが, A と B と どちらが…? with どちらも, 〜の なかで … が いちばん (the most), new adjectives (long / short, many / few, near / far, early / fast / slow), the four seasons, and six kanji: 長 多 少 早 近 遠.',
  lessons: [adj, yori, seasons, hou, dochira, ichiban, kanjiLesson, shop],
  test: { size: 20, pass: 0.8 },
}
