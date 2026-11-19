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
  blurb: 'Talking about experience: 〜たことが あります / ありません (have / have never done), counting times with いちど, 〜かい, なんども and いちども, 〜たり〜たりします (do things like A and B), dictionary form + まえに and noun + の まえに (before), た-form + あとで and noun + の あとで (after), and six kanji: 山 川 海 国 回 度.',
  lessons: [places, trip, koto, times, count, tari, mae, ato, kanjiLesson, talk],
  test: { size: 20, pass: 0.8 },
}
