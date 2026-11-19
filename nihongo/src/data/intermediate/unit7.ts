import { KA, kanjiFor, lessonsFor, MARIA, NI, NO, or, sentences, TANAKA, WA, WATASHI, WO, words, type P } from '../basic/build'
import type { Unit } from '../basic/types'

const lesson = lessonsFor('i7')

// Unit 7 parts.
const GA: P = ['が', 'subject']
const GA_OBJ: P = ['が', 'object (with "can")']
const KOTO: P = ['こと', 'the act of']
const DEKIMASU: P = ['できます', 'can (do)']
const DEKIMASEN: P = ['できません', 'can\'t']
const NI_NARU: P = ['に', '(turns) into']
const NARIMASHITA: P = ['なりました', 'became']
const KANJI: P = ['かんじ', 'kanji', '漢字']

// ---------- Intermediate Unit 7: ability & change ----------

const skills = lesson('i7-skills', 'vocab', 'Skills: swim, sing, play, drive',
  'Before you can say what you can do, you need things to be able to do. Swimming, singing, the piano, driving, and the two great skills of this app: English (already done) and kanji (never done).',
  [
    ...words('i7-skills', 'dictform', [
      { id: 'oyogu', kana: 'およぐ', written: '泳ぐ', meaning: 'swim (dictionary form)', note: 'Swim. ます-form {およぎます|oyogimasu|swim}: ぎ → ぐ, a regular う-verb. Where you swim takes で: {プールで およぐ|pūru de oyogu|swim in a pool}.' },
      { id: 'hiku', kana: 'ひく', written: '弾く', meaning: 'play (an instrument) (dictionary form)', note: 'Play an instrument with keys or strings: {ピアノを ひく|piano o hiku|play the piano}. Japanese has no single "play": sports and games take する, instruments take ひく. It also means "pull", which is what Sensei\'s piano teacher did to Sensei\'s ears.' },
      { id: 'utau', kana: 'うたう', written: '歌う', meaning: 'sing (dictionary form)', note: 'Sing: {うたを うたう|uta o utau|sing a song}. You know {うた|uta|song} from Basic Unit 7. ます-form うたいます. Karaoke is coming for you. Prepare.' },
    ]),
    ...words('i7-skills', 'hobby', [
      { id: 'piano', kana: 'ピアノ', meaning: 'piano', note: 'Piano. Played with ひく, not する: {ピアノを ひきます|piano o hikimasu|I play the piano}.' },
      { id: 'unten', kana: 'うんてん', written: '運転', meaning: 'driving', note: 'Driving. A noun, and with する a verb, like べんきょう: {うんてんする|unten suru|drive}. {くるまを うんてんする|kuruma o unten suru|drive a car}.' },
    ]),
    ...words('i7-skills', 'transport', [
      { id: 'kuruma', kana: 'くるま', written: '車', meaning: 'car', note: 'Car. You wanted one in Basic Unit 7 ({くるまが ほしいです|kuruma ga hoshii desu|I want a car}). This unit, you learn to drive it. Its kanji {車|kuruma|car} is later in this unit.' },
    ]),
    ...words('i7-skills', 'country', [
      { id: 'eigo', kana: 'えいご', written: '英語', meaning: 'English (language)', note: 'English, the language. えい (England) + ご (language), built just like {にほんご|nihongo|Japanese}. Country + ご = language: {ちゅうごくご|chūgokugo|Chinese}.' },
    ]),
    ...words('i7-skills', 'thing', [
      { id: 'kanji', kana: 'かんじ', written: '漢字', meaning: 'kanji (Chinese characters)', note: 'Kanji, the characters you have been tracing since Basic. かん is an old name for China, じ means character. Learners never finish them. Neither do Japanese people, honestly.' },
    ]),
  ])

const dekiru = lesson('i7-dekiru', 'grammar', 'Noun が できます: can do (a skill)',
  'The simplest "can": put a skill noun in front of できます. Languages, sports, driving. And, like すき and じょうず, the skill takes が.',
  [
    ...words('i7-dekiru', 'verb', [
      { id: 'dekimasu', kana: 'できます', meaning: 'can do; be able to', note: 'Can do. {にほんごが できます|nihongo ga dekimasu|I can speak Japanese}: literally "Japanese is possible (for me)". Negative {できません|dekimasen|can\'t}. Usually written in kana.' },
    ]),
    ...sentences('i7-dekiru', [
      { parts: [MARIA, WA, ['にほんご', 'Japanese', '日本語'], GA, DEKIMASU], en: 'Maria can speak Japanese.', note: 'A language + が できます = can speak it (and read it, roughly). No verb needed.' },
      { parts: [['ちち', 'my father', '父'], WA, ['うんてん', 'driving', '運転'], GA, DEKIMASEN], en: 'My father can\'t drive.' },
      { parts: [WATASHI, WA, ['テニス', 'tennis'], GA, DEKIMASEN], en: 'I can\'t play tennis.' },
      { parts: [['いもうと', 'my younger sister', '妹'], WA, ['ピアノ', 'piano'], GA, DEKIMASU], en: 'My younger sister can play the piano.', note: 'できます covers any skill: no need to pick the right verb for pianos. Lazy, and correct.' },
      { parts: [['スポーツ', 'sports'], WA, ['なに', 'what', '何'], GA, DEKIMASU, KA], en: 'What sports can you play?', note: 'スポーツは sets the topic, なにが asks which one. Question words take が, as usual.' },
    ]),
  ],
  {
    pattern: [{ jp: 'skill が', gloss: 'what' }, { jp: 'できます', gloss: 'can do' }],
    points: [
      '*Noun が できます* = can do it, know how: {にほんごが できます|nihongo ga dekimasu|I can speak Japanese}, {テニスが できます|tenisu ga dekimasu|I can play tennis}.',
      'Like すき and じょうず, the skill takes *が*, not を. Sensei said this in Basic. Sensei will keep saying it.',
      'Negative: {できません|dekimasen|can\'t}. Questions: {なにが できますか|nani ga dekimasu ka|what can you do?}.',
      'じょうず is *how well*, できます is *whether at all*: {ピアノが できます|piano ga dekimasu|I can play the piano} is a much lower bar than {ピアノが じょうずです|piano ga jōzu desu|I\'m good at the piano}.',
    ],
  })

const koto = lesson('i7-koto', 'grammar', 'Dictionary form + ことが できます',
  'Not every skill has a handy noun. For actions, take the dictionary form from Unit 1, add こと ("the act of"), and the whole thing becomes a noun that can take が できます. Plain forms pay off.',
  sentences('i7-koto', [
    { parts: [WATASHI, WA, ['およぐ', 'swim', '泳ぐ'], KOTO, GA, DEKIMASU], en: 'I can swim.', note: 'Literally "as for me, the act of swimming is possible". Japanese likes to make abilities sound like weather.' },
    { parts: [MARIA, WA, ['ピアノ', 'piano'], WO, ['ひく', 'play', '弾く'], KOTO, GA, DEKIMASU], en: 'Maria can play the piano.', note: 'Inside the こと part, normal grammar: ピアノを ひく. Then が for the whole act.' },
    { parts: [TANAKA, WA, ['くるま', 'car', '車'], WO, ['うんてんする', 'drive', '運転する', 'unten suru'], KOTO, GA, DEKIMASU], en: 'Tanaka-san can drive a car.' },
    { parts: [KANJI, WO, ['かく', 'write', '書く'], KOTO, GA, DEKIMASU, KA], en: 'Can you write kanji?' },
    { parts: [['あした', 'tomorrow', '明日'], WA, ['がっこう', 'school', '学校'], or(NI, 'へ'), ['いく', 'go', '行く'], KOTO, GA, DEKIMASEN], en: 'I can\'t go to school tomorrow.', note: 'ことが できません sounds a little formal: a polite, slightly official "can\'t".' },
    { parts: [['にほんご', 'Japanese', '日本語'], NO, ['うた', 'song', '歌'], WO, ['うたう', 'sing', '歌う'], KOTO, GA, DEKIMASU], en: 'I can sing Japanese songs.' },
  ]),
  {
    pattern: [{ jp: 'dictionary form', gloss: 'verb' }, { jp: 'こと が', gloss: 'the act of' }, { jp: 'できます', gloss: 'can' }],
    points: [
      '*Dictionary form + ことが できます* = can do it: {およぐ ことが できます|oyogu koto ga dekimasu|I can swim}. こと turns the verb into a noun: "swimming is possible".',
      'Everything before こと keeps its own particles: {ピアノを ひく ことが できます|piano o hiku koto ga dekimasu|I can play the piano}. を for the piano, が for the whole act.',
      'It sounds a little formal: signs, rules and announcements love it. In conversation the *potential form* (next two lessons) is shorter and more common.',
    ],
  })

const ru = lesson('i7-ru', 'grammar', 'Potential form: る-verbs and the irregulars',
  'The short way to say "can": change the verb itself. For る-verbs, る becomes られる. The irregulars, true to form, do their own thing.',
  words('i7-ru', 'potential', [
    { id: 'taberareru', kana: 'たべられる', written: '食べられる', meaning: 'can eat (potential)', note: 'たべ*る* → たべ*られる*. Swap る for られる. Polite: {たべられます|taberaremasu|can eat}.' },
    { id: 'mirareru', kana: 'みられる', written: '見られる', meaning: 'can see, can watch (potential)', note: 'み*る* → み*られる*. Same rule. You will often hear みれる: see the last point.' },
    { id: 'okirareru', kana: 'おきられる', written: '起きられる', meaning: 'can get up (potential)', note: 'おき*る* → おき*られる*. {あした、ろくじに おきられますか|ashita, rokuji ni okiraremasu ka|can you get up at six tomorrow?}. Sensei can. Sensei chooses not to.' },
    { id: 'nerareru', kana: 'ねられる', written: '寝られる', meaning: 'can sleep (potential)', note: 'ね*る* → ね*られる*. Most often heard in the negative, at 3 a.m.: {ねられない|nerarenai|can\'t sleep}.' },
    { id: 'dekiru', kana: 'できる', meaning: 'can do; be able to (potential of する)', note: 'Irregular: する → *できる*. The dictionary form of the できます you already know. Every する-verb gets it: {うんてんする|unten suru|drive} → うんてんできる.' },
    { id: 'korareru', kana: 'こられる', written: '来られる', meaning: 'can come (potential)', note: 'Irregular: くる → *こられる*. The こ from こない again. In conversation it is often これる.' },
  ]),
  {
    pattern: [{ jp: 'たべる → たべられる', gloss: 'る → られる' }, { jp: 'する → できる', gloss: 'irregular' }, { jp: 'くる → こられる', gloss: 'irregular' }],
    points: [
      '*る-verbs*: る → *られる*. {たべる|taberu|eat} → たべられる (can eat), {みる|miru|see} → みられる (can see).',
      '*する → できる*, *くる → こられる*. Two irregulars, two shapes. You knew this was coming.',
      'The result is a brand-new る-verb, so it conjugates like one: {たべられます|taberaremasu|can eat}, {たべられない|taberarenai|can\'t eat}, {たべられなかった|taberarenakatta|couldn\'t eat}.',
      'In casual speech the ら often drops out: みれる, たべれる, これる. Extremely common, still frowned on in writing. Learn the full form; you will hear the short one everywhere.',
    ],
  })

const u = lesson('i7-u', 'grammar', 'Potential form: う-verbs',
  'For う-verbs, slide the last sound from the う-row to the え-row and add る. For ない you slid it to the あ-row. Same chart, different row. The kana chart is the grammar.',
  words('i7-u', 'potential', [
    { id: 'nomeru', kana: 'のめる', written: '飲める', meaning: 'can drink (potential)', note: 'の*む* → の*め*る. む → め, then る.' },
    { id: 'yomeru', kana: 'よめる', written: '読める', meaning: 'can read (potential)', note: 'よ*む* → よ*め*る. {かんじが よめます|kanji ga yomemasu|I can read kanji}: the sentence every learner wants to say honestly.' },
    { id: 'kakeru', kana: 'かける', written: '書ける', meaning: 'can write (potential)', note: 'か*く* → か*け*る. く → け.' },
    { id: 'hanaseru', kana: 'はなせる', written: '話せる', meaning: 'can speak (potential)', note: 'はな*す* → はな*せ*る. す → せ. {えいごが はなせますか|eigo ga hanasemasu ka|can you speak English?}: you will be asked this. A lot.' },
    { id: 'oyogeru', kana: 'およげる', written: '泳げる', meaning: 'can swim (potential)', note: 'およ*ぐ* → およ*げ*る. ぐ → げ.' },
    { id: 'hikeru', kana: 'ひける', written: '弾ける', meaning: 'can play (an instrument) (potential)', note: 'ひ*く* → ひ*け*る. {ピアノが ひけます|piano ga hikemasu|I can play the piano}.' },
    { id: 'utaeru', kana: 'うたえる', written: '歌える', meaning: 'can sing (potential)', note: 'うた*う* → うた*え*る. A final う becomes *え*, not わ (that was the ない-form).' },
    { id: 'ikeru', kana: 'いける', written: '行ける', meaning: 'can go (potential)', note: 'い*く* → い*け*る. Perfectly regular here. The rebel of the て-form behaves itself.' },
  ]),
  {
    pattern: [{ jp: 'のむ → のめる', gloss: 'む → め + る' }, { jp: 'はなす → はなせる', gloss: 'す → せ + る' }],
    points: [
      '*う-verbs*: move the last sound to the *え-row*, then add る: {のむ|nomu|drink} → のめる, {かく|kaku|write} → かける, {はなす|hanasu|speak} → はなせる.',
      'A final う becomes *え* (not わ, unlike ない): {うたう|utau|sing} → うたえる, {かう|kau|buy} → かえる. Yes, "can buy" sounds exactly like "go home". Context, as always.',
      'The る-ending う-verbs from Unit 1 follow the same rule: {かえる|kaeru|go home} → かえれる, {はしる|hashiru|run} → はしれる. Not かえられる. The group decides everything.',
    ],
  })

const kanou = lesson('i7-kanou', 'grammar', 'Can and can\'t: potential sentences',
  'Now use them. A potential form is just a る-verb, so it takes ます, ません and ませんでした like any other. One twist: the thing you can do usually takes が.',
  sentences('i7-kanou', [
    { parts: [MARIA, WA, KANJI, or(GA_OBJ, 'を'), ['よめます', 'can read', '読めます']], en: 'Maria can read kanji.', note: 'が is the textbook choice; を is common too. Both are accepted here.' },
    { parts: [TANAKA, WA, ['ピアノ', 'piano'], or(GA_OBJ, 'を'), ['ひけます', 'can play', '弾けます']], en: 'Tanaka-san can play the piano.' },
    { parts: [WATASHI, WA, ['さかな', 'fish', '魚'], or(GA_OBJ, 'を'), ['たべられません', 'can\'t eat', '食べられません']], en: 'I can\'t eat fish.', note: 'たべられる → たべられ*ません*. Handy at dinner parties. Also: {さかなは たべられません|sakana wa taberaremasen|fish, I can\'t eat}, with は for contrast.' },
    { parts: [['すみません、', 'sorry,'], ['あした', 'tomorrow', '明日'], WA, ['こられません', 'can\'t come', '来られません']], en: 'Sorry, I can\'t come tomorrow.', note: 'こられる → こられ*ません*. In speech you will also hear これません.' },
    { parts: [['おとうと', 'my younger brother', '弟'], WA, ['およげません', 'can\'t swim', '泳げません']], en: 'My younger brother can\'t swim.' },
    { parts: [['きのう', 'yesterday', '昨日'], NO, ['よる、', 'night', '夜'], ['ねられませんでした', 'couldn\'t sleep', '寝られませんでした', 'neraremasen deshita']], en: 'I couldn\'t sleep last night.', note: 'Past negative potential: ません → *ませんでした* = couldn\'t. {きのうの よる|kinō no yoru|yesterday\'s night} = last night.' },
  ]),
  {
    pattern: [{ jp: 'thing が', gloss: 'what' }, { jp: '〜えます / 〜られます', gloss: 'can' }, { jp: '〜えません / 〜られません', gloss: 'can\'t' }],
    points: [
      'Polite potential: る → ます. {よめる|yomeru|can read} → よめます, {たべられる|taberareru|can eat} → たべられます.',
      'The object usually takes *が*: {かんじが よめます|kanji ga yomemasu|I can read kanji}. を is heard too, and the quizzes accept both.',
      '"Can\'t" is ません: {およげません|oyogemasen|can\'t swim}, {こられません|koraremasen|can\'t come}. "Couldn\'t" is ませんでした.',
      'Potential or ことが できます? Same meaning. The potential is shorter and more natural in conversation; ことが できます is for when you want to sound like a sign at a swimming pool.',
    ],
  })

const naru = lesson('i7-naru', 'grammar', '〜に なります / 〜く なります: become',
  'Things change: prices, the weather, rooms, people, your Japanese. なります says so. Nouns and な-adjectives take に; い-adjectives swap their い for く.',
  [
    ...words('i7-naru', 'dictform', [
      { id: 'naru', kana: 'なる', meaning: 'become (dictionary form)', note: 'Become. ます-form {なります|narimasu|become}, a regular う-verb. Japanese uses it for growing up, the weather, prices, and the clock: {じゅうにじに なりました|jūniji ni narimashita|it\'s now twelve}.' },
    ]),
    ...sentences('i7-naru', [
      { parts: [['きょう', 'today', '今日'], WA, ['さむく', 'cold (く-form)', '寒く'], NARIMASHITA], en: 'It\'s gotten cold today.', note: 'さむ*い* → さむ*く* なりました. The い-adjective drops い, adds く.' },
      { parts: [['コーヒー', 'coffee'], GA, ['たかく', 'expensive (く-form)', '高く'], NARIMASHITA], en: 'Coffee has gotten expensive.', note: 'The most relatable sentence in the unit, for Sensei at least.' },
      { parts: [['この', 'this'], ['みせ', 'shop', '店'], WA, ['よく', 'good (く-form)', '良く'], NARIMASHITA], en: 'This shop has gotten better.', note: 'いい → *よく*, never いく. Same trick as よくない in Basic Unit 5.' },
      { parts: [['へや', 'room', '部屋'], GA, ['きれい', 'clean', '綺麗'], NI_NARU, NARIMASHITA], en: 'The room has gotten clean.', note: 'な-adjective + に. Nobody cleaned it, apparently: it just became clean. That is what なる says.' },
      { parts: [['いもうと', 'my younger sister', '妹'], WA, ['せんせい', 'teacher', '先生'], or(NI_NARU, 'と'), NARIMASHITA], en: 'My younger sister became a teacher.', note: 'Noun + に なります. と なりました also exists, in speeches and formal writing; に is the everyday choice.' },
      { parts: [MARIA, WA, ['げんき', 'healthy', '元気'], NI_NARU, NARIMASHITA], en: 'Maria is well again.', note: 'げんきに なる = get well, recover. She was sick; now she is not. なる tells the whole story.' },
    ]),
  ],
  {
    pattern: [{ jp: 'noun / な-adj に', gloss: 'into' }, { jp: 'い-adj 〜く', gloss: 'く-form' }, { jp: 'なります', gloss: 'become' }],
    points: [
      'Nouns and *な-adjectives* + *に なります*: {せんせいに なりました|sensei ni narimashita|became a teacher}, {きれいに なりました|kirei ni narimashita|it became clean}.',
      '*い-adjectives*: い → *く*, then なります: {さむい|samui|cold} → {さむく なりました|samuku narimashita|it got cold}, {たかい|takai|expensive} → たかく なりました.',
      'The usual troublemaker: {いい|ii|good} → *よく* なります. It did the same in Basic Unit 5 (よくない). It will keep doing it.',
      'Compare {きれいに なりました|kirei ni narimashita|it became clean} (it happened) with {きれいに しました|kirei ni shimashita|I made it clean} (someone did it). なる is change; する is effort.',
    ],
  })

const kanji = kanjiFor('i7-kanji')
const kanjiLesson = lesson('i7-kanji', 'kanji', 'Kanji: song, run, English, language, car, fun',
  'Six kanji for the things you can now do: sing, run, speak languages, drive, and enjoy it. Two of them team up: {英|ei|English} + {語|go|language} = {英語|eigo|English}.',
  [
    kanji('歌', 'song, sing', [{ kana: 'うた', where: 'in {歌|uta|song} and {歌う|utau|sing}' }],
      [{ written: '歌', kana: 'うた', meaning: 'song' }, { written: '歌う', kana: 'うたう', meaning: 'sing' }],
      'On the left, "can" ({可|ka|possible}) stacked on itself. On the right, a wide-open mouth ({欠|ketsu|open mouth, yawn}). Yes you can, yes you can, now open wide and sing.'),
    kanji('走', 'run', [{ kana: 'はし', where: 'in {走る|hashiru|run}' }],
      [{ written: '走る', kana: 'はしる', meaning: 'run' }],
      'Earth ({土|tsuchi|ground}) on top, a foot kicking off below. Running. You saw it inside {起|o|get up} in Unit 1: you jump out of bed running.'),
    kanji('英', 'English; brilliant', [{ kana: 'えい', where: 'in {英語|eigo|English}' }],
      [{ written: '英語', kana: 'えいご', meaning: 'English (language)' }],
      'Grass ({艹|kusa|grass}) over the centre ({央|ō|centre}): the finest flower in the middle of the field. It meant "brilliant", then got borrowed for England by sound.'),
    kanji('語', 'language, word', [{ kana: 'ご', where: 'in {日本語|nihongo|Japanese} and {英語|eigo|English}' }],
      [{ written: '日本語', kana: 'にほんご', meaning: 'Japanese (language)' }, { written: '英語', kana: 'えいご', meaning: 'English (language)' }],
      'Words ({言|gen|say}) on the left; on the right, five ({五|go|five}) over a mouth ({口|kuchi|mouth}). Five mouths, all talking: a language. And it is read ご, like five.'),
    kanji('車', 'car, vehicle', [{ kana: 'くるま', where: 'on its own: {車|kuruma|car}' }],
      [{ written: '車', kana: 'くるま', meaning: 'car' }],
      'A cart seen from above: the box in the middle, an axle straight through it, a wheel at each end. Once you see it, you cannot unsee it.'),
    kanji('楽', 'fun, ease; music', [{ kana: 'たの', where: 'in {楽しい|tanoshii|fun}' }, { kana: 'がく', where: 'in {音楽|ongaku|music}' }],
      [{ written: '楽しい', kana: 'たのしい', meaning: 'fun, enjoyable' }, { written: '音楽', kana: 'おんがく', meaning: 'music' }],
      'A drum ({白|shiro|white} in the middle) with bells on either side, on a wooden stand ({木|ki|tree}). Music. And music is fun, so it means that too.'),
  ])

const thenNow = lesson('i7-then', 'grammar', 'Put it together: then and now',
  'Tanaka notices that Maria\'s Japanese has improved. Maria takes the compliment. Tanaka\'s English is a sore subject. Everything from this unit, with a Basic Unit 7 invitation at the end.',
  sentences('i7-then', [
    { parts: [['にほんご', 'Japanese', '日本語'], GA, ['じょうず', 'good at', '上手'], NI_NARU, ['なりましたね', 'has become, hasn\'t it', undefined, 'narimashita ne']], en: 'Your Japanese has gotten good!', note: 'ね asks for agreement: "it has, hasn\'t it?". The standard compliment. Japanese people say it generously.' },
    { parts: [['ありがとうございます。', 'thank you.', undefined, 'arigatou gozaimasu'], ['いま', 'now', '今'], WA, KANJI, or(GA_OBJ, 'を'), ['よめます', 'can read', '読めます']], en: 'Thank you. Now I can read kanji.' },
    { parts: [['まえ', 'before', '前'], WA, KANJI, or(GA_OBJ, 'を'), ['よめませんでしたね', 'couldn\'t read, right?', '読めませんでしたね', 'yomemasen deshita ne']], en: 'You couldn\'t read kanji before, right?', note: 'まえ is "in front" in space and "before" in time. Tanaka is honest. Too honest.' },
    { parts: [TANAKA, WA, ['えいご', 'English', '英語'], or(GA_OBJ, 'を'), ['はなせます', 'can speak', '話せます'], KA], en: 'Can you speak English, Tanaka-san?', note: 'Name + は instead of "you", as always.' },
    { parts: [['いいえ、', 'no,'], WATASHI, NO, ['えいご', 'English', '英語'], WA, ['じょうず', 'good at', '上手'], NI_NARU, ['なりません', 'doesn\'t become']], en: 'No. My English isn\'t getting any better.', note: 'なりません: no change, despite everything. Sensei sympathises.' },
    { parts: [['いっしょに', 'together', '一緒に', 'issho ni'], ['べんきょうしませんか', 'won\'t you study?', '勉強しませんか', 'benkyou shimasen ka']], en: 'Why don\'t we study together?', note: 'The ませんか invitation from Basic Unit 7. Maria teaches Japanese, Tanaka teaches English. Everyone wins.' },
  ]),
  {
    pattern: [{ jp: 'まえは', gloss: 'before' }, { jp: 'いまは', gloss: 'now' }, { jp: '〜えます / 〜に なりました', gloss: 'can / has become' }],
    points: [
      '{まえは|mae wa|before} and {いまは|ima wa|now}, both with は, set up the contrast: {まえは よめませんでした|mae wa yomemasen deshita|I couldn\'t read before}, {いまは よめます|ima wa yomemasu|now I can}.',
      'Compliments use 〜に なりましたね: {じょうずに なりましたね|jōzu ni narimashita ne|you\'ve gotten good!}. Accept with ありがとうございます, or go fully Japanese and deny everything.',
      '{〜に なりません|ni narimasen|doesn\'t become}: no change. Tanaka\'s English. Sensei\'s patience.',
    ],
    dialogue: [['Tanaka', 's:i7-then-1'], ['Maria', 's:i7-then-2'], ['Tanaka', 's:i7-then-3'], ['Maria', 's:i7-then-4'], ['Tanaka', 's:i7-then-5'], ['Maria', 's:i7-then-6']],
  })

export const INTER7: Unit = {
  id: 'i7',
  level: 'intermediate',
  n: 7,
  title: 'Ability & change',
  canDo: 'say what you can and can\'t do (three different ways), and talk about how things change, your Japanese included',
  jp: '可能と変化',
  romaji: 'kanō to henka',
  meaning: 'ability and change',
  blurb: 'What you can do and how things change: skill words (swim, sing, play an instrument, drive), noun + が できます, the dictionary form + ことが できます, the potential form (る → られる, う-row → え-row + る, する → できる, くる → こられる) with が, "can\'t" with 〜ません, 〜に なります and 〜く なります (become), and six kanji: 歌 走 英 語 車 楽.',
  lessons: [skills, dekiru, koto, ru, u, kanou, naru, kanjiLesson, thenNow],
  test: { size: 20, pass: 0.8 },
}
