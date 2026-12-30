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

// ---------- N4 vocabulary ----------

const colors = lesson('i5-v1', 'vocab', 'Words: colours, bright and dark',
  'You can compare sizes and prices. Now compare colours, which is what people actually do in shops. Most colours are い-adjectives, a few are plain nouns, and one of them is also green. Japanese has its reasons.',
  words('i5-v1', 'color', [
    { id: 'shiroi', kana: 'しろい', written: '白い', meaning: 'white', note: 'White. An い-adjective: {しろい シャツ|shiroi shatsu|a white shirt}. Drop the い and you get the noun {しろ|shiro|white (the colour)}. Same trick for the next three.' },
    { id: 'kuroi', kana: 'くろい', written: '黒い', meaning: 'black', note: 'Black: {くろい かばん|kuroi kaban|a black bag}. The noun is {くろ|kuro|black}. The colour of every suit at every Japanese job interview.' },
    { id: 'akai', kana: 'あかい', written: '赤い', meaning: 'red', note: 'Red: {あかい はな|akai hana|a red flower}. The noun is {あか|aka|red}. Sensei\'s pen, when marking homework, is always あかい.' },
    { id: 'aoi', kana: 'あおい', written: '青い', meaning: 'blue', note: 'Blue: {あおい そら|aoi sora|a blue sky}. Also the green of traffic lights and fresh leaves. Japanese calls a green light {あお|ao|blue}. Do not argue at the crossing.' },
    { id: 'kiiroi', kana: 'きいろい', written: '黄色い', meaning: 'yellow', note: 'Yellow. Unlike the last four, it keeps the word for colour inside: き + {いろ|iro|colour} + い. The noun is {きいろ|kiiro|yellow}.' },
    { id: 'chairo', kana: 'ちゃいろ', written: '茶色', meaning: 'brown', note: 'Brown, literally "tea colour": {ちゃ|cha|tea} + {いろ|iro|colour}. A noun, so it takes の: {ちゃいろの くつ|chairo no kutsu|brown shoes}. You will also hear {ちゃいろい|chairoi|brown}.' },
    { id: 'midori', kana: 'みどり', written: '緑', meaning: 'green', note: 'Green. A noun only, no い version: {みどりの シャツ|midori no shatsu|a green shirt}. Leaves and traffic lights still get called あおい. Consistency is not on the menu.' },
    { id: 'iro', kana: 'いろ', written: '色', meaning: 'colour', note: 'Colour. Ask {なにいろですか|nani iro desu ka|what colour is it?}. It is hiding inside {きいろ|kiiro|yellow} and {ちゃいろ|chairo|brown}, so you already met it twice.' },
    { id: 'akarui', kana: 'あかるい', written: '明るい', meaning: 'bright, light', note: 'Bright, light: a room, a colour, a sky. Also a person: {あかるい ひと|akarui hito|a cheerful person}. An い-adjective. Not to be confused with {あかい|akai|red}, one syllable shorter.' },
    { id: 'kurai', kana: 'くらい', written: '暗い', meaning: 'dark', note: 'Dark: {へやが くらい|heya ga kurai|the room is dark}. A person who is くらい is gloomy. An い-adjective, and the exact opposite of あかるい.' },
  ]))

const weight = lesson('i5-v2', 'vocab', 'Words: heavy, light, wide, narrow',
  'More opposite pairs, because comparing needs two ends. Heavy and light, wide and narrow, strong and weak, thick and thin. Learn them in pairs and you get two words for the price of one.',
  words('i5-v2', 'adjective', [
    { id: 'omoi', kana: 'おもい', written: '重い', meaning: 'heavy', note: 'Heavy: {おもい かばん|omoi kaban|a heavy bag}. Also serious, for illness or problems. An い-adjective.' },
    { id: 'karui', kana: 'かるい', written: '軽い', meaning: 'light (not heavy)', note: 'Light in *weight*: {かるい パソコン|karui pasokon|a light laptop}. Light as in bright is {あかるい|akarui|bright}. Weight or lamp: decide before you speak.' },
    { id: 'hiroi', kana: 'ひろい', written: '広い', meaning: 'spacious, wide', note: 'Spacious, wide: a room, a road, a park. {ひろい へや|hiroi heya|a spacious room} is what every Tokyo apartment ad promises. Promises.' },
    { id: 'semai', kana: 'せまい', written: '狭い', meaning: 'cramped, narrow', note: 'Cramped, narrow. The opposite of ひろい, and the reality of most Tokyo apartments. For "small" in size, it is still {ちいさい|chiisai|small}; せまい is about space to move.' },
    { id: 'tsuyoi', kana: 'つよい', written: '強い', meaning: 'strong', note: 'Strong: a person, a team, wind, coffee. {かぜが つよい|kaze ga tsuyoi|the wind is strong}. An い-adjective.' },
    { id: 'yowai', kana: 'よわい', written: '弱い', meaning: 'weak', note: 'Weak. Also "bad with": {さけに よわい|sake ni yowai|can\'t hold my drink}. Sensei is よわい against good homework. It is so rare.' },
    { id: 'futoi', kana: 'ふとい', written: '太い', meaning: 'thick (lines, legs)', note: 'Thick, for long things: a pen, a line, a tree, an arm. Do *not* call a person ふとい. For that there is the verb {ふとる|futoru|gain weight}, and also a reason to stay quiet.' },
    { id: 'hosoi', kana: 'ほそい', written: '細い', meaning: 'thin, slender', note: 'Thin, slender: a road, a pen, legs. The opposite of ふとい. It is a compliment for people, which ふとい is very much not.' },
    { id: 'hikui', kana: 'ひくい', written: '低い', meaning: 'low; short (height)', note: 'Low, and short in *height*: {せが ひくい|se ga hikui|short (person)}. The opposite of {たかい|takai|tall, high}. Short in length was {みじかい|mijikai|short}.' },
    { id: 'marui', kana: 'まるい', written: '丸い', meaning: 'round', note: 'Round: {まるい テーブル|marui tēburu|a round table}. Japanese draws a circle, {まる|maru|circle}, for "correct". You will want many of those.' },
    { id: 'fukai', kana: 'ふかい', written: '深い', meaning: 'deep', note: 'Deep: the sea, a river, a question. {ふかい うみ|fukai umi|a deep sea}. An い-adjective.' },
    { id: 'asai', kana: 'あさい', written: '浅い', meaning: 'shallow', note: 'Shallow, the opposite of ふかい: {あさい かわ|asai kawa|a shallow river}. Not the same as {あさ|asa|morning}, though both are better with your eyes open.' },
    { id: 'joubu', kana: 'じょうぶ', written: '丈夫', meaning: 'sturdy, durable', note: 'Sturdy, tough, built to last: {じょうぶな かばん|jōbu na kaban|a sturdy bag}. Also healthy, for people. A な-adjective, and the back half of {だいじょうぶ|daijōbu|all right}.' },
  ]))

const judge = lesson('i5-v3', 'vocab', 'Words: bad, right, dangerous, busy',
  'Adjectives for judging things, and people. Bad, right, dangerous, dirty, and two kinds of gentle. Also busy, which is what everyone in Japan says they are, and young, which is what everyone says they used to be.',
  words('i5-v3', 'adjective', [
    { id: 'warui', kana: 'わるい', written: '悪い', meaning: 'bad', note: 'Bad, the opposite of {いい|ii|good}. Past {わるかった|warukatta|was bad}. {わるいけど|warui kedo|sorry, but…} opens many a favour.' },
    { id: 'tadashii', kana: 'ただしい', written: '正しい', meaning: 'correct, right', note: 'Correct, right: {ただしい こたえ|tadashii kotae|the right answer}. An い-adjective. Sensei is always ただしい. It is in the contract.' },
    { id: 'abunai', kana: 'あぶない', written: '危ない', meaning: 'dangerous', note: 'Dangerous. Shouted alone, {あぶない！|abunai|look out!} means move *now*. It ends in ない but is not a negative, like {すくない|sukunai|few}.' },
    { id: 'isogashii', kana: 'いそがしい', written: '忙しい', meaning: 'busy (no free time)', note: 'Busy, for *people*: {しごとが いそがしい|shigoto ga isogashii|work keeps me busy}. The opposite of {ひま|hima|free}. A busy *street* is {にぎやか|nigiyaka|lively} instead.' },
    { id: 'wakai', kana: 'わかい', written: '若い', meaning: 'young', note: 'Young, for people and animals. A young *thing* is {あたらしい|atarashii|new}. And it is an adjective: "young people" is {わかい ひと|wakai hito|young people}.' },
    { id: 'yasashii', kana: 'やさしい', written: '優しい', meaning: 'gentle, kind-hearted', note: 'Gentle, kind-hearted: a warm personality. {しんせつ|shinsetsu|kind, helpful} is about what you *do*; やさしい is who you *are*. The next card sounds exactly the same.' },
    { id: 'yasashii-easy', kana: 'やさしい', written: '易しい', meaning: 'easy (not difficult)', note: 'Easy, the opposite of {むずかしい|muzukashii|difficult}: {やさしい しけん|yasashii shiken|an easy test}. Same sound as the gentle one, different kanji. Sensei\'s tests are neither.' },
    { id: 'daijoubu', kana: 'だいじょうぶ', written: '大丈夫', meaning: 'all right, OK', note: 'All right, OK, no problem. {だいじょうぶですか|daijōbu desu ka|are you OK?}, {だいじょうぶです|daijōbu desu|I\'m fine}. Also a polite "no thanks". Context, as ever.' },
    { id: 'kitanai', kana: 'きたない', written: '汚い', meaning: 'dirty', note: 'Dirty, messy, the opposite of {きれい|kirei|clean}. {へやが きたない|heya ga kitanai|the room is a mess}. Also: unfair. Like cheating at cards.' },
  ]))

const looks = lesson('i5-v4', 'vocab', 'Words: cute, cool, awful, strange',
  'Adjectives for your first impression of things, and people. Cute and cool on one side; awful, noisy and boring on the other. Plus two kinds of strange, for everything in between. Japan will give you chances to use all of them.',
  words('i5-v4', 'adjective', [
    { id: 'kawaii', kana: 'かわいい', meaning: 'cute', note: 'Cute: puppies, babies, stationery, mascots, possibly entire cities. Japan\'s most used adjective, and written in kana.' },
    { id: 'kakkoii', kana: 'かっこいい', meaning: 'cool, good-looking', note: 'Cool, stylish, good-looking: a car, a jacket, a person. Note the small っ: かっ-こ-いい. Like いい, its past is {かっこよかった|kakkoyokatta|was cool}.' },
    { id: 'hidoi', kana: 'ひどい', meaning: 'terrible, awful', note: 'Terrible, awful, cruel: {ひどい あめ|hidoi ame|terrible rain}. Said alone, {ひどい！|hidoi|that\'s so mean!} is what friends shout when you eat the last piece of cake.' },
    { id: 'urusai', kana: 'うるさい', meaning: 'noisy; annoying', note: 'Noisy, and annoying: the opposite of {しずか|shizuka|quiet}. Said to a person, {うるさい！|urusai|shut up!} is rude. Say it about the trains instead.' },
    { id: 'hen', kana: 'へん', written: '変', meaning: 'strange, odd', note: 'Strange, odd, weird. A な-adjective: {へんな ひと|hen na hito|a strange person}. Careful: it is not a compliment, whatever your friends say.' },
    { id: 'tsumaranai', kana: 'つまらない', meaning: 'boring', note: 'Boring, dull: the opposite of {おもしろい|omoshiroi|interesting}. It ends in ない and looks like a negative. It is just a regular い-adjective in disguise.' },
    { id: 'okashii', kana: 'おかしい', meaning: 'funny; strange', note: 'Funny, and strange, as in "something is off": {この パソコン、おかしい|kono pasokon, okashii|this computer is acting weird}. An い-adjective. Usually written in kana.' },
    { id: 'utsukushii', kana: 'うつくしい', written: '美しい', meaning: 'beautiful', note: 'Beautiful, a little more formal than {きれい|kirei|pretty}: scenery, music, a poem. An い-adjective.' },
    { id: 'subarashii', kana: 'すばらしい', written: '素晴らしい', meaning: 'wonderful, superb', note: 'Wonderful, superb: {すばらしい けしき|subarashii keshiki|wonderful scenery}. Sensei has never said it about your homework. Yet.' },
    { id: 'mezurashii', kana: 'めずらしい', written: '珍しい', meaning: 'rare, unusual', note: 'Rare, unusual: {めずらしい どうぶつ|mezurashii dōbutsu|a rare animal}. You doing homework on time: めずらしい.' },
    { id: 'iya', kana: 'いや', written: '嫌', meaning: 'unpleasant, disagreeable', note: 'Unpleasant, something you would rather not: {いやな てんき|iya na tenki|nasty weather}. A な-adjective. Alone, {いや！|iya|no way!} is a firm refusal.' },
  ]))

const taste = lesson('i5-v5', 'vocab', 'Words: sweet, spicy, hot, cold',
  'Food and weather, described properly at last. Japanese is fussy about *what kind* of hot and cold: the air, your soup, and your curry all get different words. Your mouth will thank you for keeping them apart.',
  words('i5-v5', 'adjective', [
    { id: 'umai', kana: 'うまい', meaning: 'tasty; skilful', note: 'Tasty, a casual {おいしい|oishii|tasty} that men use a lot: {うまい！|umai|delicious!}. Also skilful, like {じょうず|jōzu|good at}. Usually written in kana.' },
    { id: 'mazui', kana: 'まずい', meaning: 'tastes bad', note: 'Tastes bad: the opposite of {おいしい|oishii|tasty}. Never say it to the cook. Also means "uh-oh": {まずい！|mazui|this is bad!}, when you see your test score.' },
    { id: 'amai', kana: 'あまい', written: '甘い', meaning: 'sweet', note: 'Sweet: cake, fruit, and people who go easy on you. Sensei is not あまい. You have noticed.' },
    { id: 'karai', kana: 'からい', written: '辛い', meaning: 'spicy, hot (taste)', note: 'Spicy, hot in the mouth: {からい カレー|karai karē|spicy curry}. Some people use it for salty too. Not the hot of soup: that is {あつい|atsui|hot to the touch}.' },
    { id: 'nigai', kana: 'にがい', written: '苦い', meaning: 'bitter', note: 'Bitter: black coffee, green tea, some medicine. An い-adjective. Also a bitter memory, like your first kanji test.' },
    { id: 'atsui-hot', kana: 'あつい', written: '熱い', meaning: 'hot to the touch', note: 'Hot to the touch: soup, a bath, tea. Weather hot is {暑い|atsui|hot (weather)}: same sound, different kanji. Say it to your ramen, not to the sky.' },
    { id: 'tsumetai', kana: 'つめたい', written: '冷たい', meaning: 'cold to the touch', note: 'Cold to the touch: a drink, water, hands. Cold *weather* is {さむい|samui|cold}. A つめたい person is cold-hearted, so careful who you say it to.' },
    { id: 'atatakai', kana: 'あたたかい', written: '暖かい', meaning: 'warm', note: 'Warm: a spring day, a room. For warm *things* like soup it is written {温かい|atatakai|warm}, same sound. Friends often squash it to {あったかい|attakai|warm (casual)}.' },
    { id: 'suzushii', kana: 'すずしい', written: '涼しい', meaning: 'cool (weather)', note: 'Pleasantly cool, for weather and air: an autumn evening, a breeze. A cool *drink* is つめたい. A cool *person* is a word Sensei does not know.' },
    { id: 'yawarakai', kana: 'やわらかい', written: '柔らかい', meaning: 'soft', note: 'Soft: bread, a bed, meat that melts. An い-adjective, and a long one. Take it slowly: や-わ-ら-か-い.' },
    { id: 'katai', kana: 'かたい', written: '硬い', meaning: 'hard (not soft)', note: 'Hard, firm, tough: stale bread, a stone, a chewy steak. Also written {固い|katai|hard}. The opposite of やわらかい.' },
  ]))

const face = lesson('i5-v6', 'vocab', 'Words: head and face',
  'Your body, top end first. Useful for the doctor, for describing people, and for the classic Japanese children\'s song where you touch each part. Sensei will not be singing it.',
  words('i5-v6', 'body', [
    { id: 'karada', kana: 'からだ', written: '体', meaning: 'body', note: 'Body, and health in general: {からだに いい|karada ni ii|good for you}. Vegetables are からだに いい. Sensei\'s snacks are not.' },
    { id: 'atama', kana: 'あたま', written: '頭', meaning: 'head', note: 'Head. {あたまが いい|atama ga ii|clever} is literally "head is good". {あたまが いたい|atama ga itai|I have a headache}: head hurts.' },
    { id: 'kao', kana: 'かお', written: '顔', meaning: 'face', note: 'Face. {かおを あらう|kao o arau|wash your face}. Short word, used constantly.' },
    { id: 'me', kana: 'め', written: '目', meaning: 'eye', note: 'Eye. One sound, one kana. {めが いい|me ga ii|good eyesight}. Also {めが わるい|me ga warui|bad eyesight}, not "evil eyes".' },
    { id: 'mimi', kana: 'みみ', written: '耳', meaning: 'ear', note: 'Ear. {みみが いい|mimi ga ii|good hearing}. Sensei\'s みみ are excellent. Whispering in class is a mistake.' },
    { id: 'hana-nose', kana: 'はな', written: '鼻', meaning: 'nose', note: 'Nose. Same sound as {はな|hana|flower}, different kanji. In spring the flowers make the nose run. Japanese saw that coming.' },
    { id: 'kuchi', kana: 'くち', written: '口', meaning: 'mouth', note: 'Mouth. It is also hiding in entrances: {いりぐち|iriguchi|entrance} is the "go-in mouth". The building eats you.' },
    { id: 'ha-tooth', kana: 'は', written: '歯', meaning: 'tooth', note: 'Tooth, teeth. One kana: {はを みがく|ha o migaku|brush your teeth}. The particle は sounds "wa"; this one really is "ha".' },
    { id: 'kami-hair', kana: 'かみ', written: '髪', meaning: 'hair (on the head)', note: 'Hair on your head: {かみが ながい|kami ga nagai|has long hair}. Same sound as {かみ|kami|paper}. Also {かみのけ|kami no ke|hair}, the full version.' },
    { id: 'koe', kana: 'こえ', written: '声', meaning: 'voice', note: 'Voice, of a person or an animal: {こえが おおきい|koe ga ōkii|loud voice}. A machine\'s noise is {おと|oto|sound} instead.' },
    { id: 'kubi', kana: 'くび', written: '首', meaning: 'neck', note: 'Neck. Also slang for getting fired, which is grim, so stick to the neck for now.' },
  ]))

const body = lesson('i5-v7', 'vocab', 'Words: hands, feet, and aches',
  'The rest of you, down to your toes. Then the words for when parts of it hurt, when all of it wants to sleep, and when it changes size. The doctor will ask. Be ready.',
  [
    ...words('i5-v7', 'body', [
      { id: 'te', kana: 'て', written: '手', meaning: 'hand', note: 'Hand. One kana. You know it already from {てがみ|tegami|letter} (a hand-paper) and {じょうず|jōzu|good at} (an upper hand).' },
      { id: 'yubi', kana: 'ゆび', written: '指', meaning: 'finger', note: 'Finger. Toes are {あしの ゆび|ashi no yubi|toes}, "foot fingers". Pointing at people with your ゆび is rude in Japan. Point with your whole hand, like a tour guide.' },
      { id: 'ashi', kana: 'あし', written: '足', meaning: 'foot, leg', note: 'Foot *and* leg: Japanese does not fuss about where one ends. {あしが ながい|ashi ga nagai|has long legs}.' },
      { id: 'onaka', kana: 'おなか', written: 'お腹', meaning: 'stomach, belly', note: 'Stomach, belly. {おなかが すいた|onaka ga suita|I\'m hungry} is literally "the stomach got empty". Said often, especially near lunch.' },
      { id: 'senaka', kana: 'せなか', written: '背中', meaning: 'back (of the body)', note: 'Your back: {せなかが いたい|senaka ga itai|my back hurts}. Not the back of a building, that is {うしろ|ushiro|behind}.' },
      { id: 'nodo', kana: 'のど', meaning: 'throat', note: 'Throat. {のどが いたい|nodo ga itai|I have a sore throat}, and {のどが かわいた|nodo ga kawaita|I\'m thirsty}: the throat got dry. Usually written in kana.' },
      { id: 'se', kana: 'せ', written: '背', meaning: 'height (of a person)', note: 'Height, how tall someone is: {せが たかい|se ga takai|tall}, {せが ひくい|se ga hikui|short}. Also heard as {せい|sei|height}. Same kanji as {せなか|senaka|back}: height is measured along your back.' },
    ]),
    ...words('i5-v7', 'adjective', [
      { id: 'itai', kana: 'いたい', written: '痛い', meaning: 'painful, sore', note: 'Painful, sore. The body part takes が: {あたまが いたい|atama ga itai|I have a headache}. Shouted alone, {いたい！|itai|ouch!}.' },
      { id: 'nemui', kana: 'ねむい', written: '眠い', meaning: 'sleepy', note: 'Sleepy. {ねむいです|nemui desu|I\'m sleepy}, said at 3 p.m. in every office in Japan. An い-adjective, related to {ねる|neru|sleep}, which sounds like the cure.' },
    ]),
    ...words('i5-v7', 'dictform', [
      { id: 'futoru', kana: 'ふとる', written: '太る', meaning: 'gain weight', note: 'Gain weight. An う-verb in disguise: {ふとります|futorimasu|gain weight}. "He is fat" is {ふとっています|futotte imasu|is overweight}. Use with care, or never.' },
      { id: 'yaseru', kana: 'やせる', meaning: 'lose weight', note: 'Lose weight. A る-verb: {やせます|yasemasu|lose weight}. "She is slim" is {やせています|yasete imasu|is slim}. Usually written in kana.' },
    ]),
  ])

const same = lesson('i5-v8', 'vocab', 'Words: same, different, by far',
  'The last words for comparing: same, different, other, enough, and "by far" for when より is not dramatic enough. Plus hurrying, because the unit test is coming.',
  [
    ...words('i5-v8', 'compare', [
      { id: 'onaji', kana: 'おなじ', written: '同じ', meaning: 'same', note: 'Same. It breaks the rules: no な, no の before a noun. {おなじ クラス|onaji kurasu|the same class}. "Same as X" is {X と おなじ|X to onaji|the same as X}.' },
      { id: 'betsu', kana: 'べつ', written: '別', meaning: 'separate, different', note: 'Separate, a different one: {べつの みせ|betsu no mise|another shop}. Takes の before nouns. Asking to pay {べつべつ|betsubetsu|separately} at a restaurant is perfectly normal.' },
      { id: 'hoka', kana: 'ほか', written: '他', meaning: 'other, else', note: 'Other, else: {ほかの いろは ありますか|hoka no iro wa arimasu ka|do you have it in other colours?}. Takes の. Shops hear this all day.' },
    ]),
    ...words('i5-v8', 'dictform', [
      { id: 'chigau', kana: 'ちがう', written: '違う', meaning: 'differ; be wrong', note: 'Differ, be different, and be wrong. An う-verb: {ちがいます|chigaimasu|that\'s wrong}, the polite "no, that\'s not it". Sensei says it often. Lovingly.' },
      { id: 'kuraberu', kana: 'くらべる', written: '比べる', meaning: 'compare', note: 'Compare. A る-verb: {くらべます|kurabemasu|compare}. The whole unit, in one verb. "Compared with X" is {X と くらべて|X to kurabete|compared with X}.' },
      { id: 'isogu', kana: 'いそぐ', written: '急ぐ', meaning: 'hurry', note: 'Hurry. An う-verb: {いそぎます|isogimasu|hurry}, て-form {いそいで|isoide|hurry up}. Shout that at a friend who is late.' },
      { id: 'tariru', kana: 'たりる', written: '足りる', meaning: 'be enough', note: 'Be enough. A る-verb: {たります|tarimasu|be enough}. More useful in the negative: {おかねが たりない|okane ga tarinai|I don\'t have enough money}. A classic.' },
    ]),
    ...words('i5-v8', 'degree', [
      { id: 'zutto', kana: 'ずっと', meaning: 'by far; all along', note: 'With より: by far, much more. {でんしゃより ずっと はやい|densha yori zutto hayai|much faster than the train}. On its own, all along: {ずっと まった|zutto matta|I waited the whole time}.' },
      { id: 'zenzen', kana: 'ぜんぜん', meaning: 'not at all (with a negative)', note: 'Not at all, with a negative: {ぜんぜん わからない|zenzen wakaranai|I don\'t get it at all}. Stronger than {あまり|amari|not very}. Usually written in kana.' },
    ]),
    ...words('i5-v8', 'adverb', [
      { id: 'kyuuni', kana: 'きゅうに', written: '急に', meaning: 'suddenly', note: 'Suddenly: {きゅうに あめが ふって きた|kyū ni ame ga futte kita|it suddenly started to rain}. Same kanji as {いそぐ|isogu|hurry}. Things happening suddenly are in a hurry.' },
    ]),
  ])

// ---------- N4 kanji ----------

const kj2 = kanjiFor('i5-kj2')
const colorKanji = lesson('i5-kj2', 'kanji', 'Kanji: colours',
  'Five kanji for colour. The four basic colours are い-adjectives, so the kanji gives the colour and the い does the grammar: {白い|shiroi|white}. Drop the い and the kanji alone is the noun.',
  [
    kj2('白', 'white', [{ kana: 'しろ', where: 'in {白い|shiroi|white}' }],
      [{ written: '白い', kana: 'しろい', meaning: 'white' }],
      'The sun ({日|hi|sun}) with one ray of light shooting off the top. Pure light, nothing else in it: white.'),
    kj2('黒', 'black', [{ kana: 'くろ', where: 'in {黒い|kuroi|black}' }],
      [{ written: '黒い', kana: 'くろい', meaning: 'black' }],
      'A rice field ({田|ta|rice field}) on top of the earth ({土|tsuchi|earth}), with four little flames underneath. A field burned down to soot: black.'),
    kj2('赤', 'red', [{ kana: 'あか', where: 'in {赤い|akai|red}' }],
      [{ written: '赤い', kana: 'あかい', meaning: 'red' }],
      'Earth ({土|tsuchi|earth}) on top, and underneath it flames spreading out to both sides. The ground glowing red-hot.'),
    kj2('青', 'blue', [{ kana: 'あお', where: 'in {青い|aoi|blue}' }],
      [{ written: '青い', kana: 'あおい', meaning: 'blue' }],
      'Fresh sprouts on top, the moon ({月|tsuki|moon}) below. Young leaves under moonlight look blue-green, and Japanese, conveniently, calls both of those あおい.'),
    kj2('色', 'colour', [{ kana: 'いろ', where: 'in {色|iro|colour}, {黄色い|kiiroi|yellow} and {茶色|chairo|brown}' }],
      [{ written: '色', kana: 'いろ', meaning: 'colour' }, { written: '黄色い', kana: 'きいろい', meaning: 'yellow' }, { written: '茶色', kana: 'ちゃいろ', meaning: 'brown' }],
      'A little hood on top and a curled-up tail below: a chameleon, rolled up and quietly changing colour.'),
  ])

const kj3 = kanjiFor('i5-kj3')
const adjKanji = lesson('i5-kj3', 'kanji', 'Kanji: heavy, wide, strong, bad, correct, have',
  'Six kanji for this unit\'s adjectives: {重い|omoi|heavy}, {広い|hiroi|spacious}, {強い|tsuyoi|strong}, {悪い|warui|bad}, {正しい|tadashii|correct}, plus {有|yū|have} from a word you know, {有名|yūmei|famous}.',
  [
    kj3('重', 'heavy', [{ kana: 'おも', where: 'in {重い|omoi|heavy}' }],
      [{ written: '重い', kana: 'おもい', meaning: 'heavy' }],
      'It looks like a car ({車|kuruma|car}) with an extra plank and a lid loaded on top. Everything piled on, and it will not budge: heavy.'),
    kj3('広', 'wide, spacious', [{ kana: 'ひろ', where: 'in {広い|hiroi|spacious}' }],
      [{ written: '広い', kana: 'ひろい', meaning: 'spacious, wide' }],
      'A big roof with one wall, and under it just one tiny mark. One small thing with all that room to itself: spacious.'),
    kj3('強', 'strong', [{ kana: 'つよ', where: 'in {強い|tsuyoi|strong}' }, { kana: 'きょう', where: 'in {勉強します|benkyō shimasu|study}' }],
      [{ written: '強い', kana: 'つよい', meaning: 'strong' }, { written: '勉強します', kana: 'べんきょうします', meaning: 'study' }],
      'A bow ({弓|yumi|bow}) on the left, a big-headed bug ({虫|mushi|insect}) on the right. A bug that can draw a bow is a strong bug. Studying makes you strong too, apparently.'),
    kj3('悪', 'bad', [{ kana: 'わる', where: 'in {悪い|warui|bad}' }],
      [{ written: '悪い', kana: 'わるい', meaning: 'bad' }],
      'The heart ({心|kokoro|heart}) at the bottom, squashed under a heavy, ugly frame. A crushed heart turns bad.'),
    kj3('正', 'correct, proper', [{ kana: 'ただ', where: 'in {正しい|tadashii|correct}' }],
      [{ written: '正しい', kana: 'ただしい', meaning: 'correct, right' }],
      'One ({一|ichi|one}) line on top of stop ({止|shi|stop}): stop exactly at the line. Not before, not after. Correct.'),
    kj3('有', 'have, exist', [{ kana: 'ゆう', where: 'in {有名|yūmei|famous}' }],
      [{ written: '有名', kana: 'ゆうめい', meaning: 'famous' }],
      'A hand reaching over a piece of meat (the {月|tsuki|moon} shape, here meaning flesh). It is right there and it is yours: you have it. {有名|yūmei|famous} is "having a name".'),
  ])

const kj4 = kanjiFor('i5-kj4')
const bodyKanji = lesson('i5-kj4', 'kanji', 'Kanji: body, eye, foot, same, separate, hurry',
  'Three body kanji, then three for comparing and rushing. Two of them have two readings: {足|ashi|foot} is also in {足りる|tariru|be enough}, and {急|kyū|hurry} is in both {急ぐ|isogu|hurry} and {急に|kyū ni|suddenly}.',
  [
    kj4('体', 'body', [{ kana: 'からだ', where: 'in {体|karada|body}' }],
      [{ written: '体', kana: 'からだ', meaning: 'body' }],
      'A person (the thin left-hand shape of {人|hito|person}) standing next to {本|hon|book; origin}: a person from head to roots. The whole body.'),
    kj4('目', 'eye', [{ kana: 'め', where: 'in {目|me|eye}' }],
      [{ written: '目', kana: 'め', meaning: 'eye' }],
      'An eye turned on its end: the frame is the eye, the two lines inside are the eyelids. Tilt your head and it blinks back.'),
    kj4('足', 'foot, leg; enough', [{ kana: 'あし', where: 'in {足|ashi|foot, leg}' }, { kana: 'た', where: 'in {足りる|tariru|be enough}' }],
      [{ written: '足', kana: 'あし', meaning: 'foot, leg' }, { written: '足りる', kana: 'たりる', meaning: 'be enough' }],
      'A kneecap (the {口|kuchi|mouth} box) on top of a leg with a foot kicking out to the right. Two legs are enough to walk on.'),
    kj4('同', 'same', [{ kana: 'おな', where: 'in {同じ|onaji|same}' }],
      [{ written: '同じ', kana: 'おなじ', meaning: 'same' }],
      'A frame like a doorway, with one ({一|ichi|one}) and a mouth ({口|kuchi|mouth}) inside. Everyone in the room says the same one thing: same.'),
    kj4('別', 'separate, another', [{ kana: 'べつ', where: 'in {別|betsu|separate}' }],
      [{ written: '別', kana: 'べつ', meaning: 'separate, different' }],
      'The two upright strokes on the right are a knife. It cuts the thing on the left away from the rest. Now it is separate.'),
    kj4('急', 'hurry, sudden', [{ kana: 'いそ', where: 'in {急ぐ|isogu|hurry}' }, { kana: 'きゅう', where: 'in {急に|kyū ni|suddenly}' }],
      [{ written: '急ぐ', kana: 'いそぐ', meaning: 'hurry' }, { written: '急に', kana: 'きゅうに', meaning: 'suddenly' }],
      'A person leaning forward at the top, a grabbing hand in the middle, and the heart ({心|kokoro|heart}) racing at the bottom. Heart pounding, hand reaching: hurry!'),
  ])

const kj5 = kanjiFor('i5-kj5')
const seasonKanji = lesson('i5-kj5', 'kanji', 'Kanji: the four seasons and the side',
  'You learned the seasons as words at the start of this unit. Here are their kanji, one each, no okurigana, nothing to conjugate. Plus {方|hō|side}, the winner of every の ほうが comparison.',
  [
    kj5('春', 'spring', [{ kana: 'はる', where: 'in {春|haru|spring}' }],
      [{ written: '春', kana: 'はる', meaning: 'spring' }],
      'Three ({三|san|three}) lines of new growth with a person ({人|hito|person}) stretching through them, sitting on the sun ({日|hi|sun}). Sunshine, growth, a big stretch: spring.'),
    kj5('夏', 'summer', [{ kana: 'なつ', where: 'in {夏|natsu|summer}' }],
      [{ written: '夏', kana: 'なつ', meaning: 'summer' }],
      'A big head on top, and legs dragging slowly underneath. Someone trudging through the heat at walking pace: summer.'),
    kj5('秋', 'autumn', [{ kana: 'あき', where: 'in {秋|aki|autumn}' }],
      [{ written: '秋', kana: 'あき', meaning: 'autumn, fall' }],
      'A rice plant with its head bowing (left) next to fire ({火|hi|fire}). The harvest is in and the leaves burn red: autumn.'),
    kj5('冬', 'winter', [{ kana: 'ふゆ', where: 'in {冬|fuyu|winter}' }],
      [{ written: '冬', kana: 'ふゆ', meaning: 'winter' }],
      'The same slow-walking legs as in {夏|natsu|summer}, with two drops of ice underneath. Even the walking freezes: winter.'),
    kj5('方', 'direction, side', [{ kana: 'ほう', where: 'in {方|hō|side; the …er one}' }],
      [{ written: '方', kana: 'ほう', meaning: 'side; the (…er) one' }],
      'A person with a flag planted in the ground, pointing one way. Which way? That side. And in comparisons, the winning side: {犬の 方が|inu no hō ga|dogs are the ones that}.'),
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
  blurb: 'Saying more, the most, and both: A は B より (more than), B より A の ほうが, A と B と どちらが…? with どちらも, 〜の なかで … が いちばん (the most), new adjectives (long / short, many / few, near / far, early / fast / slow), the four seasons, words for colours, size and weight, good and bad, first impressions, taste and temperature, the body, same and different, and twenty-eight kanji: 長 多 少 早 近 遠 白 黒 赤 青 色 重 広 強 悪 正 有 体 目 足 同 別 急 方 春 夏 秋 冬.',
  lessons: [adj, yori, seasons, hou, dochira, ichiban, kanjiLesson, colors, weight, judge, looks, taste, face, body, same, colorKanji, adjKanji, bodyKanji, seasonKanji, shop],
  test: { size: 20, pass: 0.8 },
}
