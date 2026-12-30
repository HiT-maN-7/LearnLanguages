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

// ---------- N4 vocabulary: work, society, technology, media ----------

const v1 = lesson('i7-v1', 'vocab', 'Words: people at work',
  'Now that you can say what you can do, here is who does it for a living: bosses, staff, drivers, and the artists who never earn enough. Listen for the endings: ちょう (head), いん (member), and しゅ or か (a person with a skill).',
  words('i7-v1', 'person', [
    { id: 'shachou', kana: 'しゃちょう', written: '社長', meaning: 'company president', note: 'The boss of the whole company. Staff call the boss just {しゃちょう|shachō|company president}, no name and no さん: the title *is* the name.' },
    { id: 'buchou', kana: 'ぶちょう', written: '部長', meaning: 'department head', note: 'Head of a department. Also used as a name: {たなかぶちょう|Tanaka buchō|Department Head Tanaka}. Japanese offices run on titles.' },
    { id: 'shain', kana: 'しゃいん', written: '社員', meaning: 'employee, staff member', note: '{かいしゃいん|kaishain|office worker} is your job; {しゃいん|shain|employee} is what you are *to your company*: {この かいしゃの しゃいん|kono kaisha no shain|an employee of this company}.' },
    { id: 'tenin', kana: 'てんいん', written: '店員', meaning: 'shop assistant', note: 'Someone who works in a shop: {みせ|mise|shop} + いん (member). The person who shouts いらっしゃいませ the moment you walk in.' },
    { id: 'untenshu', kana: 'うんてんしゅ', written: '運転手', meaning: 'driver (as a job)', note: 'A professional driver: bus, taxi, truck. You do {うんてん|unten|driving} in your own car; an うんてんしゅ does it for money.' },
    { id: 'kashu', kana: 'かしゅ', written: '歌手', meaning: 'singer', note: '{うた|uta|song} + しゅ (a person with a skill): a professional singer. Sensei at karaoke does not count, however much Sensei insists.' },
    { id: 'gaka', kana: 'がか', written: '画家', meaning: 'painter (artist)', note: 'A painter of pictures, not walls: が (picture) + か (expert). The one who paints your house is a different job entirely.' },
    { id: 'sakka', kana: 'さっか', written: '作家', meaning: 'writer, author', note: 'Novelist, author: さっ (make) + か (expert). Mind the small っ: さっか, not さか (a slope).' },
  ]))

const v2 = lesson('i7-v2', 'vocab', 'Words: at the office',
  'The working day, in nine words: the job, the meetings, the pay, the plans, and the overtime nobody planned.',
  words('i7-v2', 'work', [
    { id: 'shigoto', kana: 'しごと', written: '仕事', meaning: 'work, job', note: 'Work, your job, the thing between weekends. {しごとに いく|shigoto ni iku|go to work}, {しごとを する|shigoto o suru|do work}.' },
    { id: 'kaigi', kana: 'かいぎ', written: '会議', meaning: 'meeting (at work)', note: 'A meeting, the formal kind with a table and too many people. Meetings are events, so they take ある: {かいぎが あります|kaigi ga arimasu|there\'s a meeting}.' },
    { id: 'kaigishitsu', kana: 'かいぎしつ', written: '会議室', meaning: 'meeting room', note: '{かいぎ|kaigi|meeting} + しつ (room). The room where meetings happen and time stands still.' },
    { id: 'jimusho', kana: 'じむしょ', written: '事務所', meaning: 'office', note: 'An office, the room or building where the paperwork lives. {かいしゃ|kaisha|company} is the organisation; {じむしょ|jimusho|office} is the place with the desks.' },
    { id: 'arubaito', kana: 'アルバイト', meaning: 'part-time job', note: 'Part-time work, borrowed from German "Arbeit". Usually cut down to {バイト|baito|part-time job}. Every student in Japan seems to have one.' },
    { id: 'kyuuryou', kana: 'きゅうりょう', written: '給料', meaning: 'salary, pay', note: 'Your pay. {きゅうりょうび|kyūryōbi|payday} is the happiest day of the month, and somehow the shortest.' },
    { id: 'shucchou', kana: 'しゅっちょう', written: '出張', meaning: 'business trip', note: 'A trip for work. Add する for the verb: {おおさかに しゅっちょうする|Ōsaka ni shucchō suru|go to Osaka on business}. Mind the small っ.' },
    { id: 'keikaku', kana: 'けいかく', written: '計画', meaning: 'plan (a project)', note: 'A plan, the big thought-out kind: a project, a trip, a life. {よてい|yotei|plans} is what you have; {けいかく|keikaku|plan} is what you drew up.' },
    { id: 'zangyou', kana: 'ざんぎょう', written: '残業', meaning: 'overtime', note: 'Work after hours. {ざんぎょうする|zangyō suru|work overtime}. Japan is famous for it. Sensei is famous for leaving at five.' },
  ]))

const v3 = lesson('i7-v3', 'vocab', 'Words: verbs for working life',
  'Things you do at work and around it: get a job, ask for help, say no, get ready, and change. All in the dictionary form, since you now know what that is.',
  words('i7-v3', 'dictform', [
    { id: 'hataraku', kana: 'はたらく', written: '働く', meaning: 'work', note: 'The dictionary form of {はたらきます|hatarakimasu|work}: き → く, a regular う-verb. Where you work takes で: {ぎんこうで はたらく|ginkō de hataraku|work at a bank}.' },
    { id: 'tsutomeru', kana: 'つとめる', written: '勤める', meaning: 'work for (a company)', note: 'る-verb: つとめます. The company takes に, and it is nearly always in the ている form: {ぎんこうに つとめています|ginkō ni tsutomete imasu|I work at a bank}.' },
    { id: 'shuushokusuru', kana: 'しゅうしょくする', written: '就職する', romaji: 'shuushoku suru', alt: ['shuushokusuru'], meaning: 'get a job (after school)', note: 'Find a job and join a company, usually straight out of school. The company takes に: {ぎんこうに しゅうしょくする|ginkō ni shūshoku suru|get a job at a bank}.' },
    { id: 'undousuru', kana: 'うんどうする', written: '運動する', romaji: 'undou suru', alt: ['undousuru'], meaning: 'exercise, work out', note: '{うんどう|undō|exercise} + する, one verb. {まいにち うんどうする|mainichi undō suru|exercise every day}: a sentence Sensei says often and does rarely.' },
    { id: 'soudansuru', kana: 'そうだんする', written: '相談する', romaji: 'soudan suru', alt: ['soudansuru'], meaning: 'ask for advice, talk over', note: 'Talk something over with someone. The person takes に: {せんせいに そうだんする|sensei ni sōdan suru|ask the teacher for advice}.' },
    { id: 'shoukaisuru', kana: 'しょうかいする', written: '紹介する', romaji: 'shoukai suru', alt: ['shoukaisuru'], meaning: 'introduce (someone)', note: 'Who gets introduced takes を, who meets them takes に: {ともだちを ははに しょうかいする|tomodachi o haha ni shōkai suru|introduce a friend to my mother}. Also {じこしょうかい|jiko shōkai|self-introduction}.' },
    { id: 'junbisuru', kana: 'じゅんびする', written: '準備する', romaji: 'junbi suru', alt: ['junbisuru'], meaning: 'prepare, get ready', note: 'Get ready. The noun works with を する too: {かいぎの じゅんびを する|kaigi no junbi o suru|prepare for the meeting}.' },
    { id: 'tanomu', kana: 'たのむ', written: '頼む', meaning: 'ask (a favour), order', note: 'う-verb: たのみます. Ask someone to do something, the person with に: {ともだちに たのむ|tomodachi ni tanomu|ask a friend}. Also order food: {ラーメンを たのむ|rāmen o tanomu|order ramen}.' },
    { id: 'kotowaru', kana: 'ことわる', written: '断る', meaning: 'refuse, turn down', note: 'う-verb: ことわります. Turn down a request or an invitation. In Japan you do it with {ちょっと…|chotto…|well, it\'s a bit…} and let the silence finish the sentence.' },
    { id: 'kawaru', kana: 'かわる', written: '変わる', meaning: 'change, become different', note: 'う-verb: かわります. Something changes by itself, so it takes が: {まちが かわった|machi ga kawatta|the town has changed}. Its partner {かえる|kaeru|change (something)} is next.' },
    { id: 'kaeru-change', kana: 'かえる', written: '変える', meaning: 'change, alter (something)', note: 'る-verb: かえます. You change something, so it takes を: {よていを かえる|yotei o kaeru|change your plans}. Sounds exactly like {帰る|kaeru|go home}, the う-verb. Kanji tell them apart.' },
  ]))

const v4 = lesson('i7-v4', 'vocab', 'Words: phones and computers',
  'Technology, Japanese style: half of it is borrowed from English and then chopped in half. パソコン, スマホ, and the humble でんわ, which has been around longer.',
  words('i7-v4', 'tech', [
    { id: 'denwa', kana: 'でんわ', written: '電話', meaning: 'telephone, phone call', note: 'Phone, and a phone call. {でんわを かける|denwa o kakeru|make a call}. Add する for "call": {ははに でんわする|haha ni denwa suru|call my mother}, with に for the person.' },
    { id: 'denwabangou', kana: 'でんわばんごう', written: '電話番号', meaning: 'phone number', note: '{でんわ|denwa|phone} + {ばんごう|bangō|number}. Read the digits one by one, with の for each dash.' },
    { id: 'denki', kana: 'でんき', written: '電気', meaning: 'electricity; (electric) light', note: 'Electricity, and the light in a room: {でんきを つけて ください|denki o tsukete kudasai|please turn on the light}. In Japanese the electricity simply *is* the light.' },
    { id: 'pasokon', kana: 'パソコン', meaning: 'computer (PC)', note: 'From "personal computer", chopped down to パソ + コン. Japanese loves a four-kana abbreviation.' },
    { id: 'sumaho', kana: 'スマホ', meaning: 'smartphone', note: 'スマ(ート)ホ(ン), chopped the same way. Older people still say {けいたい|keitai|mobile phone}.' },
    { id: 'meeru', kana: 'メール', meaning: 'email; text message', note: 'Email, and often phone messages too: {メールを おくる|mēru o okuru|send an email}. Long ー: め-え-る.' },
    { id: 'intaanetto', kana: 'インターネット', meaning: 'internet', note: 'Usually just {ネット|netto|the net}. The internet is a place, so it takes で: {ネットで かう|netto de kau|buy online}.' },
    { id: 'botan', kana: 'ボタン', meaning: 'button', note: 'A button on a shirt or on a machine. On a machine, you press it: {ボタンを おす|botan o osu|press the button}.' },
  ]))

const v5 = lesson('i7-v5', 'vocab', 'Words: buildings and industry',
  'Where things get built and made: buildings, factories, machines, tools, and the strength to use them.',
  [
    ...words('i7-v5', 'place', [
      { id: 'tatemono', kana: 'たてもの', written: '建物', meaning: 'building', note: '{たてる|tateru|build} + {もの|mono|thing}: a built thing. Any building at all, from a shed to a castle.' },
      { id: 'biru', kana: 'ビル', meaning: 'office building, tower', note: 'From "building", but only the tall modern kind. A wooden temple is a {たてもの|tatemono|building}, never a ビル. And ビル is not ビール: that one is beer.' },
      { id: 'koujou', kana: 'こうじょう', written: '工場', meaning: 'factory', note: 'Factory: こう (craft) + じょう (place). A small workshop is sometimes こうば, same kanji, smaller roof.' },
    ]),
    ...words('i7-v5', 'dictform', [
      { id: 'tateru', kana: 'たてる', written: '建てる', meaning: 'build', note: 'る-verb: たてます. {いえを たてる|ie o tateru|build a house}. It sounds like {立てる|tateru|stand (something) up}; buildings get this kanji.' },
    ]),
    ...words('i7-v5', 'thing', [
      { id: 'kikai-machine', kana: 'きかい', written: '機械', meaning: 'machine', note: 'Machine: the one that sells tickets, washes clothes, or eats your coins. Same sound as {きかい|kikai|chance}, different kanji. Context, as ever.' },
      { id: 'dougu', kana: 'どうぐ', written: '道具', meaning: 'tool', note: 'Tool, gear, equipment of any kind. A hammer is a どうぐ. So is Sensei\'s red pen.' },
    ]),
    ...words('i7-v5', 'noun', [
      { id: 'chikara', kana: 'ちから', written: '力', meaning: 'strength, power', note: 'Strength, power, ability. {ちからが つよい|chikara ga tsuyoi|strong}: literally "the strength is strong". Also {にほんごの ちから|nihongo no chikara|Japanese ability}.' },
      { id: 'kougyou', kana: 'こうぎょう', written: '工業', meaning: 'manufacturing industry', note: 'Industry that makes things in factories: cars, steel, robots. {こうぎょうの まち|kōgyō no machi|an industrial town}.' },
      { id: 'sangyou', kana: 'さんぎょう', written: '産業', meaning: 'industry (in general)', note: 'Industry in the widest sense: farming, tourism, IT, all of it. {こうぎょう|kōgyō|manufacturing industry} is just one kind of さんぎょう.' },
      { id: 'kouji', kana: 'こうじ', written: '工事', meaning: 'construction work', note: 'Building or road work. The sign {こうじちゅう|kōjichū|under construction} will block your way at least once a week.' },
    ]),
  ])

const v6 = lesson('i7-v6', 'vocab', 'Words: prices, bills and amounts',
  'Money words for grown-ups: prices, fees, bills, and three little words for "or more", "or less" and "except".',
  [
    ...words('i7-v6', 'noun', [
      { id: 'ryoukin', kana: 'りょうきん', written: '料金', meaning: 'fee, charge', note: 'The charge for a service: taxis, phones, entry tickets. Things you buy have a {ねだん|nedan|price}; services charge a りょうきん.' },
      { id: 'nedan', kana: 'ねだん', written: '値段', meaning: 'price', note: 'The price of a thing: {ねだんが たかい|nedan ga takai|the price is high}. Asking いくら works too; this is the grown-up noun.' },
      { id: 'denkidai', kana: 'でんきだい', written: '電気代', meaning: 'electricity bill', note: '{でんき|denki|electricity} + だい (charge). Add だい to a noun for its bill: {ガスだい|gasu dai|gas bill}. In August the air conditioner sends it sky high.' },
      { id: 'ijou', kana: 'いじょう', written: '以上', meaning: '… or more, over', note: 'Number + いじょう *includes* the number: {はたち いじょう|hatachi ijō|20 or older}. At the end of a speech, {いじょうです|ijō desu|that is all}.' },
      { id: 'ika', kana: 'いか', written: '以下', meaning: '… or less, under', note: 'Number + いか, also including the number: {せんえん いか|sen\'en ika|1,000 yen or less}. Mathematicians like it. Shoppers like it more.' },
      { id: 'igai', kana: 'いがい', written: '以外', meaning: 'except, other than', note: '{にちようび いがい|nichiyōbi igai|every day except Sunday}. {わたし いがい|watashi igai|everyone but me}, usually followed by a complaint.' },
    ]),
    ...words('i7-v6', 'thing', [
      { id: 'shinamono', kana: 'しなもの', written: '品物', meaning: 'goods, merchandise', note: 'Goods, the things a shop sells. A bit formal: in everyday talk you just say {もの|mono|thing}.' },
      { id: 'shokuryouhin', kana: 'しょくりょうひん', written: '食料品', meaning: 'groceries, food products', note: 'Food you buy in a shop. The {しょくりょうひん うりば|shokuryōhin uriba|food floor} of a department store is usually in the basement, where the free samples are.' },
    ]),
  ])

const v7 = lesson('i7-v7', 'vocab', 'Words: news, shows and stories',
  'Media: what you read, watch and listen to when you should be studying. Newspapers, magazines, manga, TV dramas, and the word for every noise in between.',
  [
    ...words('i7-v7', 'noun', [
      { id: 'housou', kana: 'ほうそう', written: '放送', meaning: 'broadcast', note: 'A broadcast, on TV, radio or the station speakers. With する it is a verb: {テレビで ほうそうする|terebi de hōsō suru|broadcast on TV}.' },
      { id: 'oto', kana: 'おと', written: '音', meaning: 'sound, noise', note: 'A sound from a thing: a door, rain, a train. People and animals have a {こえ|koe|voice} instead. {おとが うるさい|oto ga urusai|it\'s noisy}.' },
    ]),
    ...words('i7-v7', 'thing', [
      { id: 'shinbun', kana: 'しんぶん', written: '新聞', meaning: 'newspaper', note: '{新|shin|new} + {聞|bun|hear}: "newly heard things". Paper ones survive in Japan, mostly on morning trains.' },
      { id: 'zasshi', kana: 'ざっし', written: '雑誌', meaning: 'magazine', note: 'Mind the small っ: ざっし. Reading magazines in a shop without buying is a national hobby: {たちよみ|tachiyomi|reading standing up}.' },
      { id: 'manga', kana: 'まんが', written: '漫画', meaning: 'manga, comics', note: 'Comics, read right to left. Sensei recommends them as study material, and for once is not being sarcastic.' },
      { id: 'shousetsu', kana: 'しょうせつ', written: '小説', meaning: 'novel', note: 'A novel, a book-length story. {しょうせつを かく|shōsetsu o kaku|write a novel}: everyone plans to, almost nobody does.' },
      { id: 'rajio', kana: 'ラジオ', meaning: 'radio', note: 'Radio. Every Japanese schoolchild knows {ラジオたいそう|rajio taisō|radio exercises}, morning stretches to piano music on the radio since 1928.' },
    ]),
    ...words('i7-v7', 'hobby', [
      { id: 'nyuusu', kana: 'ニュース', meaning: 'news', note: 'The news: {ニュースを みる|nyūsu o miru|watch the news}. On the radio you listen instead: {ニュースを きく|nyūsu o kiku|listen to the news}.' },
      { id: 'bangumi', kana: 'ばんぐみ', written: '番組', meaning: 'TV or radio show', note: 'A programme: {テレビばんぐみ|terebi bangumi|TV show}. {どんな ばんぐみが すきですか|donna bangumi ga suki desu ka|what kind of shows do you like?}.' },
      { id: 'anime', kana: 'アニメ', meaning: 'anime, cartoons', note: 'Any animation, from "animation". In Japan a Disney film is アニメ too.' },
      { id: 'dorama', kana: 'ドラマ', meaning: 'TV drama, series', note: 'A TV series: romance, crime, hospitals. Usually one season of about ten episodes, and one tearful ending.' },
    ]),
  ])

const v8 = lesson('i7-v8', 'vocab', 'Words: society and the news',
  'The words the news is made of: society, politics, laws, wars, fires and earthquakes. Heavy, but you need them to follow a headline, or to nod convincingly at dinner.',
  words('i7-v8', 'noun', [
    { id: 'shakai', kana: 'しゃかい', written: '社会', meaning: 'society', note: 'Society, the world of grown-ups. A {しゃかいじん|shakaijin|working adult} is someone who has left school and joined it. Condolences.' },
    { id: 'jidai', kana: 'じだい', written: '時代', meaning: 'era, period', note: 'An era, an age: {えどじだい|Edo jidai|the Edo period}, {がくせいじだい|gakusei jidai|student days}. Sensei\'s student days were a different じだい altogether.' },
    { id: 'seikatsu', kana: 'せいかつ', written: '生活', meaning: 'daily life, living', note: 'Everyday life, how you live: {にほんの せいかつ|nihon no seikatsu|life in Japan}. With する it means "live": {にほんで せいかつする|nihon de seikatsu suru|live in Japan}.' },
    { id: 'seiji', kana: 'せいじ', written: '政治', meaning: 'politics', note: 'Politics. As everywhere, best avoided at a first meeting.' },
    { id: 'houritsu', kana: 'ほうりつ', written: '法律', meaning: 'law', note: 'A law: {ほうりつで きんしです|hōritsu de kinshi desu|it\'s prohibited by law}. You know {きんし|kinshi|prohibited} from Unit 3.' },
    { id: 'sensou', kana: 'せんそう', written: '戦争', meaning: 'war', note: 'War. Its opposite, {へいわ|heiwa|peace}, is at the end of this lesson. Fittingly.' },
    { id: 'kaji-fire', kana: 'かじ', written: '火事', meaning: 'fire (a blaze)', note: '{火|hi|fire} + {事|ji|matter}: a fire that burns buildings. A campfire is just {ひ|hi|fire}. Shout {かじだ!|kaji da!|fire!} and run.' },
    { id: 'jishin', kana: 'じしん', written: '地震', meaning: 'earthquake', note: 'Earthquake. Japan has small ones almost every week. Locals keep eating; newcomers dive under the table. Both are fine.' },
    { id: 'jinkou', kana: 'じんこう', written: '人口', meaning: 'population', note: '{人|jin|person} + {口|kō|mouth}: the number of mouths to feed. {にほんの じんこう|nihon no jinkō|the population of Japan} is shrinking, which the news mentions daily.' },
    { id: 'kokusai', kana: 'こくさい', written: '国際', meaning: 'international', note: 'International, used before other nouns: {こくさい でんわ|kokusai denwa|international call}, {こくさい けっこん|kokusai kekkon|international marriage}.' },
    { id: 'heiwa', kana: 'へいわ', written: '平和', meaning: 'peace', note: 'Peace, the opposite of {せんそう|sensō|war}. Also a な-adjective: {へいわな せかい|heiwa na sekai|a peaceful world}. Sensei would like some in the classroom.' },
    { id: 'keizai', kana: 'けいざい', written: '経済', meaning: 'the economy', note: 'The economy: {にほんの けいざい|nihon no keizai|the Japanese economy}. A news word; you will hear it every evening at seven.' },
    { id: 'shuukan', kana: 'しゅうかん', written: '習慣', meaning: 'custom, habit', note: 'A custom or a habit: {にほんの しゅうかん|nihon no shūkan|Japanese customs}, like taking your shoes off indoors. Not to be confused with しゅうかん, "week", which is written differently.' },
  ]))

// ---------- N4 kanji ----------

const kanji2 = kanjiFor('i7-kj2')
const kj2 = lesson('i7-kj2', 'kanji', 'Kanji: work and the company',
  'Seven kanji for the working world. Most of them pair up: {仕|shi|serve} + {事|goto|thing} = {仕事|shigoto|work}, {社|sha|company} + {員|in|member} = {社員|shain|employee}.',
  [
    kanji2('仕', 'serve, do', [{ kana: 'し', where: 'in {仕事|shigoto|work}' }],
      [{ written: '仕事', kana: 'しごと', meaning: 'work, job' }],
      'A person ({亻|ninben|person}) standing next to a samurai ({士|shi|samurai}), ready to serve. Serving someone all day: that is a job.'),
    kanji2('事', 'thing, matter', [{ kana: 'ごと', where: 'in {仕事|shigoto|work}' }, { kana: 'じ', where: 'in {事務所|jimusho|office} and {火事|kaji|fire}' }],
      [{ written: '仕事', kana: 'しごと', meaning: 'work, job' }, { written: '事務所', kana: 'じむしょ', meaning: 'office' }, { written: '火事', kana: 'かじ', meaning: 'fire (a blaze)' }],
      'A hand gripping a long stick that runs straight down through a mouth ({口|kuchi|mouth}) at the top. Holding the tools and talking about them: the matter at hand.'),
    kanji2('社', 'company; shrine', [{ kana: 'しゃ', where: 'in {会社|kaisha|company}, {社長|shachō|company president} and {社会|shakai|society}' }],
      [{ written: '会社', kana: 'かいしゃ', meaning: 'company; office' }, { written: '社長', kana: 'しゃちょう', meaning: 'company president' }, { written: '社会', kana: 'しゃかい', meaning: 'society' }],
      'On the left, an altar; on the right, earth ({土|tsuchi|ground}). It was a shrine to the local earth god. Now it means a company, the modern place of worship.'),
    kanji2('員', 'member, staff', [{ kana: 'いん', where: 'in {社員|shain|employee} and {店員|ten\'in|shop assistant}' }],
      [{ written: '社員', kana: 'しゃいん', meaning: 'employee, staff member' }, { written: '店員', kana: 'てんいん', meaning: 'shop assistant' }, { written: '会社員', kana: 'かいしゃいん', meaning: 'office worker' }],
      'A mouth ({口|kuchi|mouth}) on top of a shell ({貝|kai|shellfish}), the old money. One more mouth on the payroll: a member of staff.'),
    kanji2('者', 'person (who does something)', [{ kana: 'しゃ', where: 'in {医者|isha|doctor}' }],
      [{ written: '医者', kana: 'いしゃ', meaning: 'doctor' }],
      'Earth ({土|tsuchi|ground}) with a slash through it, over the sun ({日|hi|sun}): someone out working the land from sunrise. Stick it after a skill and you get the person: a {医者|isha|doctor} is a "medicine person".'),
    kanji2('業', 'business, industry', [{ kana: 'ぎょう', where: 'in {工業|kōgyō|manufacturing industry}, {産業|sangyō|industry} and {残業|zangyō|overtime}' }],
      [{ written: '工業', kana: 'こうぎょう', meaning: 'manufacturing industry' }, { written: '産業', kana: 'さんぎょう', meaning: 'industry (in general)' }, { written: '残業', kana: 'ざんぎょう', meaning: 'overtime' }],
      'A tall rack crowded with pegs and gear, standing on a wooden base ({木|ki|tree}). That much equipment means serious business. Possibly overtime.'),
    kanji2('工', 'craft, construction', [{ kana: 'こう', where: 'in {工場|kōjō|factory}, {工業|kōgyō|manufacturing industry} and {工事|kōji|construction work}' }],
      [{ written: '工場', kana: 'こうじょう', meaning: 'factory' }, { written: '工業', kana: 'こうぎょう', meaning: 'manufacturing industry' }, { written: '工事', kana: 'こうじ', meaning: 'construction work' }],
      'A steel beam seen end on: flat on top, flat at the bottom, a post in between. Construction in three strokes.'),
  ])

const kanji3 = kanjiFor('i7-kj3')
const kj3 = lesson('i7-kj3', 'kanji', 'Kanji: plans, prices and power',
  'Seven kanji for measuring things: time, plans, goods, fees, eras and limits. And one for the muscle to get it all done. You know half the words already: {時計|tokei|clock}, {料理|ryōri|cooking}, {映画|eiga|movie}.',
  [
    kanji3('計', 'measure, plan', [{ kana: 'けい', where: 'in {時計|tokei|clock} and {計画|keikaku|plan}' }],
      [{ written: '時計', kana: 'とけい', meaning: 'watch; clock' }, { written: '計画', kana: 'けいかく', meaning: 'plan (a project)' }],
      'Words ({言|gen|say}) next to ten ({十|jū|ten}): counting out loud up to ten. Measuring. A clock measures time; a plan measures out the future.'),
    kanji3('画', 'picture; plan', [{ kana: 'が', where: 'in {映画|eiga|movie} and {画家|gaka|painter}' }, { kana: 'かく', where: 'in {計画|keikaku|plan}' }],
      [{ written: '映画', kana: 'えいが', meaning: 'movie' }, { written: '画家', kana: 'がか', meaning: 'painter (artist)' }, { written: '計画', kana: 'けいかく', meaning: 'plan (a project)' }],
      'A rice field ({田|ta|rice field}) in a frame, with a line across the top: a landscape painting, ready to hang. A movie is pictures that move; a plan is a picture of the future.'),
    kanji3('品', 'goods, article', [{ kana: 'しな', where: 'in {品物|shinamono|goods}' }, { kana: 'ひん', where: 'in {食料品|shokuryōhin|groceries}' }],
      [{ written: '品物', kana: 'しなもの', meaning: 'goods, merchandise' }, { written: '食料品', kana: 'しょくりょうひん', meaning: 'groceries, food products' }],
      'Three boxes ({口|kuchi|mouth}, three times) stacked on a shelf: goods for sale. Or three mouths, all checking the quality.'),
    kanji3('料', 'fee; ingredients', [{ kana: 'りょう', where: 'in {料理|ryōri|cooking}, {料金|ryōkin|fee} and {給料|kyūryō|salary}' }],
      [{ written: '料理', kana: 'りょうり', meaning: 'cooking; cuisine' }, { written: '料金', kana: 'りょうきん', meaning: 'fee, charge' }, { written: '給料', kana: 'きゅうりょう', meaning: 'salary, pay' }],
      'Rice ({米|kome|rice}) on the left, a measuring ladle ({斗|to|ladle}) on the right. Measure the ingredients and you are cooking; measure the money and it is a fee.'),
    kanji3('代', 'era; replace; charge', [{ kana: 'だい', where: 'in {時代|jidai|era} and {電気代|denkidai|electricity bill}' }],
      [{ written: '時代', kana: 'じだい', meaning: 'era, period' }, { written: '電気代', kana: 'でんきだい', meaning: 'electricity bill' }],
      'A person ({亻|ninben|person}) beside a stake in the ground: one guard takes over from the next. Generations replacing each other make an era. Each shift has to be paid for, hence the bill.'),
    kanji3('以', 'from (a point)', [{ kana: 'い', where: 'in {以上|ijō|or more}, {以下|ika|or less} and {以外|igai|except}' }],
      [{ written: '以上', kana: 'いじょう', meaning: '… or more, over' }, { written: '以下', kana: 'いか', meaning: '… or less, under' }, { written: '以外', kana: 'いがい', meaning: 'except, other than' }],
      'A person ({人|hito|person}) on the right, a little hook and dot on the left: someone drawing a line in the sand. Everything is counted from that line: above it, below it, or outside it.'),
    kanji3('力', 'power, strength', [{ kana: 'ちから', where: 'on its own: {力|chikara|strength}' }],
      [{ written: '力', kana: 'ちから', meaning: 'strength, power' }],
      'A flexed arm, or a plough biting into the soil. It looks like katakana カ, but this one is all muscle.'),
  ])

const kanji4 = kanjiFor('i7-kj4')
const kj4 = lesson('i7-kj4', 'kanji', 'Kanji: drive, build, screen and sound',
  'Seven kanji for moving, building and watching: the two halves of {運転|unten|driving}, the kanji in {建物|tatemono|building}, the two in {公園|kōen|park} and {田中さん|Tanaka-san|Mr./Ms. Tanaka}, and the ones behind movies and music.',
  [
    kanji4('運', 'carry; luck', [{ kana: 'うん', where: 'in {運転|unten|driving} and {運動|undō|exercise}' }, { kana: 'はこ', where: 'in {運ぶ|hakobu|carry}' }],
      [{ written: '運転', kana: 'うんてん', meaning: 'driving' }, { written: '運動する', kana: 'うんどうする', meaning: 'exercise, work out' }, { written: '運ぶ', kana: 'はこぶ', meaning: 'carry, transport' }],
      'An army ({軍|gun|army}) marching along a road ({辶|shinnyō|road}), carrying everything it owns. It also means luck, because a marching army needs plenty.'),
    kanji4('転', 'turn, roll', [{ kana: 'てん', where: 'in {運転|unten|driving} and {運転手|untenshu|driver}' }],
      [{ written: '運転', kana: 'うんてん', meaning: 'driving' }, { written: '運転手', kana: 'うんてんしゅ', meaning: 'driver (as a job)' }],
      'A car ({車|kuruma|car}) on the left, and on the right two lines over a twist: wheels turning round and round. Carry ({運|un|carry}) plus turn: driving.'),
    kanji4('建', 'build', [{ kana: 'た', where: 'in {建てる|tateru|build}' }, { kana: 'たて', where: 'in {建物|tatemono|building}' }],
      [{ written: '建てる', kana: 'たてる', meaning: 'build' }, { written: '建物', kana: 'たてもの', meaning: 'building' }],
      'A writing brush ({聿|fude|brush}) drawing up plans, set on a long stretched-out road. First the drawing, then the road, then the building.'),
    kanji4('公', 'public', [{ kana: 'こう', where: 'in {公園|kōen|park}' }],
      [{ written: '公園', kana: 'こうえん', meaning: 'park' }],
      'Eight ({八|hachi|eight}) splitting open above a small private box (the katakana ム). What was private is opened up to everyone: public. A park is a public garden.'),
    kanji4('田', 'rice field', [{ kana: 'た', where: 'in {田中さん|Tanaka-san|Mr./Ms. Tanaka}' }],
      [{ written: '田中さん', kana: 'たなかさん', meaning: 'Mr./Ms. Tanaka' }],
      'A rice field seen from above, cut into four paddies by little paths. {田中|Tanaka|Tanaka} means "in the middle of the rice fields", which tells you where his family started.'),
    kanji4('映', 'reflect, project', [{ kana: 'えい', where: 'in {映画|eiga|movie}' }],
      [{ written: '映画', kana: 'えいが', meaning: 'movie' }],
      'The sun ({日|hi|sun}) next to the centre ({央|ō|centre}): light thrown onto the middle of a screen. Projecting. Add a picture ({画|ga|picture}) and you have a movie.'),
    kanji4('音', 'sound', [{ kana: 'おと', where: 'on its own: {音|oto|sound}' }, { kana: 'おん', where: 'in {音楽|ongaku|music}' }],
      [{ written: '音', kana: 'おと', meaning: 'sound, noise' }, { written: '音楽', kana: 'おんがく', meaning: 'music' }],
      'Someone standing ({立|tatsu|stand}) over the sun ({日|hi|sun}), singing at sunrise. Sound. Make it fun ({楽|gaku|fun}) and it is music.'),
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
  blurb: 'What you can do and how things change: skill words (swim, sing, play an instrument, drive), noun + が できます, the dictionary form + ことが できます, the potential form (る → られる, う-row → え-row + る, する → できる, くる → こられる) with が, "can\'t" with 〜ません, 〜に なります and 〜く なります (become), words for work and society (people at work, the office, working verbs, phones and computers, buildings and industry, prices and amounts, news and media, society), and twenty-seven kanji: 歌 走 英 語 車 楽 仕 事 社 員 者 業 工 計 画 品 料 代 以 力 運 転 建 公 田 映 音.',
  lessons: [skills, dekiru, koto, ru, u, kanou, naru, kanjiLesson, v1, v2, v3, v4, v5, v6, v7, v8, kj2, kj3, kj4, thenNow],
  test: { size: 20, pass: 0.8 },
}
