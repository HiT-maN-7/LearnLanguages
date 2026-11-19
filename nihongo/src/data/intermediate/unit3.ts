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
  blurb: 'What you may, must and must not do: 〜てもいいです (may), 〜てはいけません (must not), だめ, 〜なければなりません (must), 〜なくてもいいです (don\'t have to), building なければ / なくても from the ない-form, and six kanji: 使 写 真 外 名 止.',
  lessons: [vocab, temo, tewa, nai, must, nakutemo, visit, kanjiLesson, temple],
  test: { size: 20, pass: 0.8 },
}
