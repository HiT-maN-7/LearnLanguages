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

// ---------- N4 vocabulary: school, study, the mind, health ----------

const school = lesson('i6-v1', 'vocab', 'Words: school and university',
  'Every reason needs a setting, and for most excuses that setting is school. Here is the Japanese school ladder, the people on it, and the big moments: getting in, getting out, and running abroad.',
  [
    ...words('i6-v1', 'place', [
      { id: 'shougakkou', kana: 'しょうがっこう', written: '小学校', meaning: 'elementary school', note: 'Elementary school: {しょう|shō|small} + {がっこう|gakkō|school}. Six years, a giant school bag, and the last time anyone praised your handwriting.' },
      { id: 'chuugakkou', kana: 'ちゅうがっこう', written: '中学校', meaning: 'junior high school', note: 'Junior high: the "middle" school, three years. Often shortened to {ちゅうがく|chūgaku|junior high}.' },
      { id: 'koukou', kana: 'こうこう', written: '高校', meaning: 'high school', note: 'High school, short for "high-level school". Two long お sounds: こう-こう. Shorten them to ここ and you have just said "here".' },
      { id: 'daigaku', kana: 'だいがく', written: '大学', meaning: 'university, college', note: 'University: "big learning". You {だいがくに いく|daigaku ni iku|go to university}. Getting in is the hard part: see {にゅうがくする|nyūgaku suru|enter a school} below.' },
    ]),
    ...words('i6-v1', 'person', [
      { id: 'daigakusei', kana: 'だいがくせい', written: '大学生', meaning: 'university student', note: '{だいがく|daigaku|university} + {がくせい|gakusei|student}. Famous in Japan for sleeping through morning classes.' },
      { id: 'ryuugakusei', kana: 'りゅうがくせい', written: '留学生', meaning: 'international student', note: 'A student from abroad. If you study in Japan, this is you. Note the small ゅ: りゅう, not りゆう (that one means "reason", later in this unit).' },
    ]),
    ...words('i6-v1', 'dictform', [
      { id: 'nyuugakusuru', kana: 'にゅうがくする', written: '入学する', romaji: 'nyuugaku suru', alt: ['nyuugakusuru'], meaning: 'start school, enter a school', note: '{だいがくに にゅうがくする|daigaku ni nyūgaku suru|enter university}: the school takes に. ます form: にゅうがくします. In Japan this happens in April, ideally under cherry blossoms.' },
      { id: 'sotsugyousuru', kana: 'そつぎょうする', written: '卒業する', romaji: 'sotsugyou suru', alt: ['sotsugyousuru'], meaning: 'graduate', note: 'Graduate. The school takes を, because you are leaving it: {こうこうを そつぎょうする|kōkō o sotsugyō suru|graduate from high school}. ます form: そつぎょうします.' },
      { id: 'ryuugakusuru', kana: 'りゅうがくする', written: '留学する', romaji: 'ryuugaku suru', alt: ['ryuugakusuru'], meaning: 'study abroad', note: 'Study abroad: {にほんに りゅうがくする|nihon ni ryūgaku suru|study abroad in Japan}. ます form: りゅうがくします. The person doing it is a {りゅうがくせい|ryūgakusei|international student}.' },
    ]),
  ])

const inClass = lesson('i6-v2', 'vocab', 'Words: in class',
  'The vocabulary of the classroom: the things on your desk, the things on the board, and the things you were supposed to do last night.',
  [
    ...words('i6-v2', 'study', [
      { id: 'jugyou', kana: 'じゅぎょう', written: '授業', meaning: 'class, lesson (at school)', note: 'A class or lesson: {じゅぎょうが ある|jugyō ga aru|have class}. Sensei\'s are famously gripping. Please stop yawning.' },
      { id: 'shukudai', kana: 'しゅくだい', written: '宿題', meaning: 'homework', note: 'Homework. You "do" it with する: {しゅくだいを する|shukudai o suru|do homework}. "The dog ate it" is not a valid reason in any language.' },
      { id: 'kyoukasho', kana: 'きょうかしょ', written: '教科書', meaning: 'textbook', note: 'Textbook: "teach + subject + book". Its first kanji is the {おしえる|oshieru|teach} one, read きょう here.' },
      { id: 'jisho', kana: 'じしょ', written: '辞書', meaning: 'dictionary', note: 'Dictionary. {じしょで しらべる|jisho de shiraberu|look it up in a dictionary}: で, because the dictionary is your tool. Or your phone. Sensei will pretend not to notice.' },
      { id: 'bun-sentence', kana: 'ぶん', written: '文', meaning: 'sentence', note: 'A sentence. Short and plain: {ぶんを かく|bun o kaku|write a sentence}. Everything you built in the sentence builder was one of these.' },
      { id: 'ji-character', kana: 'じ', written: '字', meaning: 'written character; handwriting', note: 'A written character, and also your handwriting: {じが きれいですね|ji ga kirei desu ne|your handwriting is beautiful}. If someone says this, you have probably earned it.' },
      { id: 'sakubun', kana: 'さくぶん', written: '作文', meaning: 'essay, composition', note: 'A school essay: "made sentences". {さくぶんを かく|sakubun o kaku|write an essay}. Topic, always: "my summer holiday".' },
      { id: 'bunpou', kana: 'ぶんぽう', written: '文法', meaning: 'grammar', note: 'Grammar. Note the ぽ: ぶん + ほう becomes ぶん*ぽう*. After ん, a は-row sound often turns into ぱ-row. Grammar, following rules even in its own name.' },
      { id: 'imi', kana: 'いみ', written: '意味', meaning: 'meaning', note: 'Meaning. The question you will ask most: {これは どういう いみですか|kore wa dō iu imi desu ka|what does this mean?}.' },
    ]),
    ...words('i6-v2', 'dictform', [
      { id: 'renshuusuru', kana: 'れんしゅうする', written: '練習する', romaji: 'renshuu suru', alt: ['renshuusuru'], meaning: 'practise', note: 'Practise: {まいにち れんしゅうする|mainichi renshū suru|practise every day}. ます form: れんしゅうします. Which is exactly what this app is. You are welcome.' },
      { id: 'fukushuusuru', kana: 'ふくしゅうする', written: '復習する', romaji: 'fukushuu suru', alt: ['fukushuusuru'], meaning: 'review (what you learned)', note: 'Go back over what you studied. ます form: ふくしゅうします. Your review queue is literally this word. It is waiting.' },
      { id: 'setsumeisuru', kana: 'せつめいする', written: '説明する', romaji: 'setsumei suru', alt: ['setsumeisuru'], meaning: 'explain', note: 'Explain: {もう いちど せつめいして ください|mō ichido setsumei shite kudasai|please explain once more}. The teacher\'s job, and your best request.' },
      { id: 'honyakusuru', kana: 'ほんやくする', written: '翻訳する', romaji: 'hon\'yaku suru', alt: ['honyaku suru', 'honyakusuru', 'hon\'yakusuru'], meaning: 'translate', note: 'Translate: {えいごを にほんごに ほんやくする|eigo o nihongo ni hon\'yaku suru|translate English into Japanese}. ます form: ほんやくします. ん then や: ほん-やく, not ほにゃく.' },
    ]),
  ])

const tests = lesson('i6-v3', 'vocab', 'Words: exams and questions',
  'The words that keep students up at night: exams, questions, scores, mistakes, and the homework that comes before and after class.',
  [
    ...words('i6-v3', 'study', [
      { id: 'shiken', kana: 'しけん', written: '試験', meaning: 'exam', note: 'An exam: {しけんを うける|shiken o ukeru|take an exam}. The JLPT is one. Sensei suggests you look slightly less relaxed.' },
      { id: 'mondai', kana: 'もんだい', written: '問題', meaning: 'problem; question (on a test)', note: 'A problem, and also a question on a test. {もんだいない|mondai nai|no problem}: say it with confidence, even when untrue.' },
      { id: 'shitsumon', kana: 'しつもん', written: '質問', meaning: 'question (that you ask)', note: 'A question someone asks. Add する to ask one: {しつもんしても いいですか|shitsumon shite mo ii desu ka|may I ask a question?}. A test question is a もんだい, not this.' },
      { id: 'ten-point', kana: 'てん', written: '点', meaning: 'point, mark (score)', note: 'A point or mark on a test: {ひゃくてん|hyakuten|100 points}, the Japanese "full marks". Also a dot. Your score is not a dot. Probably.' },
      { id: 'machigai', kana: 'まちがい', written: '間違い', meaning: 'mistake', note: 'A mistake: {まちがいが おおい|machigai ga ōi|lots of mistakes}. The noun from {まちがえる|machigaeru|make a mistake}. Sensei circles these in red, lovingly.' },
      { id: 'repooto', kana: 'レポート', meaning: 'report, paper (for a class)', note: 'A written assignment, a term paper: {レポートを かく|repōto o kaku|write a paper}. Usually due tomorrow. Usually started tonight.' },
    ]),
    ...words('i6-v3', 'dictform', [
      { id: 'ukeru', kana: 'うける', written: '受ける', meaning: 'sit, take (an exam)', note: 'Take an exam: {しけんを うける|shiken o ukeru|take an exam}. る-verb: うけます. You take it; whether you pass is another verb entirely.' },
      { id: 'yoshuusuru', kana: 'よしゅうする', written: '予習する', romaji: 'yoshuu suru', alt: ['yoshuusuru'], meaning: 'prepare for a lesson', note: 'Study a lesson *before* class. ます form: よしゅうします. Its partner {ふくしゅうする|fukushū suru|review} comes after. Sensei has met three students who did both.' },
    ]),
  ])

const subjects = lesson('i6-v4', 'vocab', 'Words: university subjects',
  'What do you study? Here are the subjects, plus research, lectures and your major: everything you need to answer the question every Japanese person will ask a student.',
  [
    ...words('i6-v4', 'study', [
      { id: 'senmon', kana: 'せんもん', written: '専門', meaning: 'major, speciality', note: 'Your major or field: {せんもんは なんですか|senmon wa nan desu ka|what\'s your major?}. Also a professional\'s speciality.' },
      { id: 'kougi', kana: 'こうぎ', written: '講義', meaning: 'lecture', note: 'A university lecture: one person talks, two hundred people take notes, three are awake.' },
      { id: 'bungaku', kana: 'ぶんがく', written: '文学', meaning: 'literature', note: 'Literature: "writing + learning". {にほんの ぶんがく|nihon no bungaku|Japanese literature}. Long, beautiful, and usually sad.' },
      { id: 'kagaku', kana: 'かがく', written: '科学', meaning: 'science', note: 'Science. Careful: chemistry sounds exactly the same. People sometimes call chemistry "bake-gaku" just to tell them apart.' },
      { id: 'suugaku', kana: 'すうがく', written: '数学', meaning: 'maths, mathematics', note: 'Maths: "number learning". Long う: すう. Sensei\'s favourite subject to avoid.' },
      { id: 'chiri', kana: 'ちり', written: '地理', meaning: 'geography', note: 'Geography: "the logic of the land". Short and sweet: ち-り. Useful for finding Japan on a map. Sensei has seen your maps.' },
      { id: 'bijutsu', kana: 'びじゅつ', written: '美術', meaning: 'art (fine art)', note: 'Art, as a subject or in a museum: {びじゅつかん|bijutsukan|art museum}. Your doodles in the margin do not count.' },
    ]),
    ...words('i6-v4', 'dictform', [
      { id: 'kenkyuusuru', kana: 'けんきゅうする', written: '研究する', romaji: 'kenkyuu suru', alt: ['kenkyuusuru'], meaning: 'research, do research', note: 'Research: {れきしを けんきゅうする|rekishi o kenkyū suru|research history}. ます form: けんきゅうします. Long う at the end: けんきゅう.' },
    ]),
  ])

const mind = lesson('i6-v5', 'vocab', 'Words: the mind',
  'The inside of your head: heart, feelings, moods and interests, reasons, opinions and ideas, the raw material of this whole unit. Plus worry, relief, delight and surprise.',
  [
    ...words('i6-v5', 'feeling', [
      { id: 'kokoro', kana: 'こころ', written: '心', meaning: 'heart, mind', note: 'Heart, in the emotional sense: mind, spirit, soul. Your body\'s heart pumps blood; your こころ is where songs come from.' },
      { id: 'kimochi', kana: 'きもち', written: '気持ち', meaning: 'feeling', note: 'A feeling: {きもちが いい|kimochi ga ii|it feels good}. A hot bath, a clean room, Sensei\'s approval.' },
      { id: 'kibun', kana: 'きぶん', written: '気分', meaning: 'mood', note: 'Your mood: {きぶんが いい|kibun ga ii|I feel good}. {きぶんが わるい|kibun ga warui|I feel sick} is about your body, not your temper.' },
      { id: 'kyoumi', kana: 'きょうみ', written: '興味', meaning: 'interest (in something)', note: 'Interest: {にほんに きょうみが ある|nihon ni kyōmi ga aru|be interested in Japan}. The thing takes に, and the interest "exists".' },
    ]),
    ...words('i6-v5', 'opinion', [
      { id: 'iken', kana: 'いけん', written: '意見', meaning: 'opinion', note: 'An opinion: {あなたの いけんは?|anata no iken wa|your opinion?}. Japanese meetings collect these politely, then do what the boss wanted.' },
      { id: 'riyuu', kana: 'りゆう', written: '理由', meaning: 'reason', note: 'A reason: {りゆうは なんですか|riyū wa nan desu ka|what is the reason?}. Three syllables: り-ゆ-う. Squash it into りゅう and you get "dragon".' },
      { id: 'kangae', kana: 'かんがえ', written: '考え', meaning: 'idea, thought', note: 'An idea or way of thinking: {いい かんがえですね|ii kangae desu ne|good idea!}. The noun from {かんがえる|kangaeru|think about}.' },
    ]),
    ...words('i6-v5', 'dictform', [
      { id: 'shinpaisuru', kana: 'しんぱいする', written: '心配する', romaji: 'shinpai suru', alt: ['shinpaisuru'], meaning: 'worry', note: 'Worry. ます form: しんぱいします. {しんぱいしないで|shinpai shinaide|don\'t worry}. Also a noun: {しけんが しんぱいです|shiken ga shinpai desu|I\'m worried about the exam}.' },
      { id: 'anshinsuru', kana: 'あんしんする', written: '安心する', romaji: 'anshin suru', alt: ['anshinsuru'], meaning: 'feel relieved', note: 'Feel relieved, stop worrying: the opposite of しんぱいする. ます form: あんしんします. What you do when the exam results come out fine.' },
      { id: 'kiotsukeru', kana: 'きをつける', written: '気をつける', romaji: 'ki o tsukeru', alt: ['kiotsukeru', 'kiwotsukeru'], meaning: 'watch out, take care', note: 'Be careful: {くるまに きを つけて|kuruma ni ki o tsukete|watch out for cars}. The danger takes に. る-verb: きを つけます. Mothers say it every morning.' },
      { id: 'yorokobu', kana: 'よろこぶ', written: '喜ぶ', meaning: 'be delighted', note: 'Be delighted, show joy. う-verb: よろこびます. Often about other people: {ははが よろこびました|haha ga yorokobimashita|my mother was delighted}.' },
      { id: 'odoroku', kana: 'おどろく', written: '驚く', meaning: 'be surprised', note: 'Be surprised. う-verb: おどろきます. {ニュースに おどろく|nyūsu ni odoroku|be surprised at the news}: the cause takes に.' },
    ]),
  ])

const character = lesson('i6-v6', 'vocab', 'Words: school life, the hard parts',
  'Report-card words: the keen student, the careful handwriting, the complicated grammar, the impossible homework. Plus what teachers do about you: praise and scold.',
  [
    ...words('i6-v6', 'adjective', [
      { id: 'nesshin', kana: 'ねっしん', written: '熱心', meaning: 'keen, eager', note: 'な-adjective: enthusiastic, devoted. Literally "hot heart". {ねっしんに べんきょうする|nesshin ni benkyō suru|study eagerly}: add に to use it as an adverb.' },
      { id: 'teinei', kana: 'ていねい', written: '丁寧', meaning: 'polite; careful', note: 'な-adjective: polite, and also careful, thorough: {ていねいに かく|teinei ni kaku|write carefully}. The ます form is called the ていねい (polite) form, for exactly this reason.' },
      { id: 'fukuzatsu', kana: 'ふくざつ', written: '複雑', meaning: 'complicated', note: 'な-adjective: complicated, complex. {ふくざつな ぶんぽう|fukuzatsu na bunpō|complicated grammar}. Japanese grammar is not ふくざつ. It is just different. Keep telling yourself that.' },
      { id: 'taihen', kana: 'たいへん', written: '大変', meaning: 'tough, a lot of trouble', note: 'な-adjective: hard work, rough. {たいへんですね|taihen desu ne|that must be tough}: the sympathy line. Also "very" in formal speech.' },
      { id: 'muri', kana: 'むり', written: '無理', meaning: 'impossible, too much', note: 'な-adjective: impossible, unreasonable. {むりです|muri desu|no way, can\'t be done}. {むりしないで|muri shinaide|don\'t overdo it}: what friends say when you are sick.' },
      { id: 'fuben', kana: 'ふべん', written: '不便', meaning: 'inconvenient', note: 'な-adjective: the opposite of {べんり|benri|convenient}. ふ means "not". {えきから とおくて ふべんです|eki kara tōkute fuben desu|far from the station, so inconvenient}.' },
      { id: 'hitsuyou', kana: 'ひつよう', written: '必要', meaning: 'necessary', note: 'な-adjective: needed. {パスポートが ひつようです|pasupōto ga hitsuyō desu|you need a passport}: the needed thing takes が.' },
    ]),
    ...words('i6-v6', 'dictform', [
      { id: 'homeru', kana: 'ほめる', written: '褒める', meaning: 'praise', note: 'Praise. る-verb: ほめます. {こどもを ほめる|kodomo o homeru|praise a child}. Teachers do it too, in theory. Enjoy it when it happens.' },
      { id: 'shikaru', kana: 'しかる', written: '叱る', meaning: 'scold, tell off', note: 'Scold. う-verb: しかります, しからない. The more common event, statistically.' },
    ]),
  ])

const health = lesson('i6-v7', 'vocab', 'Words: being ill',
  'The best reasons are medical ones. Colds, fevers, medicine and hospitals: the vocabulary of every sick note, real or creative.',
  [
    ...words('i6-v7', 'health', [
      { id: 'byouki', kana: 'びょうき', written: '病気', meaning: 'illness; sick', note: 'Illness, and being ill: {びょうきに なる|byōki ni naru|get sick}. It is a noun: {びょうきです|byōki desu|I\'m sick}. The ょ is small: びょう, two beats, not three.' },
      { id: 'kaze-cold', kana: 'かぜ', written: '風邪', meaning: 'a cold (illness)', note: 'A cold. Same sound as "wind", different kanji. You catch one with ひく: {かぜを ひく|kaze o hiku|catch a cold}. Yes, the same verb as playing the piano.' },
      { id: 'netsu', kana: 'ねつ', written: '熱', meaning: 'fever, temperature', note: 'A fever: {ねつが ある|netsu ga aru|have a fever}. The fever "exists". The classic reason for missing school, ahead of the dog.' },
      { id: 'kusuri', kana: 'くすり', written: '薬', meaning: 'medicine (drug)', note: 'Medicine. You *drink* it: {くすりを のむ|kusuri o nomu|take medicine}, even pills. Japanese is very consistent about this.' },
      { id: 'kega', kana: 'けが', meaning: 'injury', note: 'An injury: {けがを する|kega o suru|get hurt}. Usually written in kana. Running in the corridor is the usual cause, according to every school poster.' },
      { id: 'guai', kana: 'ぐあい', written: '具合', meaning: 'condition (how you feel)', note: 'How you are doing, physically: {ぐあいが わるい|guai ga warui|I feel unwell}. {ぐあいは どうですか|guai wa dō desu ka|how are you feeling?}.' },
      { id: 'chuusha-injection', kana: 'ちゅうしゃ', written: '注射', meaning: 'injection, shot', note: 'An injection. {ちゅうしゃを する|chūsha o suru|give a shot}. Same sound as "parking": context will tell you whether to roll up a sleeve or find a space.' },
      { id: 'omimai', kana: 'おみまい', written: 'お見舞い', meaning: 'visit to a sick person', note: 'Visiting someone who is ill, or the gift you bring: {おみまいに いく|omimai ni iku|go to visit (a sick person)}. Bring fruit. Never a potted plant: it "takes root", like the illness.' },
    ]),
    ...words('i6-v7', 'dictform', [
      { id: 'nyuuinsuru', kana: 'にゅういんする', written: '入院する', romaji: 'nyuuin suru', alt: ['nyuuinsuru'], meaning: 'go into hospital', note: 'Be admitted to hospital. ます form: にゅういんします. Same first kanji as {にゅうがくする|nyūgaku suru|start school}: you "enter" both.' },
      { id: 'taiinsuru', kana: 'たいいんする', written: '退院する', romaji: 'taiin suru', alt: ['taiinsuru'], meaning: 'leave hospital', note: 'Be discharged from hospital. ます form: たいいんします. Double い: たい-いん. The happier of the two hospital verbs.' },
      { id: 'naoru', kana: 'なおる', written: '治る', meaning: 'get better (from illness)', note: 'Get better, heal. う-verb: なおります. The illness is the subject: {かぜが なおった|kaze ga naotta|my cold got better}.' },
    ]),
  ])

const opinions = lesson('i6-v8', 'vocab', 'Words: reasons and opinions',
  'Words that hold an opinion together: for example, mainly, probably, of course, as I thought. Plus agreeing, disagreeing, and the all-purpose excuse: "I have something to do".',
  [
    ...words('i6-v8', 'adverb', [
      { id: 'omoni', kana: 'おもに', written: '主に', meaning: 'mainly, mostly', note: 'Mainly: {おもに にほんごを べんきょうして います|omo ni nihongo o benkyō shite imasu|I\'m mainly studying Japanese}. Not related to {おもい|omoi|heavy}, despite the sound.' },
      { id: 'tatoeba', kana: 'たとえば', written: '例えば', meaning: 'for example', note: 'For example. Put it before the example: {たとえば すしや てんぷら|tatoeba sushi ya tenpura|for example, sushi and tempura}.' },
      { id: 'tabun', kana: 'たぶん', meaning: 'probably, maybe', note: 'Probably. It loves to team up with と おもいます: {たぶん あめだと おもいます|tabun ame da to omoimasu|I think it will probably rain}. Usually written in kana.' },
      { id: 'mochiron', kana: 'もちろん', meaning: 'of course', note: 'Of course. Works alone as an answer: "Did you do the homework?" "{もちろん|mochiron|of course}." Sensei will check.' },
      { id: 'yappari', kana: 'やっぱり', meaning: 'as I thought; after all', note: 'As expected, after all: {やっぱり あめだ|yappari ame da|it\'s raining, just as I thought}. The formal version is やはり; people say やっぱり.' },
    ]),
    ...words('i6-v8', 'dictform', [
      { id: 'sanseisuru', kana: 'さんせいする', written: '賛成する', romaji: 'sansei suru', alt: ['sanseisuru'], meaning: 'agree, be in favour', note: 'Agree with an idea: {その いけんに さんせいする|sono iken ni sansei suru|agree with that opinion}. The idea takes に. ます form: さんせいします.' },
      { id: 'hantaisuru', kana: 'はんたいする', written: '反対する', romaji: 'hantai suru', alt: ['hantaisuru'], meaning: 'be against, oppose', note: 'Be against: {その けいかくに はんたいする|sono keikaku ni hantai suru|oppose that plan}. Also takes に. ます form: はんたいします. Said politely, it still stings.' },
    ]),
    ...words('i6-v8', 'noun', [
      { id: 'jibun', kana: 'じぶん', written: '自分', meaning: 'oneself, myself', note: 'Oneself: {じぶんで する|jibun de suru|do it yourself}. Whose "self" depends on who the sentence is about. {じぶんの いけん|jibun no iken|your own opinion}.' },
      { id: 'youji', kana: 'ようじ', written: '用事', meaning: 'errand, something to do', note: 'Something you have to do. {ようじが あるので…|yōji ga aru node|I have something to do, so...}: the vaguest, most unbeatable excuse in Japan. Nobody asks what it is.' },
    ]),
  ])

const feelings = lesson('i6-v9', 'vocab', 'Words: feelings',
  'The feelings behind your reasons: happy, sad, lonely, embarrassed, scared, tired. Plus trying hard, failing, and the strict teacher who caused both.',
  [
    ...words('i6-v9', 'feeling', [
      { id: 'ureshii', kana: 'うれしい', meaning: 'happy, glad', note: 'Happy, glad, about something that happened: {プレゼントを もらって うれしい|purezento o moratte ureshii|happy to get a present}. Usually written in kana.' },
      { id: 'kanashii', kana: 'かなしい', written: '悲しい', meaning: 'sad', note: 'Sad: {かなしい えいが|kanashii eiga|a sad movie}. An い-adjective.' },
      { id: 'sabishii', kana: 'さびしい', written: '寂しい', meaning: 'lonely', note: 'Lonely, missing someone: {かぞくが いなくて さびしい|kazoku ga inakute sabishii|lonely without my family}. Common for {りゅうがくせい|ryūgakusei|international students}.' },
      { id: 'hazukashii', kana: 'はずかしい', written: '恥ずかしい', meaning: 'embarrassed, embarrassing', note: 'Embarrassed, or embarrassing: calling your teacher "Mum". An い-adjective, felt by everyone at least once a lesson.' },
      { id: 'kowai', kana: 'こわい', written: '怖い', meaning: 'scary; scared', note: 'Scary, or scared: {こわい えいが|kowai eiga|a scary movie}, {じしんが こわい|jishin ga kowai|I\'m scared of earthquakes}. Sensei is こわい. On purpose.' },
      { id: 'zannen', kana: 'ざんねん', written: '残念', meaning: 'too bad, a shame', note: 'Too bad, a pity: {ざんねんですね|zannen desu ne|that\'s a shame}. The polite reply when someone can\'t come.' },
    ]),
    ...words('i6-v9', 'adjective', [
      { id: 'majime', kana: 'まじめ', written: '真面目', meaning: 'serious, hard-working', note: 'Serious, diligent: {まじめな がくせい|majime na gakusei|a hard-working student}. A な-adjective. Sensei would like to meet one.' },
      { id: 'taisetsu', kana: 'たいせつ', written: '大切', meaning: 'important, precious', note: 'Important, precious, to be treated with care: {たいせつな ひと|taisetsu na hito|someone dear to you}. A な-adjective.' },
      { id: 'kibishii', kana: 'きびしい', written: '厳しい', meaning: 'strict, harsh', note: 'Strict, harsh: {きびしい せんせい|kibishii sensei|a strict teacher}. You have one. You are welcome.' },
    ]),
    ...words('i6-v9', 'dictform', [
      { id: 'tsukareru', kana: 'つかれる', written: '疲れる', meaning: 'get tired', note: 'Get tired, a る-verb, usually as {つかれた|tsukareta|I\'m tired}. Japan\'s favourite word after work.' },
      { id: 'ganbaru', kana: 'がんばる', written: '頑張る', meaning: 'try hard, do your best', note: 'Try hard, hang in there: {がんばって！|ganbatte|good luck, do your best!}. Said before exams, races, and Mondays.' },
      { id: 'shippaisuru', kana: 'しっぱいする', written: '失敗する', romaji: 'shippai suru', alt: ['shippaisuru'], meaning: 'fail, make a mess of', note: 'Fail, mess up: {しけんに しっぱいする|shiken ni shippai suru|fail an exam}. The opposite of succeeding, and the start of every good story.' },
    ]),
  ])

// ---------- N4 kanji ----------

const kanji2 = kanjiFor('i6-kj2')
const kanjiStudy = lesson('i6-kj2', 'kanji', 'Kanji: study and exams',
  'Seven kanji for the classroom. Two of them only ever turn up together for you right now, in {試験|shiken|exam}. They deserve each other.',
  [
    kanji2('勉', 'effort, endeavour', [{ kana: 'べん', where: 'in {勉強します|benkyou shimasu|study}' }],
      [{ written: '勉強します', kana: 'べんきょうします', meaning: 'study' }],
      'On the right, {力|chikara|power}: the muscle you need to stay at your desk. On the left, someone trying to slip away. Studying is that fight, every evening.'),
    kanji2('教', 'teach', [{ kana: 'おし', where: 'in {教える|oshieru|teach}' }, { kana: 'きょう', where: 'in {教科書|kyoukasho|textbook}' }],
      [{ written: '教える', kana: 'おしえる', meaning: 'teach, tell' }, { written: '教科書', kana: 'きょうかしょ', meaning: 'textbook' }],
      'On the left, an old person bent over a child ({子|ko|child}); on the right, a hand holding a stick. Teaching, the old-fashioned way. Sensei uses only words. Sharp ones.'),
    kanji2('文', 'writing, sentence', [{ kana: 'ぶん', where: 'in {文|bun|sentence}, {文法|bunpou|grammar}, {作文|sakubun|essay}' }],
      [{ written: '文', kana: 'ぶん', meaning: 'sentence' }, { written: '文法', kana: 'ぶんぽう', meaning: 'grammar' }, { written: '作文', kana: 'さくぶん', meaning: 'essay' }],
      'A figure with a lid on top and crossed strokes below, like a brush making its first marks. Patterns became letters, letters became sentences.'),
    kanji2('字', 'character, letter', [{ kana: 'じ', where: 'in {字|ji|handwriting} and {漢字|kanji|kanji}' }],
      [{ written: '字', kana: 'じ', meaning: 'written character; handwriting' }, { written: '漢字', kana: 'かんじ', meaning: 'kanji' }],
      'A child ({子|ko|child}) under a roof: kept indoors until they have learned their characters. You know the feeling.'),
    kanji2('漢', 'China (Han)', [{ kana: 'かん', where: 'in {漢字|kanji|kanji}' }],
      [{ written: '漢字', kana: 'かんじ', meaning: 'kanji' }],
      'Water on the left: the Han river, which named the Han dynasty, which named the "Han characters" you are suffering through right now. Blame the river.'),
    kanji2('試', 'test, try', [{ kana: 'し', where: 'in {試験|shiken|exam}' }],
      [{ written: '試験', kana: 'しけん', meaning: 'exam' }],
      'On the left, {言|iu|say}: words. On the right, a formal ceremony. An exam is your words, under formal conditions, with someone watching.'),
    kanji2('験', 'test, check', [{ kana: 'けん', where: 'in {試験|shiken|exam}' }],
      [{ written: '試験', kana: 'しけん', meaning: 'exam' }],
      'A horse on the left: in the old days you tested a horse before trusting it with your life. Now they test you before trusting you with a certificate.'),
  ])

const kanji3 = kanjiFor('i6-kj3')
const kanjiQuestions = lesson('i6-kj3', 'kanji', 'Kanji: questions and research',
  'Six kanji for asking, answering and digging deeper. {問題|mondai|problem}, {質問|shitsumon|question} and {研究|kenkyuu|research} are each made of two of them.',
  [
    kanji3('問', 'question, ask', [{ kana: 'もん', where: 'in {問題|mondai|problem} and {質問|shitsumon|question}' }],
      [{ written: '問題', kana: 'もんだい', meaning: 'problem; question (on a test)' }, { written: '質問', kana: 'しつもん', meaning: 'question (that you ask)' }],
      'A mouth ({口|kuchi|mouth}) inside a gate ({門|mon|gate}): somebody at your door, asking questions. Same sound as the gate, too: もん.'),
    kanji3('題', 'topic, title', [{ kana: 'だい', where: 'in {問題|mondai|problem} and {宿題|shukudai|homework}' }],
      [{ written: '問題', kana: 'もんだい', meaning: 'problem; question (on a test)' }, { written: '宿題', kana: 'しゅくだい', meaning: 'homework' }],
      'On the right, a big head with a hat: the "head" of a piece of writing, its title. On the left, the sun over a foot, walking off to find a topic.'),
    kanji3('質', 'quality; question', [{ kana: 'しつ', where: 'in {質問|shitsumon|question}' }],
      [{ written: '質問', kana: 'しつもん', meaning: 'question (that you ask)' }],
      'Two axes on top of a shell, which was money. Hacking at the price to test its quality: the hard questions a shopper asks.'),
    kanji3('研', 'polish, study', [{ kana: 'けん', where: 'in {研究する|kenkyuu suru|research}' }],
      [{ written: '研究する', kana: 'けんきゅうする', meaning: 'research' }],
      'A stone ({石|ishi|stone}) on the left: a grindstone. Research is grinding away at one idea until it finally shines.'),
    kanji3('究', 'investigate, get to the bottom', [{ kana: 'きゅう', where: 'in {研究する|kenkyuu suru|research}' }],
      [{ written: '研究する', kana: 'けんきゅうする', meaning: 'research' }],
      'A hole on top, and {九|kyuu|nine} below: digging nine levels down to reach the bottom of something. It even sounds like nine: きゅう.'),
    kanji3('意', 'meaning, intention', [{ kana: 'い', where: 'in {意味|imi|meaning} and {意見|iken|opinion}' }],
      [{ written: '意味', kana: 'いみ', meaning: 'meaning' }, { written: '意見', kana: 'いけん', meaning: 'opinion' }],
      'A sound ({音|oto|sound}) sitting on a heart ({心|kokoro|heart}): what your heart is trying to say. Meaning, intention, opinion.'),
  ])

const kanji4 = kanjiFor('i6-kj4')
const kanjiMind = lesson('i6-kj4', 'kanji', 'Kanji: heart, reason, self',
  'Six kanji for the inner life: the heart, logic, the self, and the little ones that do a lot of work, like {不|fu|not} in {不便|fuben|inconvenient}.',
  [
    kanji4('心', 'heart, mind', [{ kana: 'こころ', where: 'in {心|kokoro|heart}' }, { kana: 'しん', where: 'in {心配する|shinpai suru|worry}, {安心する|anshin suru|feel relieved}' }],
      [{ written: '心', kana: 'こころ', meaning: 'heart, mind' }, { written: '心配する', kana: 'しんぱいする', meaning: 'worry' }, { written: '安心する', kana: 'あんしんする', meaning: 'feel relieved' }],
      'A curved line with three drops around it: a heart, spilling feelings. It also hides at the bottom of {思|omo|think} and {意|i|meaning}. Feelings get everywhere.'),
    kanji4('理', 'reason, logic', [{ kana: 'り', where: 'in {理由|riyuu|reason}, {料理|ryouri|cooking}, {無理|muri|impossible}' }],
      [{ written: '理由', kana: 'りゆう', meaning: 'reason' }, { written: '料理', kana: 'りょうり', meaning: 'cooking' }, { written: '無理', kana: 'むり', meaning: 'impossible' }],
      'A jewel on the left, a village ({里|sato|village}) on the right: the lines that run through polished jade. Order, logic, reason. {無理|muri|impossible} is "no reason": it just can\'t be done.'),
    kanji4('自', 'self', [{ kana: 'じ', where: 'in {自分|jibun|oneself}' }],
      [{ written: '自分', kana: 'じぶん', meaning: 'oneself, myself' }],
      'A nose, with the nostrils drawn in. When Japanese people say "me?", they point at their own nose. Try it. Feel the culture.'),
    kanji4('主', 'master, main', [{ kana: 'おも', where: 'in {主に|omo ni|mainly}' }],
      [{ written: '主に', kana: 'おもに', meaning: 'mainly' }],
      'A lamp with its flame on top: the master of the house is the one who keeps the main light burning. Remove the flame and you have a king ({王|ou|king}).'),
    kanji4('不', 'not, un-', [{ kana: 'ふ', where: 'in {不便|fuben|inconvenient}' }],
      [{ written: '不便', kana: 'ふべん', meaning: 'inconvenient' }],
      'A lid on top and a sprout below, pushing up and getting nowhere: "not". Put it in front and the good part is gone: {不便|fuben|inconvenient}, convenience not found.'),
    kanji4('用', 'use; business', [{ kana: 'よう', where: 'in {用事|youji|errand}' }],
      [{ written: '用事', kana: 'ようじ', meaning: 'errand, something to do' }],
      'A frame with crossbars, like a rack of tools ready for use. {用事|youji|errand} is "business to use your time on". Nobody will ever ask which business.'),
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
  blurb: 'Saying why and what you think: weather words, から and ので (because), どうして / なぜ answered with 〜からです, 〜と おもいます (I think), 〜ないと おもいます and 〜と おもいません, reported speech with 〜と いいました / いっていました, words for school and university, classes and exams, subjects, the mind, school life, being ill, and giving reasons and opinions, and 25 kanji: 思 知 天 気 雨 元 勉 教 文 字 漢 試 験 問 題 質 研 究 意 心 理 自 主 不 用.',
  lessons: [weather, kara, node, think, why, omou, omowanai, itta, kanjiLesson, school, inClass, tests, subjects, mind, character, health, opinions, feelings, kanjiStudy, kanjiQuestions, kanjiMind, rain],
  test: { size: 20, pass: 0.8 },
}
