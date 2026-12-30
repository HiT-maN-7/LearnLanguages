import { DE, KA, kanjiFor, lessonsFor, MARIA, NI, NO, or, sentences, swap, TANAKA, WA, WO, words, type P } from '../basic/build'
import type { Unit } from '../basic/types'

const lesson = lessonsFor('i4')

// Unit 4 parts.
const GA: P = ['が', 'subject']
const KOTO: P = ['こと', 'experience']
const ARIMASU: P = ['あります', 'have']
const ARIMASEN: P = ['ありません', "haven't"]
const MAENI: P = ['まえに', 'before', '前に', 'mae ni']
const ATODE: P = ['あとで', 'after', '後で', 'ato de']
const SHIMASU: P = ['します', 'do']
const SHIMASHITA: P = ['しました', 'did']

// ---------- Intermediate Unit 4: experiences ----------

const places = lesson('i4-places', 'vocab', 'Where to go: mountains, sea, hot springs',
  'Japan is mostly mountains, surrounded by sea, with hot water bubbling out of the ground. Here are the places every trip to Japan ends up at, plus two words for the rest of the world.',
  [
    ...words('i4-places', 'nature', [
      { id: 'yama', kana: 'やま', written: '山', meaning: 'mountain', note: 'Mountain. About three quarters of Japan is mountains, so you will be climbing something. Its kanji {山|yama|mountain} is in this unit, and it looks like one.' },
      { id: 'umi', kana: 'うみ', written: '海', meaning: 'sea, ocean', note: 'Sea, the ocean. {うみに いく|umi ni iku|go to the sea}. Japan is an island country, in case nobody told you, so the sea is never far.' },
      { id: 'kawa', kana: 'かわ', written: '川', meaning: 'river', note: 'River. Its kanji {川|kawa|river} is three lines of flowing water. Easiest kanji of the unit. Enjoy it while it lasts.' },
      { id: 'fujisan', kana: 'ふじさん', written: '富士山', meaning: 'Mt. Fuji', note: 'Japan\'s highest mountain, 3,776 m. The さん here is the kanji {山|san|mountain}, not the さん of {たなかさん|Tanaka-san|Mr. Tanaka}. Fuji is not a person. People bow to it anyway.' },
    ]),
    ...words('i4-places', 'place', [
      { id: 'onsen', kana: 'おんせん', written: '温泉', meaning: 'hot spring', note: 'Hot spring: natural hot water from the ground, for bathing. You do not swim in it, you *enter* it: {おんせんに はいる|onsen ni hairu|bathe in a hot spring}. And you wash before you get in. Sensei will check.' },
      { id: 'otera', kana: 'おてら', written: 'お寺', meaning: 'temple (Buddhist)', note: 'A Buddhist temple. The お is polite and almost always there. Kyoto has well over a thousand of them. Sensei has seen about four.' },
      { id: 'kyouto', kana: 'きょうと', written: '京都', meaning: 'Kyoto', note: 'Kyoto, the old capital: temples, kimono, and tourists photographing other tourists. Long ō: きょう + と.' },
    ]),
    ...words('i4-places', 'country', [
      { id: 'kuni', kana: 'くに', written: '国', meaning: 'country, nation', note: 'Country. {どこの くに|doko no kuni|which country}. Its kanji {国|kuni|country} also hides inside {中国|chūgoku|China}.' },
      { id: 'kaigai', kana: 'かいがい', written: '海外', meaning: 'overseas, abroad', note: 'Overseas, abroad: literally "outside the sea". For an island country, that is everywhere else. {かいがいに いく|kaigai ni iku|go abroad}.' },
    ]),
  ])

const trip = lesson('i4-trip', 'vocab', 'Travel words: trips, sushi, kimono',
  'A trip needs a few verbs. Climb the mountain, wear the kimono, eat the sushi. Sensei will hold the bags. Sensei will not carry them.',
  [
    ...words('i4-trip', 'hobby', [
      { id: 'ryokou', kana: 'りょこう', written: '旅行', meaning: 'trip, travel', note: 'A trip, travelling. {りょこうに いく|ryokō ni iku|go on a trip}. Add する and it is a verb, like {べんきょうする|benkyō suru|study}: {りょこうする|ryokō suru|travel}.' },
    ]),
    ...words('i4-trip', 'food', [
      { id: 'sushi', kana: 'すし', written: '寿司', meaning: 'sushi', note: 'Sushi: vinegared rice, usually with raw fish on top. Often said politely: おすし. You already knew this one. Free card. You are welcome.' },
    ]),
    ...words('i4-trip', 'thing', [
      { id: 'kimono', kana: 'きもの', written: '着物', meaning: 'kimono', note: 'Kimono: literally "a thing to wear". You wear it with {きる|kiru|wear}, coming right up.' },
    ]),
    ...words('i4-trip', 'dictform', [
      { id: 'noboru', kana: 'のぼる', written: '登る', meaning: 'climb (dictionary form)', note: 'Climb: {のぼります|noborimasu|climb} → のぼる. An う-verb in disguise: the り before ます gives it away, like {かえる|kaeru|go home}. You climb *onto* a mountain: {やまに のぼる|yama ni noboru|climb a mountain}.' },
      { id: 'kiru', kana: 'きる', written: '着る', meaning: 'wear, put on (dictionary form)', note: 'Wear (clothes on your body, a whole kimono). A る-verb: {きます|kimasu|wear} → きる. Yes, きます also means "come". Japanese recycles.' },
    ]),
    ...words('i4-trip', 'taform', [
      { id: 'nobotta', kana: 'のぼった', written: '登った', meaning: 'climbed (た-form)', note: 'のぼ*り*ます → のぼっ*て* → のぼっ*た*. The って rule from the て-form, then て → た.' },
    ]),
  ])

const koto = lesson('i4-koto', 'grammar', '〜たことが あります: been there, done that',
  'To talk about things you have done at some point in your life, take the た-form and add ことが あります: "the experience of having done it exists". Every travel conversation in Japan runs on this.',
  sentences('i4-koto', [
    { parts: [['ふじさん', 'Mt. Fuji', '富士山'], or(NI, 'を', 'へ'), ['のぼった', 'climbed', '登った'], KOTO, GA, ARIMASU], en: 'I\'ve climbed Mt. Fuji.', note: 'のぼった is the た-form of のぼる. A mountain takes に: you climb onto it. を and へ are fine too.' },
    { parts: [MARIA, WA, ['すし', 'sushi', '寿司'], WO, ['たべた', 'ate', '食べた'], KOTO, GA, ARIMASU], en: 'Maria has eaten sushi.', note: 'The person with the experience is the topic. Nothing else moves.' },
    { parts: [['きもの', 'kimono', '着物'], WO, ['きた', 'wore', '着た'], KOTO, or(GA, 'は'), ARIMASEN], en: 'I\'ve never worn a kimono.', note: 'きた here is {着た|kita|wore}, not {来た|kita|came}. Same sound, different verb. In negatives, ことは ありません is just as natural.' },
    { parts: [TANAKA, WA, ['かいがい', 'abroad', '海外'], or(NI, 'へ'), ['いった', 'went', '行った'], KOTO, GA, ARIMASU, KA], en: 'Tanaka-san, have you ever been abroad?', note: 'Name + は instead of "you", as always. いったことが ある = have been (somewhere).' },
    { parts: [['いいえ、', 'no,'], ['ありません', "I haven't"]], en: 'No, I haven\'t.', note: 'The short answer: no need to repeat the verb. あります or ありません does the job.' },
    { parts: [['きょうと', 'Kyoto', '京都'], NO, ['おてら', 'temple', 'お寺'], WO, ['みた', 'saw', '見た'], KOTO, GA, ARIMASU], en: 'I\'ve seen temples in Kyoto.', note: 'きょうとの おてら: Kyoto\'s temples. Everyone has seen them. Sensei is still happy for you.' },
  ]),
  {
    pattern: [{ jp: '〜た', gloss: 'did' }, { jp: 'こと', gloss: 'experience' }, { jp: 'が', gloss: 'subject', particle: true }, { jp: 'あります', gloss: 'exists' }],
    points: [
      '*た-form + ことが あります* = I have done it (at least once in my life): {のぼったことが あります|nobotta koto ga arimasu|I have climbed it}. こと means "thing, experience".',
      'Never done it: *ことが ありません*. In negatives, ことは ありません is just as common.',
      'Ask with か: {いったことが ありますか|itta koto ga arimasu ka|have you ever been?}. Answer short: {はい、あります|hai, arimasu|yes, I have} or {いいえ、ありません|iie, arimasen|no, I haven\'t}.',
      'It is about *life experience*, not yesterday. For last weekend, plain {いきました|ikimashita|went} is fine. Using ことが あります for this morning\'s breakfast makes you sound very proud of breakfast.',
    ],
  })

const times = lesson('i4-times', 'grammar', 'Once, twice, many times',
  'Experience brings bragging, and bragging needs numbers. Japanese counts "times" two ways: with かい and with ど. Both kanji are on your list for this unit.',
  words('i4-times', 'counter', [
    { id: 'ichido', kana: 'いちど', written: '一度', meaning: 'once', note: 'Once, one time. You met it in {もう いちど|mō ichido|once more}. ど counts occasions.' },
    { id: 'ichidomo', kana: 'いちども', written: '一度も', romaji: 'ichido mo', alt: ['ichidomo'], meaning: 'not once (with a negative)', note: 'いちど + も = not even once. Only with a negative: {いちども ありません|ichido mo arimasen|never, not once}. Sensei uses it about your homework.' },
    { id: 'nikai', kana: 'にかい', written: '二回', meaning: 'twice', note: 'Two times: に + {かい|kai|times}. Once is *いっかい*, with a small っ, like {いっぷん|ippun|1 minute}. The rest behave.' },
    { id: 'sankai', kana: 'さんかい', written: '三回', meaning: 'three times', note: 'さん + かい. No sound change. A rare gift.' },
    { id: 'nankai', kana: 'なんかい', written: '何回', meaning: 'how many times?', note: 'なん + かい: the question. Answer with a number + かい, or with a proud {なんども|nandomo|many times}.' },
    { id: 'nandomo', kana: 'なんども', written: '何度も', meaning: 'many times; again and again', note: 'なん + ど + も: "however many times" = over and over. {なんども いきました|nandomo ikimashita|I went many times}.' },
  ]),
  {
    pattern: [{ jp: 'いちど / いっかい', gloss: 'once' }, { jp: 'にかい', gloss: 'twice' }, { jp: 'なんかい', gloss: 'how many times?' }, { jp: 'なんども', gloss: 'many times' }],
    points: [
      'Two counters for "times": *〜かい* ({いっかい|ikkai|once}, {にかい|nikai|twice}, {さんかい|sankai|three times}) and *〜ど* ({いちど|ichido|once}, {にど|nido|twice}). Same meaning. かい is the everyday counting one.',
      'Watch the small っ: いち + かい → *いっかい*, just like {いっぷん|ippun|1 minute}.',
      'With も: {なんども|nandomo|many times} for the brag, {いちども|ichido mo|not once} with a negative for the confession.',
    ],
  })

const count = lesson('i4-count', 'grammar', 'How many times? Never once',
  'Put a count right before the verb and the experience gets precise: once, twice, many times, or not once in your whole life.',
  sentences('i4-count', [
    { parts: [['きょうと', 'Kyoto', '京都'], or(NI, 'へ'), ['いちど', 'once', '一度'], ['いった', 'went', '行った'], KOTO, GA, ARIMASU], en: 'I\'ve been to Kyoto once.', orders: [swap(7, [0, 1], [2, 2])], note: 'The count goes right before the verb. In front of the place works too: いちど きょうとに….' },
    { parts: [['すし', 'sushi', '寿司'], WO, ['なんども', 'many times', '何度も'], ['たべた', 'ate', '食べた'], KOTO, GA, ARIMASU], en: 'I\'ve eaten sushi many times.', orders: [swap(7, [0, 1], [2, 2])], note: 'なんども: over and over. Sushi is the one experience nobody stops at once.' },
    { parts: [['ふじさん', 'Mt. Fuji', '富士山'], or(NI, 'を', 'へ'), ['にかい', 'twice', '二回'], ['のぼった', 'climbed', '登った'], KOTO, GA, ARIMASU], en: 'I\'ve climbed Mt. Fuji twice.', orders: [swap(7, [0, 1], [2, 2])], note: 'A Japanese saying: only a fool never climbs Fuji, and only a fool climbs it twice. Sensei is just reporting the saying.' },
    { parts: [['にほん', 'Japan', '日本'], or(NI, 'へ'), ['なんかい', 'how many times', '何回'], ['きた', 'came', '来た'], KOTO, GA, ARIMASU, KA], en: 'How many times have you been to Japan?', note: 'きた (came), not いった (went): the speaker is in Japan, so you *come* here. Same as English "come to Japan".' },
    { parts: [['かいがい', 'abroad', '海外'], or(NI, 'へ'), ['いちども', 'not once', '一度も', 'ichido mo'], ['いった', 'went', '行った'], KOTO, or(GA, 'は'), ARIMASEN], en: 'I\'ve never once been abroad.', orders: [swap(7, [0, 1], [2, 2])], note: 'いちども + ありません = never, not once. Strong, and a little dramatic. Sensei approves of the drama.' },
  ]),
  {
    pattern: [{ jp: 'place に', gloss: 'where' }, { jp: 'いちど / にかい', gloss: 'how many times' }, { jp: '〜たことが あります', gloss: 'have done' }],
    points: [
      'The count sits right before the verb: {きょうとに いちど いったことが あります|Kyōto ni ichido itta koto ga arimasu|I\'ve been to Kyoto once}. Before the place is fine too.',
      'Ask with {なんかい|nankai|how many times}: {なんかい きたことが ありますか|nankai kita koto ga arimasu ka|how many times have you been here?}.',
      '{いちども|ichido mo|not once} always ends in a negative: {いちども いったことが ありません|ichido mo itta koto ga arimasen|I\'ve never once been}.',
    ],
  })

const tari = lesson('i4-tari', 'grammar', '〜たり〜たりします: things like A and B',
  'When you tell people what you did on a trip, you never list everything. 〜たり〜たりします picks two examples and implies "and stuff like that". It is built on the た-form: just add り.',
  sentences('i4-tari', [
    { parts: [['しゅうまつ', 'weekend', '週末'], WA, ['えいが', 'movie', '映画'], WO, ['みたり、', 'watch, for example', '見たり、', 'mitari'], ['ほん', 'book', '本'], WO, ['よんだり', 'read, for example', '読んだり'], SHIMASU], en: 'On weekends I do things like watch movies and read books.', orders: [swap(9, [2, 4], [5, 7])], note: 'しゅうまつは: the time as the topic, "as for weekends". The two たり parts can come in either order.' },
    { parts: [['どようび', 'Saturday', '土曜日'], WA, ['テニス', 'tennis'], WO, ['したり、', 'play, for example', undefined, 'shitari'], ['ゲーム', 'video game'], WO, ['したり', 'play, for example'], SHIMASU], en: 'On Saturdays I do things like play tennis and play video games.', orders: [swap(9, [2, 4], [5, 7])], note: 'The same verb twice is fine: したり、したり. する does a lot of work for you.' },
    { parts: [['きょうと', 'Kyoto', '京都'], DE, ['おてら', 'temple', 'お寺'], WO, ['みたり、', 'see, for example', '見たり、', 'mitari'], ['きもの', 'kimono', '着物'], WO, ['きたり', 'wear, for example', '着たり'], SHIMASHITA], en: 'In Kyoto I did things like see temples and wear a kimono.', orders: [swap(9, [2, 4], [5, 7])], note: 'Past: しました at the very end. きたり is from {着る|kiru|wear}.' },
    { parts: [['おんせん', 'hot spring', '温泉'], ['に', 'into'], ['はいったり、', 'bathe, for example', '入ったり、', 'haittari'], ['すし', 'sushi', '寿司'], WO, ['たべたり', 'eat, for example', '食べたり'], SHIMASHITA], en: 'I did things like bathe in hot springs and eat sushi.', orders: [swap(7, [0, 2], [3, 5])], note: 'The standard Japan trip report. Sensei has heard it a thousand times. Still jealous.' },
    { parts: [['きのう', 'yesterday', '昨日'], WA, ['うち', 'home'], DE, ['テレビ', 'TV'], WO, ['みたり、', 'watch, for example', '見たり、', 'mitari'], ['ねたり', 'sleep, for example', '寝たり'], SHIMASHITA], en: 'Yesterday at home I did things like watch TV and sleep.', orders: [swap(9, [4, 6], [7, 7])], note: 'ねたり, from ねた (slept). A lazy day is still a list.' },
  ]),
  {
    pattern: [{ jp: 'Aたり、', gloss: 'A, for example' }, { jp: 'Bたり', gloss: 'B, for example' }, { jp: 'します', gloss: 'do' }],
    points: [
      'Take the *た-form and add り*: {たべた|tabeta|ate} → たべたり, {みた|mita|saw} → みたり, {よんだ|yonda|read (past)} → よんだり.',
      'Two examples, then *します*: {みたり、よんだり します|mitari, yondari shimasu|I do things like watch and read}. The list is open: there were other things too.',
      'Only the final します carries the tense: *しました* for the past. Forget it and the sentence just hangs there. Sensei sees you forgetting it.',
      'Compare the て-form: {たべて、みました|tabete, mimashita|I ate and then watched} is a sequence, in order. たり is a sample, in no particular order.',
    ],
  })

const mae = lesson('i4-mae', 'grammar', '〜まえに: before',
  'Before bed, before the movie, before you came to Japan. まえ already means "in front" (Basic Unit 6). In time, the thing in front is the thing that comes before.',
  sentences('i4-mae', [
    { parts: [['ねる', 'go to bed', '寝る'], MAENI, ['ほん', 'book', '本'], WO, ['よみます', 'read', '読みます']], en: 'I read a book before going to bed.', note: 'ねる is the dictionary form of ねます. Reading before bed: Sensei approves. Especially this app.' },
    { parts: [['うち', 'home'], WO, ['でる', 'leave', '出る'], MAENI, ['コーヒー', 'coffee'], WO, ['のみます', 'drink', '飲みます']], en: 'I drink coffee before leaving home.', note: 'うちを でる: the place you leave takes を.' },
    { parts: [['にほん', 'Japan', '日本'], or(NI, 'へ'), ['くる', 'come', '来る'], MAENI, ['にほんご', 'Japanese', '日本語'], WO, ['べんきょうしました', 'studied', '勉強しました', 'benkyou shimashita']], en: 'I studied Japanese before coming to Japan.', note: 'A past story, dictionary form anyway: くる まえに, never きた まえに. The ました at the end does the past.' },
    { parts: [['えいが', 'movie', '映画'], NO, MAENI, ['ごはん', 'meal', 'ご飯'], WO, ['たべましょう', 'let\'s eat', '食べましょう']], en: 'Let\'s eat before the movie.', note: 'Noun + の まえに. ましょう is "let\'s", from Basic Unit 7.' },
    { parts: [['りょこう', 'trip', '旅行'], NO, MAENI, ['あたらしい', 'new', '新しい'], ['かばん', 'bag', '鞄'], WO, ['かいました', 'bought', '買いました']], en: 'I bought a new bag before the trip.', note: 'Shopping for the trip is half the fun. Sometimes all of it.' },
  ]),
  {
    pattern: [{ jp: 'ねる まえに', gloss: 'before sleeping' }, { jp: 'えいがの まえに', gloss: 'before the movie' }],
    points: [
      '*Dictionary form + まえに* = before doing: {ねる まえに|neru mae ni|before going to bed}.',
      '*Noun + の まえに* = before something: {えいがの まえに|eiga no mae ni|before the movie}.',
      'The verb before まえに is *always* the dictionary form, even in a past story: {くる まえに べんきょうしました|kuru mae ni benkyō shimashita|I studied before I came}. The end of the sentence carries the tense.',
    ],
  })

const ato = lesson('i4-ato', 'grammar', '〜たあとで: after',
  'The mirror image of まえに: after the movie, after studying, after the hot spring. The twist: this time the verb goes in the た-form.',
  sentences('i4-ato', [
    { parts: [['ごはん', 'meal', 'ご飯'], NO, ATODE, ['コーヒー', 'coffee'], WO, ['のみます', 'drink', '飲みます']], en: 'I drink coffee after meals.', note: 'Noun + の あとで. Coffee after the meal: very civilized.' },
    { parts: [['べんきょうした', 'studied', '勉強した', 'benkyou shita'], ATODE, ['ゲーム', 'video game'], WO, SHIMASU], en: 'After studying, I play video games.', note: 'べんきょうした is a た-form, even though this is a habit. The order is correct. Sensei checked.' },
    { parts: [['えいが', 'movie', '映画'], WO, ['みた', 'watched', '見た'], ATODE, ['レストラン', 'restaurant'], DE, ['ごはん', 'meal', 'ご飯'], WO, ['たべました', 'ate', '食べました']], en: 'After watching the movie, I ate at a restaurant.', orders: [swap(9, [4, 5], [6, 7])], note: 'た-form + あとで, then the rest of the evening. レストランで and ごはんを can swap.' },
    { parts: [['おんせん', 'hot spring', '温泉'], ['に', 'into'], ['はいった', 'bathed', '入った'], ATODE, ['ねました', 'went to bed', '寝ました']], en: 'After bathing in the hot spring, I went to bed.', note: 'Wash, soak, sleep. The hot spring order is sacred.' },
    { parts: [['テニス', 'tennis'], NO, ATODE, ['ともだち', 'friend', '友達'], ['と', 'with'], ['コーヒー', 'coffee'], WO, ['のみました', 'drank', '飲みました']], en: 'After tennis, I had coffee with a friend.', orders: [swap(8, [3, 4], [5, 6])], note: 'Noun + の あとで. と = with.' },
  ]),
  {
    pattern: [{ jp: 'たべた あとで', gloss: 'after eating' }, { jp: 'ごはんの あとで', gloss: 'after the meal' }],
    points: [
      '*た-form + あとで* = after doing: {たべた あとで|tabeta ato de|after eating}.',
      '*Noun + の あとで* = after something: {ごはんの あとで|gohan no ato de|after the meal}.',
      'The verb before あとで is *always* the た-form, even for habits and plans: {べんきょうした あとで ゲームを します|benkyō shita ato de gēmu o shimasu|after studying, I play games}. Before = dictionary form, after = た-form. Logical, for once.',
      'On its own, {あとで|ato de|later} means "later". What you say about homework.',
    ],
  })

const kanji = kanjiFor('i4-kanji')
const kanjiLesson = lesson('i4-kanji', 'kanji', 'Kanji: mountain, river, sea, country, times',
  'Three bits of landscape, the word for country, and the two counters for "times". All six live inside words you now know: {山|yama|mountain}, {海外|kaigai|abroad}, {一度|ichido|once}.',
  [
    kanji('山', 'mountain', [{ kana: 'やま', where: 'in {山|yama|mountain}' }, { kana: 'さん', where: 'in {富士山|fujisan|Mt. Fuji}' }],
      [{ written: '山', kana: 'やま', meaning: 'mountain' }, { written: '富士山', kana: 'ふじさん', meaning: 'Mt. Fuji' }],
      'Three peaks, the middle one tallest. It is a drawing of a mountain. Sensei refuses to explain further. In names of mountains it reads さん: {富士山|fujisan|Mt. Fuji}.'),
    kanji('川', 'river', [{ kana: 'かわ', where: 'in {川|kawa|river}' }],
      [{ written: '川', kana: 'かわ', meaning: 'river' }],
      'Three lines of water flowing down between two banks. A river, drawn by someone in a hurry.'),
    kanji('海', 'sea', [{ kana: 'うみ', where: 'in {海|umi|sea}' }, { kana: 'かい', where: 'in {海外|kaigai|abroad}' }],
      [{ written: '海', kana: 'うみ', meaning: 'sea' }, { written: '海外', kana: 'かいがい', meaning: 'overseas, abroad' }],
      'On the left, three drops of water. On the right, {毎|mai|every}, as in {毎日|mainichi|every day}. Water every way you look: the sea.'),
    kanji('国', 'country', [{ kana: 'くに', where: 'in {国|kuni|country}' }, { kana: 'ごく', where: 'in {中国|chūgoku|China}' }],
      [{ written: '国', kana: 'くに', meaning: 'country' }, { written: '中国', kana: 'ちゅうごく', meaning: 'China' }],
      'A border all the way round, and inside it a jewel ({玉|tama|jewel}). A country is a treasure with a fence around it. And passport control.'),
    kanji('回', 'times; turn around', [{ kana: 'かい', where: 'in {二回|nikai|twice}' }],
      [{ written: '二回', kana: 'にかい', meaning: 'twice' }, { written: '三回', kana: 'さんかい', meaning: 'three times' }, { written: '何回', kana: 'なんかい', meaning: 'how many times?' }],
      'A small box inside a big box: going round and round. Every lap is one more time. いっかい, にかい, さんかい. Dizzy yet?'),
    kanji('度', 'times; degrees', [{ kana: 'ど', where: 'in {一度|ichido|once}' }],
      [{ written: '一度', kana: 'いちど', meaning: 'once' }, { written: '何度も', kana: 'なんども', meaning: 'many times' }, { written: 'もう一度', kana: 'もういちど', meaning: 'once more' }],
      'A building on top, and at the bottom a hand ({又|mata|again}) doing it again. Once, twice, many times. It also measures temperature: {三十度|sanjūdo|30 degrees}. A Japanese summer gets there easily.'),
  ])

// ---------- N4 vocabulary top-up ----------

const v1 = lesson('i4-v1', 'vocab', 'Words: north, south, east, west',
  'Four points of the compass, left and right, the middle and the side, and the two station exits you will mix up at least once. Enough to read a map, or at least to hold it the right way up.',
  [
    ...words('i4-v1', 'position', [
      { id: 'higashi', kana: 'ひがし', written: '東', meaning: 'east', note: 'East, where the sun comes up. Its kanji {東|higashi|east} is also the first half of {東京|tōkyō|Tokyo}: the eastern capital.' },
      { id: 'nishi', kana: 'にし', written: '西', meaning: 'west', note: 'West. {にしの そら|nishi no sora|the western sky}, where the sun goes down and Sensei goes home.' },
      { id: 'minami', kana: 'みなみ', written: '南', meaning: 'south', note: 'South. In Japan, south means warm: {みなみの しま|minami no shima|the southern islands}. Sensei is already packing.' },
      { id: 'kita-north', kana: 'きた', written: '北', meaning: 'north', note: 'North. Same sound as {来た|kita|came}, and context sorts them out, as always. The north of Japan means snow. A lot of snow.' },
      { id: 'migi', kana: 'みぎ', written: '右', meaning: 'right (side)', note: 'Right, the side: {みぎに あります|migi ni arimasu|it\'s on the right}. Right as in "correct" is a different word entirely. Sorry.' },
      { id: 'hidari', kana: 'ひだり', written: '左', meaning: 'left (side)', note: 'Left: {えきの ひだり|eki no hidari|to the left of the station}. Cars in Japan drive on the left, so look *right* first when you cross.' },
      { id: 'mannaka', kana: 'まんなか', written: '真ん中', meaning: 'the very middle, centre', note: 'Right in the middle, dead centre: {へやの まんなか|heya no mannaka|the middle of the room}. Much more precise than plain {なか|naka|inside}.' },
      { id: 'yoko', kana: 'よこ', written: '横', meaning: 'side; beside', note: 'The side of something, or right beside it: {えきの よこ|eki no yoko|beside the station}. {となり|tonari|next to} is for neighbours of the same kind; よこ is just any side.' },
    ]),
    ...words('i4-v1', 'place', [
      { id: 'higashiguchi', kana: 'ひがしぐち', written: '東口', meaning: 'east exit (of a station)', note: 'Big stations have exits on every side, and they are different worlds. くち becomes ぐち, like {いりぐち|iriguchi|entrance}. {ひがしぐちで あいましょう|higashiguchi de aimashō|let\'s meet at the east exit}.' },
      { id: 'nishiguchi', kana: 'にしぐち', written: '西口', meaning: 'west exit (of a station)', note: 'The west exit. Agree to meet at the {ひがしぐち|higashiguchi|east exit}, wait at the にしぐち: a classic way to lose a friend for an hour.' },
    ]),
  ])

const v2 = lesson('i4-v2', 'vocab', 'Words: a map of Japan',
  'The big names on the map, from snowy Hokkaido down to Okinawa, plus islands, harbours, castles and the countryside in between.',
  words('i4-v2', 'place', [
    { id: 'toukyou', kana: 'とうきょう', written: '東京', meaning: 'Tokyo', note: 'Tokyo, the capital: literally "eastern capital", because {京都|kyōto|Kyoto} was the old capital to the west. Two long vowels, とう + きょう. Not ときょ.' },
    { id: 'oosaka', kana: 'おおさか', written: '大阪', meaning: 'Osaka', note: 'Osaka, famous for food and for people who talk to strangers. Long ō, written おお, like {おおきい|ōkii|big}.' },
    { id: 'hokkaidou', kana: 'ほっかいどう', written: '北海道', meaning: 'Hokkaido', note: 'The big island in the far north: snow, skiing, seafood. Its first kanji is {北|kita|north}, read *ほっ* here, with a small っ.' },
    { id: 'kyuushuu', kana: 'きゅうしゅう', written: '九州', meaning: 'Kyushu', note: 'The big island in the southwest: volcanoes, hot springs, ramen. Two long vowels: きゅう + しゅう. It starts with {九|kyū|nine}, for the nine old provinces.' },
    { id: 'okinawa', kana: 'おきなわ', written: '沖縄', meaning: 'Okinawa', note: 'The islands in the far south: beaches, coral, and famously long lives. Sensei plans to retire there. Sensei has been planning this for years.' },
    { id: 'shima', kana: 'しま', written: '島', meaning: 'island', note: 'Island. Japan is several thousand of them. In names it sometimes becomes じま: {みやじま|Miyajima|Miyajima (island)}.' },
    { id: 'minato', kana: 'みなと', written: '港', meaning: 'port, harbour', note: 'Port, harbour: where the ships come in. {みなとの ちかく|minato no chikaku|near the harbour}.' },
    { id: 'oshiro', kana: 'おしろ', written: 'お城', meaning: 'castle', note: 'A Japanese castle: white walls, curved roofs, and stairs steep enough to stop an army, or Sensei. Usually with a polite お.' },
    { id: 'inaka', kana: 'いなか', written: '田舎', meaning: 'the countryside; rural hometown', note: 'The countryside, and also the country town your family comes from: {いなかに かえる|inaka ni kaeru|go back to my hometown}. Rice fields, quiet, one bus a day.' },
  ]))

const v3 = lesson('i4-v3', 'vocab', 'Words: sky, wind, stars',
  'Look up: the sky, the air, the wind, and everything that floats or shines up there. Then look back down at the view, which is what you came for.',
  words('i4-v3', 'nature', [
    { id: 'sora', kana: 'そら', written: '空', meaning: 'sky', note: 'Sky: {あおい そら|aoi sora|blue sky}. Its kanji {空|sora|sky} also means "empty", which is roughly what the sky is.' },
    { id: 'kuuki', kana: 'くうき', written: '空気', meaning: 'air', note: 'Air: "sky" + "spirit". {くうきが きれい|kūki ga kirei|the air is clean}. Also the mood in a room. Reading it is a Japanese life skill.' },
    { id: 'kaze-wind', kana: 'かぜ', written: '風', meaning: 'wind', note: 'Wind: {かぜが つよい|kaze ga tsuyoi|the wind is strong}. A cold is also かぜ, written {風邪|kaze|a cold}: "wind" + "evil". Japanese blames the wind.' },
    { id: 'kumo', kana: 'くも', written: '雲', meaning: 'cloud', note: 'A cloud. Not {くもり|kumori|cloudy}, which is the weather when the clouds win.' },
    { id: 'taiyou', kana: 'たいよう', written: '太陽', meaning: 'the sun', note: 'The sun: the red circle on the Japanese flag. Two long vowels hiding in there: たい + よう. Do not look at it directly. Sensei has to say that.' },
    { id: 'tsuki', kana: 'つき', written: '月', meaning: 'moon', note: 'The moon. Same kanji as {月曜日|getsuyōbi|Monday}, "moon day". In Japan a rabbit lives up there making rice cakes. Look closely.' },
    { id: 'hoshi', kana: 'ほし', written: '星', meaning: 'star', note: 'Star. In the city you will see about three. Go to the countryside: {ほしが きれい|hoshi ga kirei|the stars are beautiful}.' },
    { id: 'keshiki', kana: 'けしき', written: '景色', meaning: 'scenery, view', note: 'Scenery, the view: {けしきが きれい|keshiki ga kirei|the view is beautiful}. What you came for, and what you will photograph badly.' },
  ]))

const v4 = lesson('i4-v4', 'vocab', 'Words: forest, lake, nature',
  'Back down to earth: trees, forests, grass, ponds and lakes. This unit already gave you mountains, rivers and the sea. Now fill in the rest of the postcard.',
  words('i4-v4', 'nature', [
    { id: 'shizen', kana: 'しぜん', written: '自然', meaning: 'nature', note: 'Nature, the natural world: {しぜんが おおい|shizen ga ōi|there\'s lots of nature}. Said about anywhere with more trees than vending machines.' },
    { id: 'ki', kana: 'き', written: '木', meaning: 'tree', note: 'Tree, and wood. The kanji {木|ki|tree} from {木曜日|mokuyōbi|Thursday}, now on its own. One tree, one kanji, one kana. Easy.' },
    { id: 'hayashi', kana: 'はやし', written: '林', meaning: 'woods, grove', note: 'Woods, a small patch of trees: two trees in the kanji. Also a very common family name.' },
    { id: 'mori', kana: 'もり', written: '森', meaning: 'forest', note: 'A forest, the big deep kind. Its kanji is three trees ({木|ki|tree}). Two trees are woods, three trees are a forest. Kanji is generous with trees.' },
    { id: 'kusa', kana: 'くさ', written: '草', meaning: 'grass', note: 'Grass, weeds, anything green on the ground: {くさの うえ|kusa no ue|on the grass}. Some parks ask you to keep off it. Read the sign.' },
    { id: 'ike', kana: 'いけ', written: '池', meaning: 'pond', note: 'A pond. Every Japanese garden has one, usually with large orange fish who expect to be fed.' },
    { id: 'mizuumi', kana: 'みずうみ', written: '湖', meaning: 'lake', note: 'A lake: {みず|mizu|water} + {うみ|umi|sea}, a "water sea". Bigger than an {いけ|ike|pond}. Fresh water, so no surfing.' },
    { id: 'ishi', kana: 'いし', written: '石', meaning: 'stone, rock', note: 'A stone, a rock. A Zen garden is raked gravel and a few very important ones.' },
  ]))

const v5 = lesson('i4-v5', 'vocab', 'Words: planes, ships, tickets',
  'How to get there and what to drag along: planes, boats, the airport, tickets, seats and luggage. Pack light. Sensei will not be carrying anything.',
  [
    ...words('i4-v5', 'transport', [
      { id: 'hikouki', kana: 'ひこうき', written: '飛行機', meaning: 'plane, aeroplane', note: 'Plane: "fly + go + machine". {ひこうきで いく|hikōki de iku|go by plane}. Long ō in the middle: ひ*こう*き.' },
      { id: 'fune', kana: 'ふね', written: '船', meaning: 'ship, boat', note: 'Ship, boat. For an island country, the old way to go anywhere: {ふねで いく|fune de iku|go by boat}.' },
    ]),
    ...words('i4-v5', 'place', [
      { id: 'kuukou', kana: 'くうこう', written: '空港', meaning: 'airport', note: 'Airport: "sky port". Two long vowels: くう + こう. {くうこうまで|kūkō made|as far as the airport}.' },
    ]),
    ...words('i4-v5', 'thing', [
      { id: 'kippu', kana: 'きっぷ', written: '切符', meaning: 'ticket', note: 'A ticket for a train or a bus. Small っ: きっぷ, not きふ. Concerts and planes more often use {チケット|chiketto|ticket}.' },
      { id: 'seki-seat', kana: 'せき', written: '席', meaning: 'seat', note: 'A seat: on a train, in a cinema, at a restaurant. {まどの せき|mado no seki|window seat}. Sensei always takes it.' },
      { id: 'nimotsu', kana: 'にもつ', written: '荷物', meaning: 'luggage, bags', note: 'Luggage, bags, anything you have to carry: {にもつが おおい|nimotsu ga ōi|lots of luggage}. Sensei travels with one small bag and judges everyone else.' },
      { id: 'pasupooto', kana: 'パスポート', meaning: 'passport', note: 'Passport. Easy word, easy to leave at home. Check twice.' },
      { id: 'suutsukeesu', kana: 'スーツケース', meaning: 'suitcase', note: 'Suitcase: "suit case", in katakana. Bring an empty one. Japanese snacks take up space.' },
    ]),
  ])

const v6 = lesson('i4-v6', 'vocab', 'Words: where to stay, what to see',
  'Booking a room, staying the night, the guide with the flag, and the souvenirs of it all: photos, postcards, festivals.',
  [
    ...words('i4-v6', 'place', [
      { id: 'ryokan', kana: 'りょかん', written: '旅館', meaning: 'Japanese-style inn', note: 'A traditional inn: tatami, futons, dinner in a robe, often a hot spring. Do not mix it up with {りょこう|ryokō|trip}: same first kanji, different ending.' },
      { id: 'hoteru', kana: 'ホテル', meaning: 'hotel', note: 'A Western-style hotel, in katakana. Beds instead of futons, and nobody brings you dinner in a robe.' },
    ]),
    ...words('i4-v6', 'person', [
      { id: 'gaido', kana: 'ガイド', meaning: 'tour guide', note: 'A tour guide, usually holding a flag up high. Follow the flag. Lose the flag, lose the tour.' },
    ]),
    ...words('i4-v6', 'thing', [
      { id: 'kamera', kana: 'カメラ', meaning: 'camera', note: 'Camera. These days it is a phone, but the word survived.' },
      { id: 'ehagaki', kana: 'えはがき', written: '絵はがき', meaning: 'picture postcard', note: 'A picture postcard: {え|e|picture} + {はがき|hagaki|postcard}. No sound change, for once. Send one to Sensei.' },
    ]),
    ...words('i4-v6', 'event', [
      { id: 'matsuri', kana: 'まつり', written: '祭り', meaning: 'festival', note: 'A festival: food stalls, fireworks, people carrying shrines on their shoulders. Usually said {おまつり|omatsuri|festival}, with a polite お.' },
    ]),
    ...words('i4-v6', 'dictform', [
      { id: 'yoyakusuru', kana: 'よやくする', written: '予約する', meaning: 'reserve, book', note: 'Book a room, a table, a ticket: {ホテルを よやくする|hoteru o yoyaku suru|book a hotel}. する-verb: よやくします. Good restaurants in Japan are booked for months.' },
      { id: 'tomaru-stay', kana: 'とまる', written: '泊まる', meaning: 'stay overnight', note: 'Stay the night somewhere: {りょかんに とまる|ryokan ni tomaru|stay at an inn}, with に. う-verb: とま*り*ます. Same sound as {止まる|tomaru|stop}, different kanji.' },
    ]),
  ])

const v7 = lesson('i4-v7', 'vocab', 'Words: travel verbs',
  'Set off, look around, visit, get lost, make it anyway, see someone off. A whole trip in ten verbs, all in dictionary form.',
  words('i4-v7', 'dictform', [
    { id: 'shuppatsusuru', kana: 'しゅっぱつする', written: '出発する', meaning: 'depart, set off', note: 'Depart, set off on a trip: {なんじに しゅっぱつしますか|nanji ni shuppatsu shimasu ka|what time do we leave?}. Small っ, then ぱ: しゅっ・ぱ・つ.' },
    { id: 'kenbutsusuru', kana: 'けんぶつする', written: '見物する', meaning: 'go sightseeing', note: 'Sightseeing, literally "looking at things": {きょうとを けんぶつする|Kyōto o kenbutsu suru|see the sights of Kyoto}. する-verb: けんぶつします.' },
    { id: 'tazuneru', kana: 'たずねる', written: '訪ねる', meaning: 'visit (a person, a place)', note: 'Visit, go and see: {ともだちを たずねる|tomodachi o tazuneru|visit a friend}, with を. A る-verb: たずねます. The same sound also means "ask", with another kanji.' },
    { id: 'mawaru', kana: 'まわる', written: '回る', meaning: 'go around, tour', note: 'Go round, tour several places: {おてらを まわる|otera o mawaru|go round the temples}. The kanji of {二回|nikai|twice}: round and round. う-verb: まわ*り*ます.' },
    { id: 'tanoshimu', kana: 'たのしむ', written: '楽しむ', meaning: 'enjoy', note: '{たのしい|tanoshii|fun} turned into a verb: {りょこうを たのしむ|ryokō o tanoshimu|enjoy the trip}. う-verb: たのしみます.' },
    { id: 'mayou', kana: 'まよう', written: '迷う', meaning: 'get lost', note: 'Get lost, lose your way: {みちに まよう|michi ni mayou|get lost}, with に. う-verb: まよいます. Most people learn this word inside a big Tokyo station.' },
    { id: 'maniau', kana: 'まにあう', written: '間に合う', meaning: 'make it in time', note: 'Be in time, make it: {でんしゃに まにあう|densha ni maniau|catch the train in time}. Often heard as {まにあわない|maniawanai|we won\'t make it}. う-verb: まにあいます.' },
    { id: 'tsureteiku', kana: 'つれていく', written: '連れて行く', romaji: 'tsurete iku', alt: ['tsureteiku'], meaning: 'take (a person) along', note: 'Take a person or an animal somewhere: {こどもを うみに つれていく|kodomo o umi ni tsurete iku|take the kids to the sea}. Things you {もっていく|motte iku|take along}; people you つれていく.' },
    { id: 'mukaeru', kana: 'むかえる', written: '迎える', meaning: 'go to meet, pick up', note: 'Go and meet someone arriving: {えきに むかえに いく|eki ni mukae ni iku|go to pick someone up at the station}. る-verb: むかえます.' },
    { id: 'miokuru', kana: 'みおくる', written: '見送る', meaning: 'see (someone) off', note: 'See someone off at the station or airport: {くうこうで ともだちを みおくる|kūkō de tomodachi o miokuru|see a friend off at the airport}. The opposite of {むかえる|mukaeru|go to meet}. う-verb: みおくります.' },
  ]))

const v8 = lesson('i4-v8', 'vocab', 'Words: the wide world',
  'Beyond Japan: the world and the planet, foreign countries and the people from them, the West, the Pacific, and the word for what you bring home: experience.',
  [
    ...words('i4-v8', 'country', [
      { id: 'sekai', kana: 'せかい', written: '世界', meaning: 'world', note: 'The world: {せかいで いちばん|sekai de ichiban|the best in the world}. Japan uses this a lot, mostly about its trains.' },
      { id: 'gaikoku', kana: 'がいこく', written: '外国', meaning: 'foreign country', note: '"Outside country": {そと|soto|outside} + {くに|kuni|country}. {がいこくに すみたい|gaikoku ni sumitai|I want to live abroad}. Close to {かいがい|kaigai|abroad}.' },
      { id: 'gaikokujin', kana: 'がいこくじん', written: '外国人', meaning: 'foreigner', note: 'A foreigner, a person from another country. That is you. Add じん, as in {にほんじん|nihonjin|Japanese person}.' },
      { id: 'seiyou', kana: 'せいよう', written: '西洋', meaning: 'the West (Europe, America)', note: 'The West, literally "western ocean": {せいようの りょうり|seiyō no ryōri|Western food}. Long ō at the end: せい*よう*.' },
      { id: 'ajia', kana: 'アジア', meaning: 'Asia', note: 'Asia. Japan sits at its far eastern end, which is why Japan calls itself the land of the rising sun.' },
      { id: 'yooroppa', kana: 'ヨーロッパ', meaning: 'Europe', note: 'Europe: long ヨー, small ッ. Say it like a Japanese tour guide: yō-rop-pa.' },
    ]),
    ...words('i4-v8', 'nature', [
      { id: 'taiheiyou', kana: 'たいへいよう', written: '太平洋', meaning: 'the Pacific Ocean', note: 'The Pacific: "great calm ocean". Japan sits on its western edge. It is not always calm. The name is optimistic.' },
      { id: 'chikyuu', kana: 'ちきゅう', written: '地球', meaning: 'the Earth (planet)', note: 'The Earth, our planet: literally "ground ball". Bigger than {せかい|sekai|world}, which is mostly about people and countries.' },
    ]),
    ...words('i4-v8', 'noun', [
      { id: 'rekishi', kana: 'れきし', written: '歴史', meaning: 'history', note: 'History: {にほんの れきし|nihon no rekishi|Japanese history}. Kyoto has more of it per street than most countries.' },
      { id: 'bunka', kana: 'ぶんか', written: '文化', meaning: 'culture', note: 'Culture: {にほんの ぶんか|nihon no bunka|Japanese culture}. Bowing, slippers, and apologising to vending machines all count.' },
      { id: 'keiken', kana: 'けいけん', written: '経験', meaning: 'experience', note: 'Experience: the title of this unit. {いい けいけん|ii keiken|a good experience}. Add する for the verb: {けいけんする|keiken suru|experience}.' },
    ]),
  ])

const v9 = lesson('i4-v9', 'vocab', 'Words: telling travel stories',
  'Words for the stories afterwards: the first time, the special parts, the lovely parts, taking it slowly, and going again.',
  [
    ...words('i4-v9', 'adverb', [
      { id: 'hajimete', kana: 'はじめて', written: '初めて', meaning: 'for the first time', note: 'For the first time: {はじめて にほんに きました|hajimete Nihon ni kimashita|I came to Japan for the first time}. You know it from {はじめまして|hajimemashite|nice to meet you}: meeting for the first time.' },
      { id: 'tokuni', kana: 'とくに', written: '特に', meaning: 'especially', note: 'Especially, in particular: {とくに すしが すきです|tokuni sushi ga suki desu|I especially like sushi}. Also the answer to "anything else?": {とくに ありません|tokuni arimasen|nothing in particular}.' },
      { id: 'yukkuri', kana: 'ゆっくり', meaning: 'slowly; take your time', note: 'Slowly, at leisure: {ゆっくり はなして ください|yukkuri hanashite kudasai|please speak slowly}. The most useful sentence in this unit. Also {ゆっくり して ください|yukkuri shite kudasai|make yourself at home}.' },
      { id: 'mata', kana: 'また', meaning: 'again', note: 'Again: {また きます|mata kimasu|I\'ll come again}. And the easiest goodbye there is: {また あした|mata ashita|see you tomorrow}.' },
      { id: 'zehi', kana: 'ぜひ', meaning: 'by all means, definitely', note: 'By all means, I would love to: {ぜひ きて ください|zehi kite kudasai|please do come}. For wishes and invitations, never for guesses.' },
    ]),
    ...words('i4-v9', 'adverb', [
      { id: 'kitto', kana: 'きっと', meaning: 'surely, I bet', note: 'Surely, I bet: {きっと たのしいですよ|kitto tanoshii desu yo|I bet it\'ll be fun}. Stronger than {たぶん|tabun|probably}.' },
    ]),
    ...words('i4-v9', 'noun', [
      { id: 'yotei', kana: 'よてい', written: '予定', meaning: 'schedule, plans (for a day)', note: 'Your plans, what is on the calendar: {あしたの よてい|ashita no yotei|tomorrow\'s plans}. {よていが ある|yotei ga aru|I have plans} is also a polite no.' },
    ]),
    ...words('i4-v9', 'phrase', [
      { id: 'hisashiburi', kana: 'ひさしぶり', written: '久しぶり', meaning: 'long time no see', note: '{ひさしぶりですね|hisashiburi desu ne|it\'s been a while}. Also "for the first time in ages": {ひさしぶりに うみに いった|hisashiburi ni umi ni itta|I went to the sea for the first time in ages}.' },
    ]),
    ...words('i4-v9', 'adjective', [
      { id: 'tokubetsu', kana: 'とくべつ', written: '特別', meaning: 'special', note: 'Special: a な-adjective, {とくべつな ひ|tokubetsu na hi|a special day}. Shares its first kanji with {とくに|tokuni|especially}.' },
      { id: 'iroiro', kana: 'いろいろ', meaning: 'various, all sorts of', note: 'Various, all kinds: {いろいろな くに|iroiro na kuni|all sorts of countries}. A な-adjective. Also on its own: {いろいろ ありがとう|iroiro arigatō|thanks for everything}.' },
      { id: 'suteki', kana: 'すてき', written: '素敵', meaning: 'lovely', note: 'Lovely, nice, stylish: {すてきな ホテル|suteki na hoteru|a lovely hotel}. A な-adjective. Say it about someone\'s new bag and you have a friend for life.' },
    ]),
    ...words('i4-v9', 'feeling', [
      { id: 'tanoshimi', kana: 'たのしみ', written: '楽しみ', meaning: 'something to look forward to', note: '{りょこうが たのしみです|ryokō ga tanoshimi desu|I\'m looking forward to the trip}. A noun from {たのしむ|tanoshimu|enjoy}, and the happiest sentence in Japanese.' },
    ]),
  ])

const kj2 = kanjiFor('i4-kj2')
const kanjiDirections = lesson('i4-kj2', 'kanji', 'Kanji: north, south, east, west',
  'Six kanji for finding your way: the four directions plus left and right. You will see them on station exits and street maps all over Japan.',
  [
    kj2('東', 'east', [{ kana: 'ひがし', where: 'in {東|higashi|east}' }, { kana: 'とう', where: 'in {東京|tōkyō|Tokyo}' }],
      [{ written: '東', kana: 'ひがし', meaning: 'east' }, { written: '東京', kana: 'とうきょう', meaning: 'Tokyo' }],
      'The sun ({日|hi|sun}) rising behind a tree ({木|ki|tree}). When you see the sun through the trees in the morning, you are looking east.'),
    kj2('西', 'west', [{ kana: 'にし', where: 'in {西|nishi|west}' }, { kana: 'せい', where: 'in {西洋|seiyō|the West}' }],
      [{ written: '西', kana: 'にし', meaning: 'west' }, { written: '西洋', kana: 'せいよう', meaning: 'the West' }],
      'A bird settling into its nest under a lid. Birds go back to the nest when the sun sets, and the sun sets in the west.'),
    kj2('南', 'south', [{ kana: 'みなみ', where: 'in {南|minami|south}' }],
      [{ written: '南', kana: 'みなみ', meaning: 'south' }],
      'A cross ({十|jū|ten}) on top, and under it a hut with a little ¥ sign inside. Ten yen buys you a warm hut in the south.'),
    kj2('北', 'north', [{ kana: 'きた', where: 'in {北|kita|north}' }, { kana: 'ほっ', where: 'in {北海道|hokkaidō|Hokkaido}' }],
      [{ written: '北', kana: 'きた', meaning: 'north' }, { written: '北海道', kana: 'ほっかいどう', meaning: 'Hokkaido' }],
      'Two people sitting back to back, turned away from each other, huddled against the cold north wind.'),
    kj2('右', 'right', [{ kana: 'みぎ', where: 'in {右|migi|right}' }],
      [{ written: '右', kana: 'みぎ', meaning: 'right (side)' }],
      'A hand reaching down to a {口|kuchi|mouth}. The right hand is the one that feeds you: hand to mouth.'),
    kj2('左', 'left', [{ kana: 'ひだり', where: 'in {左|hidari|left}' }],
      [{ written: '左', kana: 'ひだり', meaning: 'left (side)' }],
      'The same hand on top, but holding a tool ({工|kō|craft}) instead of reaching for the mouth: the left hand holds the work steady. Mouth means {右|migi|right}, tool means left.'),
  ])

const kj3 = kanjiFor('i4-kj3')
const kanjiTravel = lesson('i4-kj3', 'kanji', 'Kanji: travel, capital, sky, depart',
  'Five kanji for the journey itself: the trip, the capital you are heading to, the sky you fly through, the moment you set off, and what makes it all special.',
  [
    kj3('旅', 'travel, journey', [{ kana: 'りょ', where: 'in {旅行|ryokō|trip} and {旅館|ryokan|inn}' }],
      [{ written: '旅行', kana: 'りょこう', meaning: 'trip, travel' }, { written: '旅館', kana: 'りょかん', meaning: 'Japanese-style inn' }],
      'On the left, a flag on a pole. On the right, people walking along underneath it. A tour group following the guide\'s flag: travel.'),
    kj3('京', 'capital', [{ kana: 'きょう', where: 'in {東京|tōkyō|Tokyo} and {京都|kyōto|Kyoto}' }],
      [{ written: '東京', kana: 'とうきょう', meaning: 'Tokyo' }, { written: '京都', kana: 'きょうと', meaning: 'Kyoto' }],
      'A tall gate tower: a lid on top, a {口|kuchi|mouth} of a window in the middle, and {小|chiisai|small} legs underneath. The tower at the heart of the capital. Two capitals, one kanji: Tokyo now, Kyoto before.'),
    kj3('空', 'sky; empty', [{ kana: 'そら', where: 'in {空|sora|sky}' }, { kana: 'くう', where: 'in {空港|kūkō|airport} and {空気|kūki|air}' }],
      [{ written: '空', kana: 'そら', meaning: 'sky' }, { written: '空港', kana: 'くうこう', meaning: 'airport' }, { written: '空気', kana: 'くうき', meaning: 'air' }],
      'A roof with a hole in it, over {工|kō|construction}. The builders forgot to finish the roof, so you look up and see the sky. The house is also empty. Nobody wants to live there.'),
    kj3('発', 'depart; start', [{ kana: 'ぱつ', where: 'in {出発する|shuppatsu suru|depart}: はつ, softened to ぱつ after しゅっ' }],
      [{ written: '出発する', kana: 'しゅっぱつする', meaning: 'depart, set off' }],
      'Two feet planted wide at the top, like a runner on the starting line. Ready, set, go: departure.'),
    kj3('特', 'special', [{ kana: 'とく', where: 'in {特に|tokuni|especially} and {特別|tokubetsu|special}' }],
      [{ written: '特に', kana: 'とくに', meaning: 'especially' }, { written: '特別', kana: 'とくべつ', meaning: 'special' }],
      'On the left, a cow ({牛|ushi|cow}). On the right, a temple ({寺|tera|temple}). A cow at the temple: now *that* is special.'),
  ])

const kj4 = kanjiFor('i4-kj4')
const kanjiWorld = lesson('i4-kj4', 'kanji', 'Kanji: wind, ocean, world, field',
  'Five kanji for the big picture: the wind, the ocean, the whole world (two kanji for that one), and the fields your vegetables come from.',
  [
    kj4('風', 'wind', [{ kana: 'かぜ', where: 'in {風|kaze|wind}' }],
      [{ written: '風', kana: 'かぜ', meaning: 'wind' }],
      'A sail, billowing, with a bug ({虫|mushi|insect}) caught inside it. The wind blew the bug right into the sail.'),
    kj4('洋', 'ocean; Western', [{ kana: 'よう', where: 'in {西洋|seiyō|the West} and {太平洋|taiheiyō|the Pacific Ocean}' }],
      [{ written: '西洋', kana: 'せいよう', meaning: 'the West' }, { written: '太平洋', kana: 'たいへいよう', meaning: 'the Pacific Ocean' }],
      'Three drops of water next to a sheep ({羊|hitsuji|sheep}). A sheep that swam much too far: it is in the ocean now, drifting west.'),
    kj4('世', 'world; generation', [{ kana: 'せ', where: 'in {世界|sekai|world}' }],
      [{ written: '世界', kana: 'せかい', meaning: 'world' }],
      'Three tens ({十|jū|ten}) joined together: thirty years, one generation. Stack up the generations and you get the world.'),
    kj4('界', 'world; boundary', [{ kana: 'かい', where: 'in {世界|sekai|world}' }],
      [{ written: '世界', kana: 'せかい', meaning: 'world' }],
      'A rice field ({田|ta|rice field}) on top, and below it a person standing between two fences. The line between fields is a border, and everything inside all the borders is the world.'),
    kj4('野', 'field', [{ kana: 'や', where: 'in {野菜|yasai|vegetables}' }],
      [{ written: '野菜', kana: 'やさい', meaning: 'vegetables' }],
      'On the left, a village ({里|sato|village}); on the right, {予|yo|beforehand}. The open fields just outside the village, where {野菜|yasai|vegetables} grow before they end up on your plate.'),
  ])

const talk = lesson('i4-talk', 'grammar', 'Put it together: travel stories',
  'Tanaka and Maria compare travels: hot springs, trips abroad, and what Tanaka actually did in America. It ends the way every Japanese conversation about travel ends: with food.',
  sentences('i4-talk', [
    { parts: [MARIA, WA, ['おんせん', 'hot spring', '温泉'], ['に', 'into'], ['はいった', 'bathed', '入った'], KOTO, GA, ARIMASU, KA], en: 'Maria, have you ever bathed in a hot spring?' },
    { parts: [['いいえ、', 'no,'], ['いちども', 'not once', '一度も', 'ichido mo'], ['ありません', "I haven't"]], en: 'No, never.', note: 'いちども ありません: the verb is understood. Maria has lived in Japan for a while. Tanaka is shocked.' },
    { parts: [TANAKA, WA, ['どこ', 'where'], or(NI, 'へ'), ['いった', 'went', '行った'], KOTO, GA, ARIMASU, KA], en: 'Tanaka-san, what places have you been to?', note: 'Question word + に, then the usual pattern: どこに いったことが ありますか.' },
    { parts: [['アメリカ', 'America'], ['と', 'and'], ['ちゅうごく', 'China', '中国'], or(NI, 'へ'), ['いった', 'went', '行った'], KOTO, GA, ARIMASU], en: 'I\'ve been to America and China.', orders: [[2, 1, 0, 3, 4, 5, 6, 7]], note: 'と joins nouns: America *and* China. に comes once, after the whole list.' },
    { parts: [['アメリカ', 'America'], DE, WA, ['なに', 'what', '何'], WO, SHIMASHITA, KA], en: 'What did you do in America?', note: 'で + は: "as for in America". The は makes it a follow-up question.' },
    { parts: [['にく', 'meat', '肉'], WO, ['たべたり、', 'eat, for example', '食べたり、', 'tabetari'], ['えいが', 'movie', '映画'], WO, ['みたり', 'watch, for example', '見たり'], SHIMASHITA], en: 'I did things like eat meat and watch movies.', orders: [swap(7, [0, 2], [3, 5])], note: 'He went all the way to America to eat and watch movies. He could do that at home. Sensei says nothing. Sensei\'s face says plenty.' },
    { parts: [['マリアさん、', 'Maria,', undefined, 'Maria-san'], ['しゅうまつ', 'weekend', '週末'], ['おんせん', 'hot spring', '温泉'], or(NI, 'へ'), ['いきませんか', 'won\'t you go?', '行きませんか', 'ikimasen ka']], en: 'Maria, would you like to go to a hot spring at the weekend?', note: 'An invitation with ませんか, from Basic Unit 7.' },
    { parts: [['いいですね。', 'sounds good.', undefined, 'ii desu ne'], ['おんせん', 'hot spring', '温泉'], NO, ATODE, ['すし', 'sushi', '寿司'], WO, ['たべましょう', 'let\'s eat', '食べましょう']], en: 'Sounds good. After the hot spring, let\'s eat sushi.', note: 'Noun + の あとで. Hot spring first, sushi after. Maria has her priorities straight.' },
  ]),
  {
    pattern: [{ jp: '〜たことが ありますか', gloss: 'have you ever?' }, { jp: '〜たり〜たり', gloss: 'things like' }, { jp: '〜の あとで', gloss: 'after' }],
    points: [
      'Ask about experience with 〜たことが ありますか. Answer short: {いいえ、いちども ありません|iie, ichido mo arimasen|no, never}.',
      'Report a trip with 〜たり〜たり しました: two examples, the rest left to the imagination.',
      'Plan the next one with {〜ませんか|-masen ka|won\'t you…?} and {〜の あとで|no ato de|after…}.',
    ],
    dialogue: [['Tanaka', 's:i4-talk-1'], ['Maria', 's:i4-talk-2'], ['Maria', 's:i4-talk-3'], ['Tanaka', 's:i4-talk-4'], ['Maria', 's:i4-talk-5'], ['Tanaka', 's:i4-talk-6'], ['Tanaka', 's:i4-talk-7'], ['Maria', 's:i4-talk-8']],
  })

export const INTER4: Unit = {
  id: 'i4',
  level: 'intermediate',
  n: 4,
  title: 'Experiences',
  canDo: 'say what you have (and have never) done, list the things you did on a trip, and put actions in order with before and after',
  jp: '経験',
  romaji: 'keiken',
  meaning: 'experience',
  blurb: 'Talking about experience: 〜たことが あります / ありません (have / have never done), counting times with いちど, 〜かい, なんども and いちども, 〜たり〜たりします (do things like A and B), dictionary form + まえに and noun + の まえに (before), た-form + あとで and noun + の あとで (after). Travel vocabulary: directions, a map of Japan, sky, forests and lakes, planes and tickets, inns and sightseeing, travel verbs, the wide world, and words for travel stories. Twenty-two kanji: 山 川 海 国 回 度 東 西 南 北 右 左 旅 京 空 風 洋 世 界 野 発 特.',
  lessons: [places, trip, koto, times, count, tari, mae, ato, kanjiLesson, v1, v2, v3, v4, v5, v6, v7, v8, v9, kanjiDirections, kanjiTravel, kanjiWorld, talk],
  test: { size: 20, pass: 0.8 },
}
