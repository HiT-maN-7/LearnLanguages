import { DE, kanjiFor, lessonsFor, MARIA, NI, NO, or, sentences, swap, TANAKA, WA, WO, words, type P } from '../basic/build'
import type { Sentence, Unit } from '../basic/types'

const lesson = lessonsFor('i6')

// Unit 6 parts.
const DA: P = ['だ', 'is (plain)']
const GA: P = ['が', 'subject']
const KA: P = ['か', '?']
const DESU: P = ['です', 'is']
const KARA: P = ['から', 'because']
const NA: P = ['な', 'is (before ので)']
const NODE: P = ['ので', 'because (soft)']
const TO: P = ['と', 'that (quote)']
const OMOIMASU: P = ['おもいます', 'think', '思います']
const AME: P = ['あめ', 'rain', '雨']
const UCHI: P = ['うち', 'home']
const EIGA: P = ['えいが', 'movie', '映画']
const SENSEI: P = ['せんせい', 'teacher', '先生']
const ASHITA: P = ['あした', 'tomorrow', '明日']
const KYOU: P = ['きょう', 'today', '今日']
const KINOU: P = ['きのう', 'yesterday', '昨日']
const KONO: P = ['この', 'this']
const DOUSHITE: P = ['どうして', 'why']
const SOU: P = ['そう', 'so, like that']

/**
 * ので is not a particle in the engine, so it can't take `or()`. After a verb or an い-adjective,
 * から is just as correct (おもしろいので = おもしろいから): accept it in the builder and keep it
 * out of the decoys. After な it stays strict: あめなから is wrong.
 */
const softNode = (ss: Sentence[]): Sentence[] =>
  ss.map(s => ({ ...s, parts: s.parts.map((p, i) => (p.jp === 'ので' && s.parts[i - 1]?.jp !== 'な' ? { ...p, alt: ['から'] } : p)) }))

// ---------- Intermediate Unit 6: reasons and opinions ----------

const weather = lesson('i6-weather', 'vocab', 'The weather',
  'Before you can have opinions, you need something to complain about. The weather is the national favourite: rain, sun, clouds, and the forecast that got it wrong.',
  [
    ...words('i6-weather', 'nature', [
      { id: 'tenki', kana: 'てんき', written: '天気', meaning: 'weather', note: 'Weather. Small talk\'s best friend: {いい てんきですね|ii tenki desu ne|nice weather, isn\'t it}. Japanese people say this the way other people breathe. Both its kanji are in this unit.' },
      { id: 'ame', kana: 'あめ', written: '雨', meaning: 'rain', note: 'Rain. Same sound as あめ "candy": the pitch tells them apart, and so does the umbrella. Its kanji {雨|ame|rain} is in this unit, and it looks wet.' },
      { id: 'yuki', kana: 'ゆき', written: '雪', meaning: 'snow', note: 'Snow. Pretty for one day, then a commute problem.' },
      { id: 'hare', kana: 'はれ', written: '晴れ', meaning: 'sunny, clear (weather)', note: 'Sunny, clear skies. It is a *noun*, so it takes です / だ: {あしたは はれです|ashita wa hare desu|it\'ll be sunny tomorrow}. Forecasts love this word. Reality is less loyal.' },
      { id: 'kumori', kana: 'くもり', written: '曇り', meaning: 'cloudy (weather)', note: 'Cloudy. Also a noun: {きょうは くもりです|kyō wa kumori desu|it\'s cloudy today}. Not rain, not sun. The beige of weather.' },
      { id: 'tenkiyohou', kana: 'てんきよほう', written: '天気予報', romaji: 'tenki yohou', meaning: 'weather forecast', note: 'てんき (weather) + よほう (forecast). Often wrong, always quoted. Later in this unit you will report what it said.' },
    ]),
    ...words('i6-weather', 'dictform', [
      { id: 'furu', kana: 'ふる', written: '降る', meaning: 'fall (rain, snow) (dictionary form)', note: 'Rain does not "do raining" in Japanese, it *falls*: {あめが ふる|ame ga furu|it rains}. A う-verb: ふります, ふらない, ふった, and {あめが ふっています|ame ga futte imasu|it\'s raining (right now)}.' },
    ]),
  ])

const kara = lesson('i6-kara', 'grammar', '〜から: because',
  'You know から as "from". Put it after a reason and it means "because". Unlike English, the reason comes *first*: "rain, because, I stay home". Japanese explains itself before it acts.',
  sentences('i6-kara', [
    { parts: [AME, DA, KARA, UCHI, DE, EIGA, WO, ['みます', 'watch', '見ます']], en: 'It\'s raining, so I\'ll watch a movie at home.', orders: [swap(8, [3, 4], [5, 6])], note: 'Noun + *だ* + から. Without the だ, あめから means "from the rain". Very poetic, very wrong.' },
    { parts: [KYOU, WA, ['さむいです', 'is cold', '寒いです', 'samui desu'], KARA, UCHI, NI, ['います', 'stay']], en: 'It\'s cold today, so I\'m staying home.', note: 'A polite form works before から too: さむい*です*から. Plain or polite, the reason still comes first.' },
    { parts: [KONO, ['みせ', 'shop', '店'], WA, ['やすい', 'cheap', '安い'], KARA, ['すきです', 'like', '好きです', 'suki desu']], en: 'I like this shop because it\'s cheap.', note: 'い-adjective + から, nothing in between. Never やすいだから: い-adjectives refuse だ, as always.' },
    { parts: [KINOU, AME, GA, ['ふった', 'fell (rain)', '降った'], KARA, ['サッカー', 'soccer'], or(WO, 'は'), ['しませんでした', 'didn\'t play', undefined, 'shimasen deshita']], en: 'It rained yesterday, so we didn\'t play soccer.', note: 'Plain past + から: {ふった|futta|fell}, the た-form of ふる. The tense lives in each half separately.' },
    { parts: [['コーヒー', 'coffee'], or(WA, 'を'), ['のまない', 'don\'t drink', '飲まない'], KARA, ['おちゃ', 'tea', 'お茶'], WO, ['ください', 'please']], en: 'I don\'t drink coffee, so tea, please.', note: 'Plain negative + から. を works too (コーヒーを のまない); は adds "coffee, as for that". Sensei drinks both and judges you for neither.' },
  ]),
  {
    pattern: [{ jp: 'reason', gloss: 'plain or polite' }, { jp: 'から', gloss: 'because', particle: true }, { jp: 'result', gloss: 'what happens' }],
    points: [
      '*Reason + から, result*: {あめだから、いきません|ame da kara, ikimasen|it\'s raining, so I\'m not going}. The reason always comes first.',
      'Before から, use any form: plain ({さむいから|samui kara|because it\'s cold}) or polite ({さむいですから|samui desu kara|because it\'s cold}). Polite sounds a touch more careful.',
      'Nouns and な-adjectives need *だ* (or です) before から: {あめだから|ame da kara|because it\'s rain}, {ひまだから|hima da kara|because I\'m free}. い-adjectives and verbs never take だ.',
      'から is direct, even a bit pushy. Fine for facts and friends. For excuses to your boss, wait for the next lesson.',
    ],
  })

const node = lesson('i6-node', 'grammar', '〜ので: because, softly',
  'ので also means "because", but softer. から says "here is my reason". ので says "it just so happens that...". It is the one for excuses, apologies and polite requests.',
  softNode(sentences('i6-node', [
    { parts: [AME, NA, NODE, KYOU, WA, ['いきません', 'won\'t go', '行きません']], en: 'It\'s raining, so I won\'t go today.', note: 'Noun + *な* + ので. Not だ: あめだので is wrong. ので wants な, like a な-adjective in front of a noun.' },
    { parts: [['にほんご', 'Japanese', '日本語'], or(GA, 'は'), ['へた', 'bad at', '下手'], NA, NODE, ['ゆっくり', 'slowly'], ['はなして', 'speak', '話して'], ['ください', 'please']], en: 'My Japanese is poor, so please speak slowly.', note: 'な-adjective + な + ので, then a polite request. The most useful excuse in this app. Use it shamelessly.' },
    { parts: [ASHITA, WA, AME, GA, ['ふる', 'falls (rain)', '降る'], NODE, UCHI, DE, ['べんきょうします', 'study', '勉強します', 'benkyou shimasu']], en: 'It\'s going to rain tomorrow, so I\'ll study at home.', note: 'Verbs go straight into ので in plain form: ふるので. から would work here too.' },
    { parts: [KONO, ['ほん', 'book', '本'], WA, ['おもしろい', 'interesting', '面白い'], NODE, ['まいにち', 'every day', '毎日'], ['よんで', 'read', '読んで'], ['います', '(is) …ing']], en: 'This book is interesting, so I\'m reading it every day.', note: 'い-adjective + ので, nothing in between.' },
    { parts: [KINOU, WA, ['げんき', 'well, healthy', '元気'], ['じゃなかった', 'wasn\'t (plain)', undefined, 'ja nakatta'], NODE, ['がっこう', 'school', '学校'], WO, ['やすみました', 'took off', '休みました']], en: 'I wasn\'t well yesterday, so I took the day off school.', note: 'The classic ので: an explanation you would give a teacher. {がっこうを やすむ|gakkō o yasumu|skip school (with a reason)}. Sensei has heard them all.' },
  ])),
  {
    pattern: [{ jp: 'plain form', gloss: 'reason' }, { jp: 'ので', gloss: 'because (soft)' }, { jp: 'result', gloss: 'what happens' }],
    points: [
      '*Verbs and い-adjectives*: plain form + ので: {ふるので|furu node|because it rains}, {おもしろいので|omoshiroi node|because it\'s interesting}.',
      '*Nouns and な-adjectives* take *な*: {あめなので|ame na node|because it\'s raining}, {へたなので|heta na node|because I\'m bad at it}. Compare あめ*だ*から. This is the one difference to remember.',
      'から vs ので: same meaning, different tone. から sounds like a firm reason; ので sounds like an explanation. With requests and apologies, ので is kinder.',
    ],
  })

const think = lesson('i6-think', 'vocab', 'Why, think, know',
  'Six words for asking why and saying what is in your head: why (two ways), think, know, don\'t know, and "so".',
  [
    ...words('i6-think', 'question', [
      { id: 'doushite', kana: 'どうして', meaning: 'why? (everyday)', note: 'Why, how come. The one you will actually say: {どうしてですか|dōshite desu ka|why?}. Answer with 〜からです, next lesson.' },
    ]),
    ...words('i6-think', 'opinion', [
      { id: 'naze', kana: 'なぜ', meaning: 'why? (formal)', note: 'Also "why", but stiffer: writing, the news, teachers. Same meaning as どうして. Understand both, say どうして.' },
      { id: 'omoimasu', kana: 'おもいます', written: '思います', meaning: 'think', note: 'Think. It rarely stands alone: an opinion comes first, then と: {いいと おもいます|ii to omoimasu|I think it\'s good}. Plain form: おもう. Kanji {思|omo|think} later in this unit.' },
      { id: 'shitteimasu', kana: 'しっています', written: '知っています', meaning: 'know', note: 'Know. Always in the ています form: {しっています|shitte imasu|I know}. The bare dictionary form しる means "find out", which is a different moment.' },
      { id: 'shirimasen', kana: 'しりません', written: '知りません', meaning: 'don\'t know', note: 'Don\'t know. The trap: it is *not* しっていません. Knowing is a state, not knowing is just しりません. Plain: しらない. Sensei says it about your homework a lot.' },
      { id: 'dakara', kana: 'だから', meaning: 'so, that\'s why', note: 'So, that\'s why. Starts a sentence that follows from the one before: {さむいです。だから、いきません|samui desu. dakara, ikimasen|it\'s cold. So I\'m not going}. It is literally だ + から.' },
    ]),
  ])

const why = lesson('i6-why', 'grammar', 'どうして? 〜からです',
  'Someone asks why. You answer with the reason + からです: "it is because...". Same から, now it ends the sentence.',
  sentences('i6-why', [
    { parts: [DOUSHITE, ['がっこう', 'school', '学校'], WO, ['やすみました', 'took off', '休みました'], KA], en: 'Why did you take the day off school?' },
    { parts: [['げんき', 'well, healthy', '元気'], ['じゃなかった', 'wasn\'t (plain)', undefined, 'ja nakatta'], or(KARA, 'の'), DESU], en: 'Because I wasn\'t well.', note: 'Reason + からです. Only the reason: the "I took the day off" part is already understood. (Explaining with のです also works.)' },
    { parts: [DOUSHITE, ['にほんご', 'Japanese', '日本語'], WO, ['べんきょうして', 'study', '勉強して', 'benkyou shite'], ['います', '(is) …ing'], KA], en: 'Why are you studying Japanese?', note: 'Everyone in Japan will ask you this. Have an answer ready. "Sensei made me" is not one.' },
    { parts: [['にほん', 'Japan', '日本'], NO, EIGA, GA, ['すき', 'like', '好き'], DA, KARA, DESU], en: 'Because I like Japanese movies.', note: 'な-adjective + *だ* + からです. すきから is wrong; すきだから is right.' },
    { parts: [DOUSHITE, KONO, ['みせ', 'shop', '店'], WA, ['にぎやか', 'lively, busy'], DESU, KA], en: 'Why is this shop so busy?' },
    { parts: [['やすい', 'cheap', '安い'], or(KARA, 'の'), DESU], en: 'Because it\'s cheap.', note: 'い-adjective + からです. The shortest honest answer in retail.' },
  ]),
  {
    pattern: [{ jp: 'どうして', gloss: 'why' }, { jp: '…か', gloss: 'question' }, { jp: '→ reason からです', gloss: 'because…' }],
    points: [
      'Ask with {どうして|dōshite|why} at the front: {どうして やすみましたか|dōshite yasumimashita ka|why did you take the day off?}. {なぜ|naze|why (formal)} works the same way, just stiffer.',
      'Answer with *reason + からです*: {やすいからです|yasui kara desu|because it\'s cheap}. Drop the part that everyone already knows.',
      'Same rules as before: nouns and な-adjectives need だ ({すきだからです|suki da kara desu|because I like it}), verbs and い-adjectives don\'t.',
      'Lazy (and casual) version: just the reason + から. {やすいから|yasui kara|because it\'s cheap}. Sensei accepts it from friends only.',
    ],
  })

const omou = lesson('i6-omou', 'grammar', '〜と おもいます: I think',
  'Japanese rarely states opinions flat out. It wraps them: plain form + と おもいます, "I think that...". Softer, safer, more Japanese. Even about the weather.',
  sentences('i6-omou', [
    { parts: [ASHITA, WA, AME, GA, ['ふる', 'falls (rain)', '降る'], TO, OMOIMASU], en: 'I think it\'ll rain tomorrow.', note: 'Plain form + と + おもいます. と here is a quotation mark: "it\'ll rain", I think.' },
    { parts: [KONO, ['りょうり', 'food, dish', '料理'], WA, ['おいしい', 'delicious', '美味しい'], TO, OMOIMASU], en: 'I think this food is delicious.', note: 'い-adjective + と おもいます. No だ, no です. Never おいしいですと.' },
    { parts: [TANAKA, WA, ['しんせつ', 'kind', '親切'], DA, TO, OMOIMASU], en: 'I think Tanaka-san is kind.', note: 'な-adjective + *だ* + と おもいます. Forget the だ and it falls apart.' },
    { parts: [SENSEI, WA, ['いま', 'now', '今'], ['としょかん', 'library', '図書館'], NI, ['いる', 'is (there)'], TO, OMOIMASU], en: 'I think the teacher is in the library now.', orders: [swap(8, [0, 1], [2, 2])], note: 'いる, not います: inside the と-part, verbs go plain. The politeness lives at the end, in おもいます.' },
    { parts: [SENSEI, WA, ['しっている', 'knows (plain)', '知っている', 'shitte iru'], TO, OMOIMASU], en: 'I think the teacher knows.', note: 'しっています goes plain too: しっている.' },
    { parts: [['なぜ', 'why'], SOU, OMOIMASU, KA], en: 'Why do you think so?', note: 'そう おもいます = "I think so". Asked with なぜ, it sounds a little like a job interview.' },
  ]),
  {
    pattern: [{ jp: 'plain form', gloss: 'opinion' }, { jp: 'と', gloss: 'that (quote)', particle: true }, { jp: 'おもいます', gloss: 'I think' }],
    points: [
      '*Plain form + と おもいます* = I think (that)...: {ふると おもいます|furu to omoimasu|I think it\'ll rain}, {おいしいと おもいます|oishii to omoimasu|I think it\'s delicious}.',
      'Nouns and な-adjectives need *だ*: {しんせつだと おもいます|shinsetsu da to omoimasu|I think he\'s kind}, {あめだと おもいます|ame da to omoimasu|I think it\'ll be rain}.',
      'The part before と is always plain, even in a polite sentence. Only おもいます at the end carries the politeness.',
      'おもいます is for *your* opinion. For someone else\'s, say they おもっています ("is thinking"), or just report what they said (two lessons from now).',
    ],
  })

const omowanai = lesson('i6-omowanai', 'grammar', 'I don\'t think...',
  'English says "I don\'t think it will rain". Japanese usually says "I think it won\'t rain": the ない goes inside, and おもいます stays positive.',
  sentences('i6-omowanai', [
    { parts: [TANAKA, WA, ['しらない', 'doesn\'t know', '知らない'], TO, OMOIMASU], en: 'I don\'t think Tanaka-san knows.', note: 'Plain negative of しる: しらない. Literally "I think Tanaka doesn\'t know".' },
    { parts: [ASHITA, WA, AME, or(GA, 'は'), ['ふらない', 'doesn\'t fall', '降らない'], TO, OMOIMASU], en: 'I don\'t think it\'ll rain tomorrow.', note: 'ふる → ふらない: う-verb, る moves to ら. あめは ふらない is fine too.' },
    { parts: [KONO, EIGA, WA, ['あまり', 'not very'], ['おもしろくない', 'isn\'t interesting', '面白くない'], TO, OMOIMASU], en: 'I don\'t think this movie is very interesting.', note: 'あまり + negative = "not very". The polite way to say a movie is bad. Japanese reviews are mostly made of this.' },
    { parts: [['あれ', 'that (over there)'], WA, TANAKA, NO, ['かさ', 'umbrella', '傘'], ['じゃない', 'isn\'t (plain)', undefined, 'ja nai'], TO, OMOIMASU], en: 'I don\'t think that\'s Tanaka-san\'s umbrella.', note: 'Noun + じゃない + と. The plain negative of だ, straight from Unit 1.' },
    { parts: [['わたし', 'I', '私'], WA, SOU, ['おもいません', 'don\'t think', '思いません']], en: 'I don\'t think so.', note: 'Here the negative is on おもう itself: a flat "I disagree". With わたしは in front, it says "*I*, personally, don\'t". Use with care. Or with Sensei.' },
    { parts: [['にほんご', 'Japanese', '日本語'], WA, ['むずかしい', 'difficult', '難しい'], TO, ['おもいません', 'don\'t think', '思いません'], KA], en: 'Don\'t you think Japanese is difficult?', note: '〜と おもいませんか = "don\'t you think...?": fishing for agreement. You will get it.' },
  ]),
  {
    pattern: [{ jp: '〜ない', gloss: 'not' }, { jp: 'と', gloss: 'that (quote)', particle: true }, { jp: 'おもいます', gloss: 'I think' }],
    points: [
      '"I don\'t think X" is usually *〜ないと おもいます*: {ふらないと おもいます|furanai to omoimasu|I don\'t think it\'ll rain}, {しらないと おもいます|shiranai to omoimasu|I don\'t think he knows}.',
      'Nouns and な-adjectives use *じゃない*: {かさじゃないと おもいます|kasa ja nai to omoimasu|I don\'t think it\'s an umbrella}. い-adjectives use くない: {おもしろくない|omoshirokunai|not interesting}.',
      '{そう おもいません|sō omoimasen|I don\'t think so} negates the thinking itself. It disagrees with someone, so it lands harder.',
      '{〜と おもいませんか|to omoimasen ka|don\'t you think...?} invites agreement. Very useful at parties and in complaints.',
    ],
  })

const itta = lesson('i6-itta', 'grammar', '〜と いいました: reporting what people said',
  'The と from おもいます also quotes speech. Plain form + と いいました = "said that...". This is how gossip, weather reports and teachers\' warnings travel.',
  sentences('i6-itta', [
    { parts: [SENSEI, WA, ['なん', 'what', '何'], TO, ['いいました', 'said', '言いました'], KA], en: 'What did the teacher say?', note: 'なん + と: "said what". Before と, なに becomes なん, same as before です.' },
    { parts: [ASHITA, ['がっこう', 'school', '学校'], or(GA, 'は'), ['ない', 'there isn\'t'], TO, ['いいました', 'said', '言いました']], en: 'He said there\'s no school tomorrow.', note: 'The reported part is plain: ない, not ありません. The tense of いいました covers the saying, not the school.' },
    { parts: [['てんきよほう', 'weather forecast', '天気予報', 'tenki yohou'], or(WA, 'で'), ASHITA, WA, AME, DA, TO, ['いっていました', 'was saying', '言っていました', 'itte imashita']], en: 'The weather forecast was saying it\'ll rain tomorrow.', note: 'Noun + だ + と. いっていました ("was saying") is how you pass on a message or a forecast. てんきよほう*で* ("on the forecast") works too.' },
    { parts: [MARIA, WA, ['さかな', 'fish', '魚'], GA, ['すき', 'like', '好き'], DA, TO, ['いいました', 'said', '言いました']], en: 'Maria said she likes fish.', note: 'すきだ + と. Japanese does not change "I" to "she" in reported speech; the plain form does the reporting.' },
    { parts: [TANAKA, WA, KINOU, EIGA, WO, ['みた', 'watched', '見た'], TO, ['いいました', 'said', '言いました']], en: 'Tanaka-san said he watched a movie yesterday.', note: 'Plain past + と いいました. Careful in speech: the plain form いった means both "said" and "went". Japanese finds this hilarious.' },
    { parts: [['ともだち', 'friend', '友達'], WA, KONO, ['みせ', 'shop', '店'], or(GA, 'は'), ['やすい', 'cheap', '安い'], TO, ['いっていました', 'was saying', '言っていました', 'itte imashita']], en: 'My friend was saying this shop is cheap.' },
  ]),
  {
    pattern: [{ jp: 'plain form', gloss: 'what was said' }, { jp: 'と', gloss: 'that (quote)', particle: true }, { jp: 'いいました', gloss: 'said' }],
    points: [
      '*Plain form + と いいました* = (someone) said that...: {あめだと いいました|ame da to iimashita|he said it\'ll rain}, {こないと いいました|konai to iimashita|she said she isn\'t coming}.',
      '*いっていました* ("was saying") is the usual way to pass on a message: {せんせいが 〜と いっていました|sensei ga ... to itte imashita|the teacher was saying that...}.',
      'Same rules as おもいます: nouns and な-adjectives need だ before と. The quoted part never takes です / ます.',
      'Ask with *なんと*: {なんと いいましたか|nan to iimashita ka|what did they say?}.',
    ],
  })

const kanji = kanjiFor('i6-kanji')
const kanjiLesson = lesson('i6-kanji', 'kanji', 'Kanji: think, know, sky, spirit, rain, origin',
  'Six kanji for this unit. Two of them team up twice: {天気|tenki|weather} is "sky spirit", and {元気|genki|healthy} is "original spirit". Japanese thinks the weather has moods. Have you met the weather?',
  [
    kanji('思', 'think', [{ kana: 'おも', where: 'in {思います|omoimasu|think}' }],
      [{ written: '思います', kana: 'おもいます', meaning: 'think' }],
      'A rice field ({田|ta|rice field}) on top of a heart ({心|kokoro|heart}): the farmer\'s heart, worrying about the field. Thinking, the anxious kind.'),
    kanji('知', 'know', [{ kana: 'し', where: 'in {知っています|shitte imasu|know}' }],
      [{ written: '知っています', kana: 'しっています', meaning: 'know' }, { written: '知りません', kana: 'しりません', meaning: 'don\'t know' }],
      'An arrow ({矢|ya|arrow}) next to a mouth ({口|kuchi|mouth}): when you know, the answer flies out of your mouth like an arrow. When you don\'t, it is しりません.'),
    kanji('天', 'heaven, sky', [{ kana: 'てん', where: 'in {天気|tenki|weather}' }],
      [{ written: '天気', kana: 'てんき', meaning: 'weather' }, { written: '天気予報', kana: 'てんきよほう', meaning: 'weather forecast' }],
      'A big person ({大|dai|big}) with one more line above the head: the thing even bigger than big. The sky.'),
    kanji('気', 'spirit, air, energy', [{ kana: 'き', where: 'in {天気|tenki|weather} and {元気|genki|healthy}' }],
      [{ written: '天気', kana: 'てんき', meaning: 'weather' }, { written: '元気', kana: 'げんき', meaning: 'healthy, energetic' }],
      'Steam curling up and drifting off: air, breath, spirit, mood. The sky\'s mood is the weather; your own original spirit is being healthy.'),
    kanji('雨', 'rain', [{ kana: 'あめ', where: 'in {雨|ame|rain}' }],
      [{ written: '雨', kana: 'あめ', meaning: 'rain' }],
      'A line of sky, a cloud hanging from it, and four drops falling inside. One of the few kanji that is exactly what it looks like.'),
    kanji('元', 'origin, source', [{ kana: 'げん', where: 'in {元気|genki|healthy}' }],
      [{ written: '元気', kana: 'げんき', meaning: 'healthy, energetic' }],
      'Two lines for a head, on two legs: a person at the very start, before life wore them down. {元気|genki|healthy} is your original energy. Sensei lost it years ago.'),
  ])

const rain = lesson('i6-rain', 'grammar', 'Put it together: a rainy day',
  'Maria and Tanaka had plans. Then it rained. Reasons, a weather report from a teacher, and an opinion about a movie: the whole unit in one wet afternoon.',
  sentences('i6-rain', [
    { parts: [AME, NA, NODE, UCHI, DE, EIGA, WO, ['みましょう', 'let\'s watch', '見ましょう']], en: 'It\'s raining, so let\'s watch a movie at home.', orders: [swap(8, [3, 4], [5, 6])] },
    { parts: [['でも、', 'but,'], SENSEI, WA, AME, or(GA, 'は'), ['ふらない', 'doesn\'t fall', '降らない'], TO, ['いっていました', 'was saying', '言っていました', 'itte imashita']], en: 'But the teacher was saying it wouldn\'t rain.', note: 'Passing on what the teacher said. The rain did not get the message.' },
    { parts: [SENSEI, WA, ['てんきよほう', 'weather forecast', '天気予報', 'tenki yohou'], ['じゃありません', 'isn\'t', undefined, 'ja arimasen']], en: 'The teacher isn\'t the weather forecast.', note: 'Maria has a point. Sensei is not the weather forecast either, but is right more often.' },
    { parts: [KONO, EIGA, WA, ['おもしろい', 'interesting', '面白い'], TO, OMOIMASU], en: 'I think this movie is interesting.' },
    { parts: [DOUSHITE, SOU, OMOIMASU, KA], en: 'How come you think so?' },
    { parts: [['ともだち', 'friend', '友達'], GA, ['おもしろい', 'interesting', '面白い'], TO, ['いっていました', 'was saying', '言っていました', 'itte imashita'], KARA], en: 'Because a friend was saying it\'s interesting.', note: 'A whole reported sentence as the reason, then から. Polite form before から is fine. Evidence: weak. Confidence: total.' },
  ]),
  {
    pattern: [{ jp: '〜から / 〜ので', gloss: 'because' }, { jp: '〜と おもいます', gloss: 'I think' }, { jp: '〜と いっていました', gloss: 'was saying' }],
    points: [
      'Give reasons with から or ので: {あめなので|ame na node|since it\'s raining} sounds gentler than {あめだから|ame da kara|because it\'s raining}.',
      'Pass on what someone said with plain form + {といっていました|to itte imashita|was saying that}.',
      'Share opinions with plain form + {とおもいます|to omoimasu|I think}, and ask for the reason with {どうして|dōshite|why}. Answer with から, and try to have better evidence than Maria.',
    ],
    dialogue: [['Maria', 's:i6-rain-1'], ['Tanaka', 's:i6-rain-2'], ['Maria', 's:i6-rain-3'], ['Maria', 's:i6-rain-4'], ['Tanaka', 's:i6-rain-5'], ['Maria', 's:i6-rain-6']],
  })

export const INTER6: Unit = {
  id: 'i6',
  level: 'intermediate',
  n: 6,
  title: 'Reasons & opinions',
  canDo: 'give reasons, ask why, say what you think, and pass on what other people said',
  jp: '理由と意見',
  romaji: 'riyū to iken',
  meaning: 'reasons and opinions',
  blurb: 'Saying why and what you think: weather words, から and ので (because), どうして / なぜ answered with 〜からです, 〜と おもいます (I think), 〜ないと おもいます and 〜と おもいません, reported speech with 〜と いいました / いっていました, and six kanji: 思 知 天 気 雨 元.',
  lessons: [weather, kara, node, think, why, omou, omowanai, itta, kanjiLesson, rain],
  test: { size: 20, pass: 0.8 },
}
