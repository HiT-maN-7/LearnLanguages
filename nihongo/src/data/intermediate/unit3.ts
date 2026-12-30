import { DE, KA, kanjiFor, lessonsFor, NI, NO, or, sentences, swap, WA, WO, words, type P } from '../basic/build'
import type { Unit } from '../basic/types'

const lesson = lessonsFor('i3')

// Unit 3 parts.
const II: P = ['いいです', "it's OK", undefined, 'ii desu']
const IKEMASEN: P = ['いけません', "it's not allowed"]
const NARIMASEN: P = ['なりません', "it won't do"]
const NARIMASENKA: P = ['なりませんか', "won't it do?", undefined, 'narimasen ka']
const KOKO: P = ['ここ', 'here']
const SHASHIN: P = ['しゃしん', 'photo', '写真']
const KUTSU: P = ['くつ', 'shoes', '靴']
const NAKA: P = ['なか', 'inside', '中']
const SOTO: P = ['そと', 'outside', '外']
const TABAKO: P = ['たばこ', 'cigarette']
const DAME: P = ['だめ', 'no good']
const DESU: P = ['です', 'is']
const KUDASAI: P = ['ください', 'please']
const SENSEI: P = ['せんせい、', 'Sensei,', '先生、', 'sensei']

// ---------- Intermediate Unit 3: rules & permission ----------

const vocab = lesson('i3-words', 'vocab', 'Words for rules',
  'Words for what you may do, what you may not, and what Sensei will catch you doing anyway. Each verb\'s て-form is in its note: you will need it straight away.',
  [
    ...words('i3-words', 'thing', [
      { id: 'shashin', kana: 'しゃしん', written: '写真', meaning: 'photo, picture', note: 'Photo, picture. {しゃしんを とります|shashin o torimasu|take a photo}. Both of its kanji, {写|sha|copy} and {真|shin|true}, are in this unit.' },
      { id: 'tabako', kana: 'たばこ', meaning: 'cigarette, tobacco', note: 'Cigarette, tobacco. It arrived from Portuguese in the 1500s and never left. Neither did the smoking areas.' },
    ]),
    ...words('i3-words', 'verb', [
      { id: 'torimasu', kana: 'とります', written: '撮ります', meaning: 'take (a photo)', note: 'Take (a photo): {しゃしんを とります|shashin o torimasu|take a photo}. り before ます, so the て-form is *とって*.' },
      { id: 'tsukaimasu', kana: 'つかいます', written: '使います', meaning: 'use', note: 'Use: {かさを つかいます|kasa o tsukaimasu|use an umbrella}. い before ます, so *つかって*. Kanji {使|tsuka|use} later in this unit.' },
      { id: 'suimasu', kana: 'すいます', written: '吸います', meaning: 'smoke (a cigarette)', note: 'Smoke: {たばこを すいます|tabako o suimasu|smoke a cigarette}. Literally "inhale". て-form *すって*. Sensei does not approve, but Sensei does not approve of most things.' },
      { id: 'nugimasu', kana: 'ぬぎます', written: '脱ぎます', meaning: 'take off (shoes, clothes)', note: 'Take off: {くつを ぬぎます|kutsu o nugimasu|take off your shoes}. て-form *ぬいで*: ぎ → いで, the rule Basic Unit 8 said you would meet later. Later is now.' },
      { id: 'akemasu', kana: 'あけます', written: '開けます', meaning: 'open (a door, a window)', note: 'Open: {まどを あけます|mado o akemasu|open the window}. Easy group: あけ*ます* → あけ*て*.' },
    ]),
    ...words('i3-words', 'position', [
      { id: 'soto', kana: 'そと', written: '外', meaning: 'outside', note: 'Outside, the opposite of {なか|naka|inside}: {そとで たべます|soto de tabemasu|eat outside}. Kanji {外|soto|outside} later in this unit.' },
    ]),
  ])

const temo = lesson('i3-temo', 'grammar', '〜ても いいですか: may I?',
  'Asking permission, the polite way: て-form, plus も, plus いいですか. Literally "even if I do it, is it good?" It is how you avoid a scolding before it happens.',
  sentences('i3-temo', [
    { parts: [KOKO, DE, SHASHIN, WO, ['とっても', 'even if (I) take', '撮っても'], II, KA], en: 'May I take photos here?', orders: [swap(7, [0, 1], [2, 3])], note: 'とって + も + いいですか. The museum question. The answer is often no.' },
    { parts: [['まど', 'window', '窓'], WO, ['あけても', 'even if (I) open', '開けても'], II, KA], en: 'May I open the window?' },
    { parts: [['この', 'this'], ['かさ', 'umbrella', '傘'], WO, ['つかっても', 'even if (I) use', '使っても'], II, KA], en: 'May I use this umbrella?' },
    { parts: [['テレビ', 'TV'], WO, ['みても', 'even if (you) watch', '見ても'], II], en: 'You may watch TV.', note: 'No か: now it is not a question, it is permission. Granted, for once.' },
    { parts: [TABAKO, WO, ['すっても', 'even if (I) smoke', '吸っても'], II, KA], en: 'May I smoke?' },
  ]),
  {
    pattern: [{ jp: '〜ても', gloss: 'even if (I) do' }, { jp: 'いいですか', gloss: 'is it OK?' }],
    points: [
      '*て-form + も + いいですか* = "may I?": {とっても いいですか|tottemo ii desu ka|may I take (a photo)?}, {あけても いいですか|aketemo ii desu ka|may I open (it)?}.',
      'Drop the か and you give permission: {みても いいです|mitemo ii desu|you may watch}.',
      'The happy answer: {はい、いいです|hai, ii desu|yes, that\'s fine}. The unhappy one is next lesson.',
      'て-forms from this unit: とって, つかって, すって, あけて, and ぬいで. Any verb works: {たべても|tabetemo|even if (I) eat}, {のんでも|nondemo|even if (I) drink}.',
    ],
  })

const tewa = lesson('i3-tewa', 'grammar', '〜ては いけません: must not',
  'Now the "no". The て-form plus は plus いけません: "if you do that, it is not allowed". Signs, teachers and Japanese grandmothers speak fluent いけません.',
  [
    ...words('i3-tewa', 'rule', [
      { id: 'kinshi', kana: 'きんし', written: '禁止', meaning: 'prohibited, forbidden', note: 'Prohibited. You will mostly read it, on signs: {写真禁止|shashin kinshi|no photography}. Nobody says it to your face; the sign says it for them. Kanji {止|shi|stop} later in this unit.' },
      { id: 'dame', kana: 'だめ', meaning: 'no good, not allowed', note: 'No good, not allowed. {だめです|dame desu|that\'s not allowed} is the everyday "no". Short, blunt, and very effective on children and students.' },
    ]),
    ...sentences('i3-tewa', [
      { parts: [['としょかん', 'library', '図書館'], DE, WA, ['たべては', 'if (you) eat', '食べては', 'tabete wa'], IKEMASEN], en: 'You mustn\'t eat in the library.', note: 'としょかんで + は: "in the library, at least". The は in たべては is the particle too, so it is read *wa*.' },
      { parts: [KOKO, DE, TABAKO, WO, ['すっては', 'if (you) smoke', '吸っては', 'sutte wa'], IKEMASEN], en: 'You mustn\'t smoke here.', orders: [swap(6, [0, 1], [2, 3])] },
      { parts: [['がっこう', 'school', '学校'], DE, ['ゲーム', 'video game'], WO, ['しては', 'if (you) play', undefined, 'shite wa'], IKEMASEN], en: 'You mustn\'t play video games at school.', orders: [swap(6, [0, 1], [2, 3])], note: 'Tanaka, take note.' },
      { parts: [['へや', 'room', '部屋'], or(NI, 'へ'), KUTSU, ['で', 'in (wearing)'], ['はいっては', 'if (you) enter', '入っては', 'haitte wa'], IKEMASEN], en: 'You mustn\'t go into the room with your shoes on.', orders: [swap(6, [0, 1], [2, 3])], note: 'くつで: "by means of shoes", so, wearing them. In a Japanese home this is the first rule, and the most serious.' },
      { parts: [['この', 'this'], ['ドア', 'door'], WO, ['あけては', 'if (you) open', '開けては', 'akete wa'], IKEMASEN], en: 'You mustn\'t open this door.' },
      { parts: [KOKO, DE, SHASHIN, WO, ['とっては', 'if (you) take', '撮っては', 'totte wa'], DAME, DESU], en: 'Taking photos here is not allowed.', orders: [swap(7, [0, 1], [2, 3])], note: '〜ては だめです: the same rule with the everyday だめ. A little less official, just as final.' },
    ]),
  ],
  {
    pattern: [{ jp: '〜ては', gloss: 'if (you) do' }, { jp: 'いけません', gloss: 'it\'s not allowed' }],
    points: [
      '*て-form + は + いけません* = "you must not": {たべては いけません|tabete wa ikemasen|you mustn\'t eat}. That は is the particle, so it is read *wa*.',
      'Swap いけません for {だめです|dame desu|it\'s no good} and it sounds more everyday. Same no.',
      'It is strong: rules, signs, teachers, parents. If a friend asks "may I?" and you mean no, a soft {すみません、ちょっと…|sumimasen, chotto…|sorry, that\'s a bit…} is kinder.',
      'Compare: {とっても いいです|tottemo ii desu|you may take (photos)} / {とっては いけません|totte wa ikemasen|you mustn\'t take (photos)}. も for yes, は for no.',
    ],
  })

const nai = lesson('i3-nai', 'grammar', 'ない-forms: the raw material',
  'The next two patterns, "must" and "don\'t have to", are built from the ない-form you met in Unit 1. So first, more ない-forms. Same rules, new verbs.',
  words('i3-nai', 'naiform', [
    { id: 'nuganai', kana: 'ぬがない', written: '脱がない', meaning: 'not take off (ない-form)', note: 'ぬぎます → {ぬぐ|nugu|take off (dictionary form)} → ぬ*が*ない. ぐ moves to the あ-row: が.' },
    { id: 'tsukawanai', kana: 'つかわない', written: '使わない', meaning: 'not use (ない-form)', note: 'つかいます → {つかう|tsukau|use (dictionary form)} → つか*わ*ない. A final う becomes わ, exactly like {かわない|kawanai|not buy}.' },
    { id: 'kakanai', kana: 'かかない', written: '書かない', meaning: 'not write (ない-form)', note: '{かく|kaku|write} → か*か*ない. く → か.' },
    { id: 'matanai', kana: 'またない', written: '待たない', meaning: 'not wait (ない-form)', note: '{まつ|matsu|wait} → ま*た*ない. つ → た, same row.' },
    { id: 'hatarakanai', kana: 'はたらかない', written: '働かない', meaning: 'not work (ない-form)', note: 'はたらきます → {はたらく|hataraku|work (dictionary form)} → はたら*か*ない. Sensei\'s favourite form of this verb.' },
    { id: 'okinai', kana: 'おきない', written: '起きない', meaning: 'not get up (ない-form)', note: 'る-verb: {おきる|okiru|get up} → おき*ない*. Drop る, add ない. The easy group stays easy.' },
    { id: 'akenai', kana: 'あけない', written: '開けない', meaning: 'not open (ない-form)', note: 'る-verb: あけます → {あける|akeru|open (dictionary form)} → あけ*ない*. An え-sound before ます usually means the easy group.' },
  ]),
  {
    pattern: [{ jp: 'かかない', gloss: 'not write' }, { jp: '→ かかなければ', gloss: 'ない → なければ' }, { jp: '→ かかなくても', gloss: 'ない → なくても' }],
    points: [
      'Make the *ない-form* first, with the Unit 1 rules: {ぬぐ|nugu|take off} → ぬがない, {おきる|okiru|get up} → おきない, する → しない, くる → こない.',
      '*"Must"* starts here: drop the い of ない, add *ければ*. かかない → かかなければ, "if (you) don\'t write".',
      '*"Don\'t have to"* starts here too: drop the い, add *くても*. かかない → かかなくても, "even if (you) don\'t write".',
      'Why it works: ない bends like an い-adjective. {たかい|takai|expensive} → たかくても, so ない → なくても. Japanese is consistent when it wants to be.',
    ],
  })

const must = lesson('i3-must', 'grammar', '〜なければ なりません: must',
  'Japanese says "must" with a double negative: "if you don\'t do it, it won\'t do". Long, yes. You will get fast at it, because it is everywhere.',
  sentences('i3-must', [
    { parts: [['にほん', 'Japan', '日本'], NO, ['うち', 'home'], DE, WA, KUTSU, WO, ['ぬがなければ', 'if (you) don\'t take off', '脱がなければ'], NARIMASEN], en: 'In Japanese homes, you have to take off your shoes.', note: 'ぬがない → ぬがなければ なりません. Socks with holes: also a rule, unwritten.' },
    { parts: [['まいにち', 'every day', '毎日'], ['にほんご', 'Japanese', '日本語'], WO, ['べんきょうしなければ', 'if (you) don\'t study', '勉強しなければ', 'benkyou shinakereba'], NARIMASEN], en: 'You have to study Japanese every day.', note: 'しない → しなければ. Sensei\'s position on this is not negotiable.' },
    { parts: [['この', 'this'], ['ノート', 'notebook'], NI, ['なまえ', 'name', '名前'], WO, ['かかなければ', 'if (you) don\'t write', '書かなければ'], NARIMASEN], en: 'You have to write your name in this notebook.' },
    { parts: [['あした', 'tomorrow', '明日'], ['しちじ', '7:00', '七時'], NI, ['おきなければ', 'if (I) don\'t get up', '起きなければ'], NARIMASEN], en: 'I have to get up at seven tomorrow.', note: 'る-verb: おきない → おきなければ.' },
    { parts: [['どようび', 'Saturday', '土曜日'], NI, ['はたらかなければ', 'if (I) don\'t work', '働かなければ'], NARIMASEN], en: 'I have to work on Saturday.', note: 'はたらかない → はたらかなければ. The saddest sentence in this unit.' },
  ]),
  {
    pattern: [{ jp: '〜なければ', gloss: 'if (you) don\'t' }, { jp: 'なりません', gloss: 'it won\'t do' }],
    points: [
      '*ない-form, drop い, + ければ なりません* = "must, have to": {いかなければ なりません|ikanakereba narimasen|I have to go}.',
      'Every group works the same way once you have the ない-form: {おきなければ|okinakereba|if (I) don\'t get up}, {こなければ|konakereba|if (I) don\'t come}, {べんきょうしなければ|benkyou shinakereba|if (I) don\'t study}.',
      'Ask with か: {ぬがなければ なりませんか|nuganakereba narimasen ka|do I have to take them off?}.',
      'With friends it shrinks to *なきゃ*: {いかなきゃ|ikanakya|gotta go}. Mostly heard from people who are already late.',
    ],
  })

const nakutemo = lesson('i3-nakutemo', 'grammar', '〜なくても いいです: don\'t have to',
  'The good news pattern. ない-form, drop the い, add くても いいです: "even if you don\'t, it\'s fine". Sensei uses it rarely. Treasure each one.',
  sentences('i3-nakutemo', [
    { parts: [['あした', 'tomorrow', '明日'], WA, ['がっこう', 'school', '学校'], or(NI, 'へ'), ['こなくても', 'even if (you) don\'t come', '来なくても'], II], en: 'You don\'t have to come to school tomorrow.', note: 'こない → こなくても. The irregulars play along.' },
    { parts: [KUTSU, WO, ['ぬがなくても', 'even if (you) don\'t take off', '脱がなくても'], II], en: 'You don\'t have to take off your shoes.' },
    { parts: [['ペン', 'pen'], WO, ['つかわなくても', 'even if (you) don\'t use', '使わなくても'], II], en: 'You don\'t have to use a pen.' },
    { parts: [['きょう', 'today', '今日'], WA, ['にほんご', 'Japanese', '日本語'], WO, ['べんきょうしなくても', 'even if (you) don\'t study', '勉強しなくても', 'benkyou shinakutemo'], II], en: 'You don\'t have to study Japanese today.', note: 'Sensei said this once. Nobody believed it.' },
    { parts: [KOKO, DE, ['またなくても', 'even if (you) don\'t wait', '待たなくても'], II], en: 'You don\'t have to wait here.' },
  ]),
  {
    pattern: [{ jp: '〜なくても', gloss: 'even if (you) don\'t' }, { jp: 'いいです', gloss: 'it\'s OK' }],
    points: [
      '*ない-form, drop い, + くても いいです* = "you don\'t have to": {こなくても いいです|konakutemo ii desu|you don\'t have to come}.',
      'The mirror of 〜ても いいです: {たべても いいです|tabetemo ii desu|you may eat} / {たべなくても いいです|tabenakutemo ii desu|you don\'t have to eat}.',
      'It answers "must I?": {かかなければ なりませんか|kakanakereba narimasen ka|do I have to write it?} → {いいえ、かかなくても いいです|iie, kakanakutemo ii desu|no, you don\'t have to}.',
    ],
  })

const visit = lesson('i3-visit', 'grammar', 'Asking: at Tanaka\'s house',
  'Maria is visiting Tanaka\'s family for the first time. Before the visit, at the door and in the living room, she has questions. Good ones, for once.',
  sentences('i3-visit', [
    { parts: [['おみやげ', 'souvenir', 'お土産'], WO, ['かわなければ', 'if (I) don\'t buy', '買わなければ'], NARIMASENKA], en: 'Do I have to buy a souvenir?', note: 'Bringing a small gift when you visit is a strong custom. Maria is right to ask.' },
    { parts: [['いいえ、', 'no,'], ['おみやげ', 'souvenir', 'お土産'], or(WA, 'を'), ['かわなくても', 'even if (you) don\'t buy', '買わなくても'], II], en: 'No, you don\'t have to buy a souvenir.', note: 'おみやげは: the thing being talked about moves to は in the answer. を is fine too. Maria will buy one anyway.' },
    { parts: [KUTSU, WO, ['ぬがなければ', 'if (I) don\'t take off', '脱がなければ'], NARIMASENKA], en: 'Do I have to take off my shoes?' },
    { parts: [['はい、', 'yes,'], KUTSU, or(WA, 'を'), KOKO, DE, ['ぬいで', 'take off', '脱いで'], KUDASAI], en: 'Yes, please take your shoes off here.', note: 'A "yes" to "must I?" often comes as a polite request. ぬいで: ぎ → いで.' },
    { parts: [['この', 'this'], ['へや', 'room', '部屋'], DE, TABAKO, WO, ['すっても', 'even if (I) smoke', '吸っても'], II, KA], en: 'May I smoke in this room?', orders: [swap(8, [0, 2], [3, 4])] },
    { parts: [['いいえ、', 'no,'], ['うち', 'house'], NO, NAKA, DE, WA, DAME, DESU], en: 'No, not inside the house.', note: 'うちの なかでは: "inside the house, at least". The garden is another story.' },
  ]),
  {
    pattern: [{ jp: '〜なければ なりませんか', gloss: 'do I have to?' }, { jp: '〜ても いいですか', gloss: 'may I?' }],
    points: [
      'Ask with か, answer with the matching pattern. "Must I?" → {いいえ、〜なくても いいです|iie, …nakutemo ii desu|no, you don\'t have to}. "May I?" → {いいえ、だめです|iie, dame desu|no, you can\'t}.',
      'A yes to "must I?" is often a request: {はい、ぬいでください|hai, nuide kudasai|yes, please take them off}.',
      'In answers, the thing often moves to は: {くつは ここで ぬいでください|kutsu wa koko de nuide kudasai|shoes: please take them off here}. It sets the shoes apart, like a label. を works too.',
    ],
  })

const kanji = kanjiFor('i3-kanji')
const kanjiLesson = lesson('i3-kanji', 'kanji', 'Kanji: use, copy, true, outside, name, stop',
  'Six kanji for rules and the signs that enforce them. Two of them team up in a word you know: {写真|shashin|photo}. One has been hiding in your {名前|namae|name} since Basic Unit 1.',
  [
    kanji('使', 'use', [{ kana: 'つか', where: 'in {使います|tsukaimasu|use}' }],
      [{ written: '使います', kana: 'つかいます', meaning: 'use' }],
      'On the left, a person ({人|hito|person}) squeezed thin. On the right, an official with his records. People are what officials use. Mostly for paperwork.'),
    kanji('写', 'copy; photograph', [{ kana: 'しゃ', where: 'in {写真|shashin|photo}' }],
      [{ written: '写真', kana: 'しゃしん', meaning: 'photo, picture' }],
      'A lid on top, like the cover of a camera lens. Underneath, the shape being copied. A photo is a copy of what was in front of the lens.'),
    kanji('真', 'true, real', [{ kana: 'しん', where: 'in {写真|shashin|photo}' }],
      [{ written: '写真', kana: 'しゃしん', meaning: 'photo, picture' }],
      'Ten ({十|juu|ten}) on top, an eye ({目|me|eye}) in the middle: ten eyes looked, and agreed it is true. {写真|shashin|photo} is "a copy of the truth". Filters had not been invented yet.'),
    kanji('外', 'outside', [{ kana: 'そと', where: 'in {外|soto|outside}' }],
      [{ written: '外', kana: 'そと', meaning: 'outside' }],
      'On the left, evening ({夕|yuu|evening}); on the right, a fortune-teller\'s mark. Fortune-tellers worked outside, in the evening, where the customers could not see them clearly.'),
    kanji('名', 'name', [{ kana: 'な', where: 'in {名前|namae|name}' }, { kana: 'めい', where: 'in {有名|yuumei|famous}' }],
      [{ written: '名前', kana: 'なまえ', meaning: 'name' }, { written: '有名', kana: 'ゆうめい', meaning: 'famous' }],
      'Evening ({夕|yuu|evening}) on top, a mouth ({口|kuchi|mouth}) below. In the dark nobody can see you, so you shout your name. Shout it often enough and you become {有名|yuumei|famous}.'),
    kanji('止', 'stop', [{ kana: 'し', where: 'in {禁止|kinshi|prohibited}' }],
      [{ written: '禁止', kana: 'きんし', meaning: 'prohibited, forbidden' }],
      'A foot planted on the ground: stopped. Every Japanese stop sign says {止まれ|tomare|stop!}, and every "no" sign ends in {禁止|kinshi|prohibited}.'),
  ])

// ---------- N4 vocabulary: town, buildings, getting around ----------

const townWords = lesson('i3-v1', 'vocab', 'Words: around town',
  'Rules are no use if you cannot find the building they apply in. First, the places every Japanese town has, from the bank to the little police box on the corner.',
  words('i3-v1', 'town', [
    { id: 'machi', kana: 'まち', written: '町', meaning: 'town', note: 'Town, or a district of a city: {まちを あるく|machi o aruku|walk around town}. Bigger than a village, smaller than Tokyo\'s opinion of itself. Kanji {町|machi|town} later in this unit.' },
    { id: 'kouen', kana: 'こうえん', written: '公園', meaning: 'park', note: 'Park: {こうえんで あそぶ|kouen de asobu|play in the park}. Sensei goes there to think, and to hide from students.' },
    { id: 'ginkou', kana: 'ぎんこう', written: '銀行', meaning: 'bank', note: 'Bank. Open on weekdays, closed exactly when you need it. Kanji {銀|gin|silver} later in this unit: money used to be silver.' },
    { id: 'yuubinkyoku', kana: 'ゆうびんきょく', written: '郵便局', meaning: 'post office', note: 'Post office: look for the red 〒 sign. Stamps, parcels and, in Japan, a bank as well.' },
    { id: 'kouban', kana: 'こうばん', written: '交番', meaning: 'police box', note: 'Police box: the tiny police station on the corner. Lost? Ask there. The officers give directions all day, mostly to tourists holding the map upside down.' },
    { id: 'puuru', kana: 'プール', meaning: 'swimming pool', note: 'Swimming pool. In summer every school has one open, and every public pool has a list of rules longer than the pool.' },
    { id: 'bijutsukan', kana: 'びじゅつかん', written: '美術館', meaning: 'art museum', note: 'Art museum. The perfect place to ask {しゃしんを とっても いいですか|shashin o tottemo ii desu ka|may I take photos?}. The answer is usually no.' },
    { id: 'doubutsuen', kana: 'どうぶつえん', written: '動物園', meaning: 'zoo', note: 'Zoo: literally "animal garden". Animals on one side of the fence, children on the other, everyone staring.' },
    { id: 'taishikan', kana: 'たいしかん', written: '大使館', meaning: 'embassy', note: 'Embassy: your country\'s house abroad. You visit when you lose your passport. Try not to.' },
    { id: 'shiyakusho', kana: 'しやくしょ', written: '市役所', meaning: 'city hall', note: 'City hall, the town office: {し|shi|city} + {やくしょ|yakusho|public office}. Forms, stamps, queues. Bring a book.' },
    { id: 'ekimae', kana: 'えきまえ', written: '駅前', meaning: 'in front of the station', note: 'The area in front of the station: {えき|eki|station} + {まえ|mae|in front}. Every Japanese town has one, with a bank, a café and a crowd: {えきまえで あう|ekimae de au|meet in front of the station}.' },
    { id: 'kinjo', kana: 'きんじょ', written: '近所', meaning: 'neighbourhood', note: 'Neighbourhood, the area around your home: {きんじょの こうえん|kinjo no kouen|the park in my neighbourhood}. The neighbours *will* notice if you put the rubbish out on the wrong day.' },
  ]))

const shopWords = lesson('i3-v2', 'vocab', 'Words: shops',
  'Where to buy things, and where to sit down afterwards. Most shops are just the product plus や, which is the laziest naming system in the world. Sensei approves.',
  [
    ...words('i3-v2', 'town', [
      { id: 'honya', kana: 'ほんや', written: '本屋', meaning: 'bookshop', note: 'Bookshop: {ほん|hon|book} + や, the shop that sells it. Put や after a product and you get its shop. Kanji {屋|ya|shop} later in this unit.' },
      { id: 'hanaya', kana: 'はなや', written: '花屋', meaning: 'flower shop, florist', note: 'Flower shop, florist: {はな|hana|flower} + や. Same trick as {ほんや|honya|bookshop}.' },
      { id: 'panya', kana: 'パンや', written: 'パン屋', meaning: 'bakery', note: 'Bakery: パン + や. Yes, や works on katakana too. It is very generous.' },
      { id: 'yaoya', kana: 'やおや', written: '八百屋', meaning: 'greengrocer', note: 'Greengrocer, the vegetable shop. It is written {八百屋|yaoya|greengrocer}, "eight hundred shop": it sells eight hundred things. The reading is special; just learn it.' },
      { id: 'kissaten', kana: 'きっさてん', written: '喫茶店', meaning: 'café, coffee shop', note: 'Café, coffee shop, the old-fashioned kind with jazz and thick toast. Kanji {店|ten|shop} later in this unit, the same one as in {みせ|mise|shop}.' },
      { id: 'eigakan', kana: 'えいがかん', written: '映画館', meaning: 'cinema, movie theater', note: 'Cinema: {えいが|eiga|movie} + かん, a big building. Same かん as in {としょかん|toshokan|library}: kanji {館|kan|hall} later in this unit.' },
      { id: 'konbini', kana: 'コンビニ', meaning: 'convenience store', note: 'Convenience store, short for コンビニエンスストア. Open all night, sells everything, and you can even pay your bills there. Japan runs on them.' },
      { id: 'depaato', kana: 'デパート', meaning: 'department store', note: 'Department store. The food floor in the basement hands out free samples. Sensei goes there for "research".' },
      { id: 'gasorinsutando', kana: 'ガソリンスタンド', meaning: 'gas station, petrol station', note: 'Gas station: Japanese-made English, "gasoline stand". Nobody outside Japan says it. Everybody inside Japan does.' },
    ]),
    ...words('i3-v2', 'dictform', [
      { id: 'chuumonsuru', kana: 'ちゅうもんする', written: '注文する', meaning: 'order (food, goods)', note: 'Order: {コーヒーを ちゅうもんする|koohii o chuumon suru|order a coffee}. ます form ちゅうもんします. Kanji {注|chuu|pour} later in this unit.' },
    ]),
  ])

const buildingWords = lesson('i3-v3', 'vocab', 'Words: in a building',
  'Inside the building now: where you go in, where you go up, who is waiting for you, and the room you will need most urgently. Rules live here too, usually on signs.',
  [
    ...words('i3-v3', 'town', [
    { id: 'byouin', kana: 'びょういん', written: '病院', meaning: 'hospital', note: 'Hospital, or a doctor\'s clinic. Mind the long びょう: {びよういん|biyouin|hair salon} has a short よ. Say it wrong and you get a haircut instead of a diagnosis.' },
    { id: 'shokudou', kana: 'しょくどう', written: '食堂', meaning: 'cafeteria, dining hall', note: 'Cafeteria, dining hall, or a cheap little diner: {がくせいしょくどう|gakusei shokudou|student cafeteria}. Cheap, fast and filling.' },
    { id: 'kyoushitsu', kana: 'きょうしつ', written: '教室', meaning: 'classroom', note: 'Classroom: the teaching room. Also a class you sign up for: {りょうりきょうしつ|ryouri kyoushitsu|cooking class}.' },
    { id: 'madoguchi', kana: 'まどぐち', written: '窓口', meaning: 'counter, service window', note: 'The counter where a clerk serves you, at a bank, a station or the post office: {まど|mado|window} + {くち|kuchi|mouth}, softened to ぐち. Take a number and wait.' },
    { id: 'iriguchi', kana: 'いりぐち', written: '入口', meaning: 'entrance', note: 'Entrance: {はいる|hairu|enter} + {くち|kuchi|mouth}, and くち softens to ぐち. The building\'s mouth. You are lunch.' },
    { id: 'deguchi', kana: 'でぐち', written: '出口', meaning: 'exit', note: 'Exit: {でる|deru|leave} + ぐち. Big stations have dozens. Pick the wrong one and you come up in another neighbourhood.' },
    { id: 'kaidan', kana: 'かいだん', written: '階段', meaning: 'stairs', note: 'Stairs: {かいだんを のぼる|kaidan o noboru|climb the stairs}. Sensei takes the lift and calls it "saving energy for teaching".' },
    { id: 'erebeetaa', kana: 'エレベーター', meaning: 'elevator, lift', note: 'Elevator, lift. Whoever stands by the buttons holds the door for everyone. Do not be the one who lets it close.' },
    { id: 'esukareetaa', kana: 'エスカレーター', meaning: 'escalator', note: 'Escalator. People stand on the left in Tokyo and on the right in Osaka. Stand on the wrong side and the whole queue sighs at you.' },
    { id: 'toire', kana: 'トイレ', meaning: 'toilet, restroom', note: 'Toilet: {トイレは どこですか|toire wa doko desu ka|where is the toilet?}. Possibly the most useful sentence in this whole course.' },
    ]),
    ...words('i3-v3', 'person', [
    { id: 'isha', kana: 'いしゃ', written: '医者', meaning: 'doctor', note: 'Doctor. Politely {おいしゃさん|oishasan|the doctor}, and to their face, {せんせい|sensei|Doctor}. Doctors are せんせい too, which Sensei finds only fair.' },
    { id: 'haisha', kana: 'はいしゃ', written: '歯医者', meaning: 'dentist', note: 'Dentist: {は|ha|tooth} + {いしゃ|isha|doctor}. The doctor you visit too late and leave with a lighter wallet.' },
    ]),
  ])

const transportWords = lesson('i3-v4', 'vocab', 'Words: trains and buses',
  'Getting around. Japanese public transport is famously punctual, which removes your best excuse for being late. Sorry.',
  [
    ...words('i3-v4', 'transport', [
    { id: 'densha', kana: 'でんしゃ', written: '電車', meaning: 'train', note: 'Train: literally "electric car". Japanese trains leave on the second. If you are on time, you are late. Kanji {電|den|electricity} later in this unit.' },
    { id: 'chikatetsu', kana: 'ちかてつ', written: '地下鉄', meaning: 'subway, underground', note: 'Subway: literally "under-ground iron". Tokyo has thirteen lines. Sensei has a map, and a headache.' },
    { id: 'jitensha', kana: 'じてんしゃ', written: '自転車', meaning: 'bicycle', note: 'Bicycle, the favourite way to the station. Park it where you are allowed to, or it disappears overnight.' },
    { id: 'basu', kana: 'バス', meaning: 'bus', note: 'Bus. On some you get on at the back and pay at the front; on others, the other way round. Watch the person in front of you.' },
    { id: 'takushii', kana: 'タクシー', meaning: 'taxi', note: 'Taxi. In Japan the back door opens by itself. Do not touch it. The driver is very proud of that door.' },
    { id: 'baiku', kana: 'バイク', meaning: 'motorbike, scooter', note: 'Motorbike, scooter: from English "bike", but the kind with an engine. The pedal kind is a {じてんしゃ|jitensha|bicycle}.' },
    { id: 'basutei', kana: 'バスてい', written: 'バス停', meaning: 'bus stop', note: 'Bus stop: バス + てい, stop. It has a timetable, and the bus actually follows it.' },
    { id: 'hoomu', kana: 'ホーム', meaning: 'platform (at a station)', note: 'Platform, short for プラットホーム. Not "home". Stand behind the yellow line, please.' },
    { id: 'noriba', kana: 'のりば', written: '乗り場', meaning: 'boarding area (taxi stand, bus stop)', note: 'Where you get on: {タクシーのりば|takushii noriba|taxi stand}. From {のる|noru|ride} + ば, place.' },
    { id: 'norimono', kana: 'のりもの', written: '乗り物', meaning: 'vehicle, means of transport', note: 'Anything you ride: {のる|noru|ride} + {もの|mono|thing}. Trains, buses, and at a theme park, the rides.' },
    { id: 'kyuukou', kana: 'きゅうこう', written: '急行', meaning: 'express (train)', note: 'Express train: it skips the small stations. Get on one by mistake and you will watch your station fly past.' },
    ]),
    ...words('i3-v4', 'person', [
      { id: 'ekiin', kana: 'えきいん', written: '駅員', meaning: 'station staff', note: 'Station staff: {えき|eki|station} + いん, member. Ask them anything about trains. They know everything, including why yours is late, which it almost never is.' },
    ]),
  ])

const moveWords = lesson('i3-v5', 'vocab', 'Words: getting on and off',
  'Verbs for moving through a town: on, off, across, around the corner. Watch the particles: you get *on* with に but *off* with を.',
  words('i3-v5', 'dictform', [
    { id: 'noru', kana: 'のる', written: '乗る', meaning: 'ride, get on', note: 'Ride, get on: the thing you get on takes に, {でんしゃに のる|densha ni noru|get on the train}. う-verb: のります.' },
    { id: 'oriru', kana: 'おりる', written: '降りる', meaning: 'get off (a train, a bus)', note: 'Get off: the thing you leave takes を, {でんしゃを おりる|densha o oriru|get off the train}. る-verb: おります. Same kanji as {ふる|furu|fall (rain)}: things come down.' },
    { id: 'norikaeru', kana: 'のりかえる', written: '乗り換える', meaning: 'change trains, transfer', note: 'Change trains: {のる|noru|ride} + {かえる|kaeru|change}. {つぎの えきで のりかえる|tsugi no eki de norikaeru|change at the next station}. る-verb: のりかえます.' },
    { id: 'magaru', kana: 'まがる', written: '曲がる', meaning: 'turn (a corner)', note: 'Turn: {かどを まがる|kado o magaru|turn at the corner}. The corner takes を. う-verb: まがります.' },
    { id: 'wataru', kana: 'わたる', written: '渡る', meaning: 'cross (a road, a bridge)', note: 'Cross: {はしを わたる|hashi o wataru|cross the bridge}. The thing you cross takes を. う-verb: わたります.' },
    { id: 'tooru', kana: 'とおる', written: '通る', meaning: 'pass through, go along', note: 'Pass through, go along: {こうえんを とおる|kouen o tooru|go through the park}. The long お is spelled with お, not う. う-verb: とおります. Kanji {通|too|pass} later in this unit.' },
    { id: 'kayou', kana: 'かよう', written: '通う', meaning: 'commute, go regularly', note: 'Go somewhere regularly, to school or work: {がっこうに かよう|gakkou ni kayou|go to school (every day)}. う-verb ending in う: かよいます, かよわない. Same kanji as {とおる|tooru|pass through}.' },
    { id: 'tomaru-stop', kana: 'とまる', written: '止まる', meaning: 'stop, come to a halt', note: 'Stop, by itself: {でんしゃが とまる|densha ga tomaru|the train stops}. う-verb: とまります. Its partner {とめる|tomeru|stop (something)} needs someone to do the stopping.' },
    { id: 'tomeru-stop', kana: 'とめる', written: '止める', meaning: 'park, stop (something)', note: 'Stop something, park it: {じてんしゃを とめる|jitensha o tomeru|park the bicycle}. る-verb: とめます. とまる happens on its own; とめる is something you do, with を.' },
    { id: 'koshousuru', kana: 'こしょうする', written: '故障する', meaning: 'break down (machines)', note: 'Break down, for machines: {でんしゃが こしょうした|densha ga koshou shita|the train broke down}. ます form こしょうします. People get tired; machines こしょうする.' },
    { id: 'chikokusuru', kana: 'ちこくする', written: '遅刻する', meaning: 'come in late (to school, work)', note: 'Arrive late for school, work or a meeting: {がっこうに ちこくする|gakkou ni chikoku suru|be late for school}. ます form ちこくします. Sensei writes it down. Every time.' },
  ]))

const directionWords = lesson('i3-v6', 'vocab', 'Words: finding the way',
  'Asking the way is half the adventure in a Japanese town, because the streets mostly have no names. Corners, lights and bridges will have to do.',
  [
    ...words('i3-v6', 'town', [
      { id: 'michi', kana: 'みち', written: '道', meaning: 'road, way', note: 'Road, street, and the way somewhere: {みちを おしえる|michi o oshieru|tell someone the way}. Kanji {道|michi|road} later in this unit.' },
      { id: 'toori', kana: 'とおり', written: '通り', meaning: 'street, avenue', note: 'Street, avenue, usually a big one with a name: {さくらどおり|sakura doori|Sakura Street}. From {とおる|tooru|pass through}: the street is where you pass.' },
      { id: 'kado', kana: 'かど', written: '角', meaning: 'corner', note: 'Corner, of a street or a table: {つぎの かど|tsugi no kado|the next corner}. Turn there with {まがる|magaru|turn}.' },
      { id: 'shingou', kana: 'しんごう', written: '信号', meaning: 'traffic light', note: 'Traffic light. The green light is called {あお|ao|blue} in Japanese. Do not argue; just cross.' },
      { id: 'kousaten', kana: 'こうさてん', written: '交差点', meaning: 'intersection, crossroads', note: 'Intersection: {こうさてんを まがる|kousaten o magaru|turn at the intersection}. Shibuya has the famous one. Stand still there and you will be in a thousand photos.' },
      { id: 'hashi-bridge', kana: 'はし', written: '橋', meaning: 'bridge', note: 'Bridge. Not {はし|hashi|chopsticks}, not {はし|hashi|edge}. A famous monk read "do not cross this はし" and walked straight down the middle: no edge crossed.' },
      { id: 'chizu', kana: 'ちず', written: '地図', meaning: 'map', note: 'Map: {ちずを みる|chizu o miru|look at a map}. Kanji {地|chi|ground} and {図|zu|drawing}, both in this unit: a drawing of the ground.' },
      { id: 'basho', kana: 'ばしょ', written: '場所', meaning: 'place, location', note: 'Place, location: {ばしょは どこですか|basho wa doko desu ka|where is the place?}. Kanji {場|ba|place} later in this unit.' },
      { id: 'oudanhodou', kana: 'おうだんほどう', written: '横断歩道', meaning: 'pedestrian crossing, crosswalk', note: 'Pedestrian crossing, the striped one: {おうだんほどうを わたる|oudan hodou o wataru|use the crossing}. Cross there, on the green light. Sensei is watching.' },
    ]),
    ...words('i3-v6', 'dictform', [
      { id: 'sagasu', kana: 'さがす', written: '探す', meaning: 'look for, search', note: 'Look for: {えきを さがす|eki o sagasu|look for the station}. う-verb: さがします, て-form さがして.' },
    ]),
    ...words('i3-v6', 'adverb', [
      { id: 'massugu', kana: 'まっすぐ', meaning: 'straight (ahead)', note: 'Straight on: {まっすぐ いって ください|massugu itte kudasai|please go straight on}. The easiest direction to follow, and Sensei\'s favourite.' },
    ]),
  ])

const roadWords = lesson('i3-v7', 'vocab', 'Words: rules of the road',
  'Back to this unit\'s favourite subject: rules. This time for the street, where breaking them hurts more than Sensei\'s red pen, and the people who enforce them.',
  [
    ...words('i3-v7', 'rule', [
      { id: 'kisoku', kana: 'きそく', written: '規則', meaning: 'rule, regulation', note: 'Rule: {きそくを まもる|kisoku o mamoru|keep the rules}. It is this unit\'s title in Japanese. Sensei is very fond of it.' },
    ]),
    ...words('i3-v7', 'dictform', [
      { id: 'mamoru', kana: 'まもる', written: '守る', meaning: 'keep (a rule, a promise), protect', note: 'Keep a rule or a promise, protect: {やくそくを まもる|yakusoku o mamoru|keep a promise}. う-verb: まもります.' },
      { id: 'komu', kana: 'こむ', written: '混む', meaning: 'be crowded', note: 'Be crowded, usually as {こんでいる|konde iru|is crowded}: {でんしゃが こんでいます|densha ga konde imasu|the train is crowded}. う-verb, て-form こんで.' },
      { id: 'suku', kana: 'すく', written: '空く', tts: 'すく', meaning: 'be empty (not crowded)', note: 'The opposite of {こむ|komu|be crowded}: {でんしゃが すいています|densha ga suite imasu|the train is empty}. う-verb, て-form すいて. Your stomach does it too: {おなかが すいた|onaka ga suita|I\'m hungry}.' },
      { id: 'chuuisuru', kana: 'ちゅういする', written: '注意する', meaning: 'be careful; warn', note: 'Be careful of something, with に: {くるまに ちゅういして ください|kuruma ni chuui shite kudasai|watch out for cars}. It also means "warn, tell off", which is what Sensei does.' },
    ]),
    ...words('i3-v7', 'noun', [
      { id: 'koutsuu', kana: 'こうつう', written: '交通', meaning: 'traffic, transport', note: 'Traffic, transport: {こうつうが べんりです|koutsuu ga benri desu|transport is convenient}. Kanji {通|tsuu|pass} later in this unit.' },
      { id: 'tochuu', kana: 'とちゅう', written: '途中', meaning: 'on the way, midway', note: 'On the way: {がっこうへ いく とちゅうで|gakkou e iku tochuu de|on the way to school}. Where all the best excuses happen.' },
    ]),
    ...words('i3-v7', 'town', [
      { id: 'chuushajou', kana: 'ちゅうしゃじょう', written: '駐車場', meaning: 'car park, parking lot', note: 'Car park: {ちゅうしゃ|chuusha|parking} + じょう, place. Park anywhere else and you get a ticket. Same first kanji as {ばしょ|basho|place}, read じょう here.' },
    ]),
    ...words('i3-v7', 'person', [
      { id: 'omawarisan', kana: 'おまわりさん', meaning: 'police officer', note: 'Police officer, the friendly everyday word. Literally "Mr. Goes-around": they patrol the neighbourhood from the {こうばん|kouban|police box}.' },
      { id: 'keisatsu', kana: 'けいさつ', written: '警察', meaning: 'the police (force)', note: 'The police, or a police station: {けいさつに でんわする|keisatsu ni denwa suru|call the police}. In Japan the number is 110.' },
    ]),
  ])

const townPeople = lesson('i3-v8', 'vocab', 'Words: people and places, more of town',
  'The rest of town: who works behind the counters, where you check in, the shrine on the corner, the fast train out of town, and what to do when things go wrong (or late).',
  [
    ...words('i3-v8', 'person', [
      { id: 'okyakusan', kana: 'おきゃくさん', written: 'お客さん', meaning: 'customer, guest', note: 'Customer or guest. Shops call you this, politely, all day. You are always おきゃくさん; you are never wrong. Mostly.' },
      { id: 'ginkouin', kana: 'ぎんこういん', written: '銀行員', meaning: 'bank clerk', note: '{ぎんこう|ginkō|bank} + いん, staff member: the person behind the bank counter. Same いん as in {えきいん|ekiin|station staff}.' },
      { id: 'kangoshi', kana: 'かんごし', written: '看護師', meaning: 'nurse', note: 'Nurse, for any gender. At the {びょういん|byōin|hospital} the かんごし usually knows more than you think.' },
    ]),
    ...words('i3-v8', 'town', [
      { id: 'uketsuke', kana: 'うけつけ', written: '受付', meaning: 'reception (desk)', note: 'Reception, the front desk: hospitals, offices, schools. "Excuse me, where is the うけつけ?" is how every visit starts.' },
      { id: 'jinja', kana: 'じんじゃ', written: '神社', meaning: 'shrine (Shinto)', note: 'A Shinto shrine, with the red gate. Temples are {おてら|otera|temple}: Buddhist, no red gate. Japan has more than eighty thousand じんじゃ.' },
    ]),
    ...words('i3-v8', 'position', [
      { id: 'mukou', kana: 'むこう', written: '向こう', meaning: 'over there; the other side', note: 'Over there, across: {みちの むこう|michi no mukō|across the road}. Point vaguely while saying it, like a local.' },
    ]),
    ...words('i3-v8', 'transport', [
      { id: 'shinkansen', kana: 'しんかんせん', written: '新幹線', meaning: 'bullet train', note: 'The bullet train: {とうきょう|Tōkyō|Tokyo} to {きょうと|Kyōto|Kyoto} in about two hours, and late by seconds, if at all.' },
    ]),
    ...words('i3-v8', 'dictform', [
      { id: 'annaisuru', kana: 'あんないする', written: '案内する', meaning: 'show around, guide', note: 'Show someone the way, or around a place: {まちを あんないする|machi o annai suru|show someone around town}. A する-verb.' },
      { id: 'okureru', kana: 'おくれる', written: '遅れる', meaning: 'be late; be delayed', note: 'Be late or delayed, with に: {でんしゃに おくれる|densha ni okureru|miss the train (by being late)}. A る-verb. Trains in Japan rarely do it; learners often do.' },
    ]),
    ...words('i3-v8', 'adjective', [
      { id: 'anzen', kana: 'あんぜん', written: '安全', meaning: 'safe', note: 'Safe, a な-adjective: {あんぜんな まち|anzen na machi|a safe town}. The opposite of {あぶない|abunai|dangerous}.' },
    ]),
    ...words('i3-v8', 'noun', [
      { id: 'jiko', kana: 'じこ', written: '事故', meaning: 'accident', note: 'An accident, usually traffic: {こうつうじこ|kōtsū jiko|traffic accident}. Something happens: {じこが ある|jiko ga aru|there is an accident}.' },
    ]),
  ])

// ---------- N4 kanji ----------

const kanji2 = kanjiFor('i3-kj2')
const kanjiTown = lesson('i3-kj2', 'kanji', 'Kanji: town and shops',
  'Seven kanji you will see on every street: town, road, station, shop, and the big buildings. Two of them, {駅|eki|station} and {店|mise|shop}, you have been reading in kana since Basic.',
  [
    kanji2('町', 'town', [{ kana: 'まち', where: 'in {町|machi|town}' }],
      [{ written: '町', kana: 'まち', meaning: 'town' }],
      'On the left, a rice field ({田|ta|rice field}). On the right, a street running down like a nail. Fields plus a street: that is how every town starts.'),
    kanji2('道', 'road, way', [{ kana: 'みち', where: 'in {道|michi|road}' }],
      [{ written: '道', kana: 'みち', meaning: 'road, way' }],
      'A head ({首|kubi|neck}) riding along the walking stroke that slides across the bottom. Head up, keep walking: that is a road.'),
    kanji2('駅', 'station', [{ kana: 'えき', where: 'in {駅|eki|station}' }],
      [{ written: '駅', kana: 'えき', meaning: 'station' }, { written: '駅前', kana: 'えきまえ', meaning: 'in front of the station' }, { written: '駅員', kana: 'えきいん', meaning: 'station staff' }],
      'On the left, a horse ({馬|uma|horse}). Before trains, the station was where you changed horses. The horses retired. The kanji did not.'),
    kanji2('店', 'shop', [{ kana: 'みせ', where: 'in {店|mise|shop}' }, { kana: 'てん', where: 'in {喫茶店|kissaten|café}' }],
      [{ written: '店', kana: 'みせ', meaning: 'shop; store' }, { written: '喫茶店', kana: 'きっさてん', meaning: 'café, coffee shop' }],
      'A roof with one wall, a shed, and under it a fortune-teller\'s stall ({占|uranai|fortune-telling}). A shed and someone selling you something: the first shop.'),
    kanji2('屋', 'shop; roof', [{ kana: 'や', where: 'in {本屋|honya|bookshop}' }],
      [{ written: '本屋', kana: 'ほんや', meaning: 'bookshop' }, { written: '花屋', kana: 'はなや', meaning: 'flower shop, florist' }, { written: '部屋', kana: 'へや', meaning: 'room' }],
      'A flat roof on top, and under it a room where people arrive and stay. In {部屋|heya|room} it is a room; after a product it is the shop that sells it.'),
    kanji2('館', 'large building, hall', [{ kana: 'かん', where: 'in {映画館|eigakan|cinema}' }],
      [{ written: '映画館', kana: 'えいがかん', meaning: 'cinema, movie theater' }, { written: '図書館', kana: 'としょかん', meaning: 'library' }, { written: '大使館', kana: 'たいしかん', meaning: 'embassy' }],
      'On the left, eat ({食|ta|eat}); on the right, an official\'s building. A grand public hall where officials eat well. Cinemas, libraries, embassies: all big halls.'),
    kanji2('図', 'drawing, map', [{ kana: 'ず', where: 'in {地図|chizu|map}' }, { kana: 'と', where: 'in {図書館|toshokan|library}' }],
      [{ written: '地図', kana: 'ちず', meaning: 'map' }, { written: '図書館', kana: 'としょかん', meaning: 'library' }],
      'A frame, and inside it some scribbles: a drawing, a plan, a map. A library is the building of drawings and books.'),
  ])

const kanji3 = kanjiFor('i3-kj3')
const kanjiInside = lesson('i3-kj3', 'kanji', 'Kanji: school, hospital, bank',
  'Seven kanji for the buildings you go into and the people waiting inside: classrooms, cafeterias, hospitals, doctors and banks.',
  [
    kanji3('校', 'school', [{ kana: 'こう', where: 'in {学校|gakkou|school}' }],
      [{ written: '学校', kana: 'がっこう', meaning: 'school' }],
      'On the left, a tree ({木|ki|tree}); on the right, {交|kou|mix}, people mixing. Children mixing under the trees: the first schools were outdoors.'),
    kanji3('室', 'room', [{ kana: 'しつ', where: 'in {教室|kyoushitsu|classroom}' }],
      [{ written: '教室', kana: 'きょうしつ', meaning: 'classroom' }],
      'A roof on top, and under it a place where you arrive and stop. A room. In {教室|kyoushitsu|classroom}, the room where you get taught.'),
    kanji3('堂', 'hall', [{ kana: 'どう', where: 'in {食堂|shokudou|cafeteria}' }],
      [{ written: '食堂', kana: 'しょくどう', meaning: 'cafeteria, dining hall' }],
      'A building with a little chimney on top, standing on earth ({土|tsuchi|earth}). A big hall where people gather. In {食堂|shokudou|cafeteria}, they gather to eat.'),
    kanji3('院', 'institution', [{ kana: 'いん', where: 'in {病院|byouin|hospital}' }],
      [{ written: '病院', kana: 'びょういん', meaning: 'hospital' }],
      'On the left, a hill (the shape like a big ear); on the right, a roof over a complete, walled compound. A big institution on the hill. The hospital, for instance.'),
    kanji3('病', 'illness, sick', [{ kana: 'びょう', where: 'in {病院|byouin|hospital}' }],
      [{ written: '病院', kana: 'びょういん', meaning: 'hospital' }],
      'The sickbed radical: a roof with drops beside it, like someone sweating out a fever in bed. Anything under it is unwell. {病院|byouin|hospital} is "the sick building".'),
    kanji3('医', 'medicine, doctor', [{ kana: 'い', where: 'in {医者|isha|doctor}' }],
      [{ written: '医者', kana: 'いしゃ', meaning: 'doctor' }, { written: '歯医者', kana: 'はいしゃ', meaning: 'dentist' }],
      'An arrow ({矢|ya|arrow}) inside a box. The doctor pulls the arrow out and locks it away. That is medicine, at its simplest.'),
    kanji3('銀', 'silver', [{ kana: 'ぎん', where: 'in {銀行|ginkou|bank}' }],
      [{ written: '銀行', kana: 'ぎんこう', meaning: 'bank' }],
      'On the left, gold ({金|kin|gold}). On the right, an eye staring back. A metal that shines like gold but is not: silver. A {銀行|ginkou|bank} is a "silver shop".'),
  ])

const kanji4 = kanjiFor('i3-kj4')
const kanjiMove = lesson('i3-kj4', 'kanji', 'Kanji: getting around',
  'Six kanji for moving through town: the places, the ways in and out, the trains, and the warning to be careful. You will read most of them on signs before you ever write them.',
  [
    kanji4('場', 'place', [{ kana: 'ば', where: 'in {場所|basho|place}' }, { kana: 'じょう', where: 'in {駐車場|chuushajou|car park}' }],
      [{ written: '場所', kana: 'ばしょ', meaning: 'place, location' }, { written: '駐車場', kana: 'ちゅうしゃじょう', meaning: 'car park, parking lot' }],
      'Earth ({土|tsuchi|earth}) on the left, the sun ({日|hi|sun}) rising on the right. A patch of ground in the sunshine: a place. Park a car on it and it is a car park.'),
    kanji4('口', 'mouth, opening', [{ kana: 'ぐち', where: 'in {入口|iriguchi|entrance} (くち softens to ぐち)' }],
      [{ written: '入口', kana: 'いりぐち', meaning: 'entrance' }, { written: '出口', kana: 'でぐち', meaning: 'exit' }, { written: '窓口', kana: 'まどぐち', meaning: 'counter, service window' }],
      'A square mouth, wide open. Buildings have mouths too: in through the {入口|iriguchi|entrance}, out through the {出口|deguchi|exit}, and a little one at the {窓口|madoguchi|counter} that asks for your form.'),
    kanji4('通', 'pass through, commute', [{ kana: 'とお', where: 'in {通る|tooru|pass through}' }, { kana: 'かよ', where: 'in {通う|kayou|commute}' }, { kana: 'つう', where: 'in {交通|koutsuu|traffic}' }],
      [{ written: '通る', kana: 'とおる', meaning: 'pass through, go along' }, { written: '通う', kana: 'かよう', meaning: 'commute, go regularly' }, { written: '交通', kana: 'こうつう', meaning: 'traffic, transport' }],
      'On the walking stroke along the bottom, a shape like a tube. A road that runs all the way through. Pass along it every day and you are commuting.'),
    kanji4('地', 'ground, earth', [{ kana: 'ち', where: 'in {地図|chizu|map}' }],
      [{ written: '地図', kana: 'ちず', meaning: 'map' }, { written: '地下鉄', kana: 'ちかてつ', meaning: 'subway, underground' }],
      'Earth ({土|tsuchi|earth}) on the left, a snake slithering along on the right. The ground. The {地下鉄|chikatetsu|subway} runs underneath it.'),
    kanji4('電', 'electricity', [{ kana: 'でん', where: 'in {電車|densha|train}' }],
      [{ written: '電車', kana: 'でんしゃ', meaning: 'train' }],
      'Rain ({雨|ame|rain}) on top, and below it a bolt of lightning with a tail. Storm plus lightning: electricity. A {電車|densha|train} is an electric car.'),
    kanji4('注', 'pour; attention', [{ kana: 'ちゅう', where: 'in {注意する|chuui suru|be careful}' }],
      [{ written: '注意する', kana: 'ちゅういする', meaning: 'be careful; warn' }, { written: '注文する', kana: 'ちゅうもんする', meaning: 'order (food, goods)' }],
      'Water drops on the left, and on the right a master ({主|nushi|master}) holding a lamp. Pour your attention out like water. When Sensei says {注意|chuui|caution}, pour faster.'),
  ])

const temple = lesson('i3-temple', 'grammar', 'Put it together: a temple visit',
  'Maria\'s class visits a temple ({おてら|otera|temple}). The teacher has rules. Maria asks politely. Tanaka asks the wrong question.',
  sentences('i3-temple', [
    { parts: [['みなさん、', 'everyone,', '皆さん、', 'minasan'], KUTSU, WO, ['ぬがなければ', 'if (you) don\'t take off', '脱がなければ'], NARIMASEN], en: 'Everyone, you have to take off your shoes.' },
    { parts: [SENSEI, NAKA, DE, SHASHIN, WO, ['とっても', 'even if (I) take', '撮っても'], II, KA], en: 'Sensei, may I take photos inside?', orders: [swap(8, [1, 2], [3, 4])] },
    { parts: [['いいえ、', 'no,'], NAKA, DE, WA, DAME, DESU], en: 'No, not inside.', note: 'なかでは: "inside, at least". The は sets inside apart from outside.' },
    { parts: [SHASHIN, or(WA, 'を'), SOTO, DE, ['とって', 'take', '撮って'], KUDASAI], en: 'Please take your photos outside.' },
    { parts: [SENSEI, NAKA, DE, ['たべても', 'even if (I) eat', '食べても'], II, KA], en: 'Sensei, may I eat inside?' },
    { parts: [['たなかさん、', 'Tanaka-san,', '田中さん、', 'Tanaka-san'], KOKO, WA, ['レストラン', 'restaurant'], ['じゃありません', 'is not', undefined, 'ja arimasen']], en: 'Tanaka-san, this is not a restaurant.', note: 'ここは: "this place". Tanaka knew. Tanaka asked anyway.' },
  ]),
  {
    pattern: [{ jp: '〜ても いいですか', gloss: 'may I?' }, { jp: '〜なければ なりません', gloss: 'must' }, { jp: 'だめです', gloss: 'not allowed' }],
    points: [
      'At a temple, shoes come off, photos inside are often {だめ|dame|not allowed}, and outside is usually fine. When in doubt, ask: {とっても いいですか|tottemo ii desu ka|may I take (photos)?}.',
      'The teacher gives the rule with {〜なければ なりません|…nakereba narimasen|must}, the refusal with {だめです|dame desu|not allowed}, and the alternative with {〜てください|…te kudasai|please do}.',
      'Tanaka proves that {〜ても いいですか|…temo ii desu ka|may I …?} is not a magic spell. Sometimes the answer is just no.',
    ],
    dialogue: [['Teacher', 's:i3-temple-1'], ['Maria', 's:i3-temple-2'], ['Teacher', 's:i3-temple-3'], ['Teacher', 's:i3-temple-4'], ['Tanaka', 's:i3-temple-5'], ['Teacher', 's:i3-temple-6']],
  })

export const INTER3: Unit = {
  id: 'i3',
  level: 'intermediate',
  n: 3,
  title: 'Rules & permission',
  canDo: 'ask for permission, say what is allowed, forbidden, required or optional, and get through a temple visit without a scolding',
  jp: '規則',
  romaji: 'kisoku',
  meaning: 'rules',
  blurb: 'What you may, must and must not do: 〜てもいいです (may), 〜てはいけません (must not), だめ, 〜なければなりません (must), 〜なくてもいいです (don\'t have to), building なければ / なくても from the ない-form. Plus the town where the rules apply: places around town, shops, inside a building (doctors included), trains and buses, getting on and off, finding the way, and rules of the road. Kanji: 使 写 真 外 名 止 町 道 駅 店 屋 館 図 校 室 堂 院 病 医 銀 場 口 通 地 電 注.',
  lessons: [vocab, temo, tewa, nai, must, nakutemo, visit, kanjiLesson, townWords, shopWords, buildingWords, transportWords, moveWords, directionWords, roadWords, townPeople, kanjiTown, kanjiInside, kanjiMove, temple],
  test: { size: 20, pass: 0.8 },
}
