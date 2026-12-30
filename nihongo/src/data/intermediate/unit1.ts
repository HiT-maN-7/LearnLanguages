import { kanjiFor, lessonsFor, MARIA, NI, or, sentences, swap, WA, WATASHI, WO, words, type P } from '../basic/build'
import type { Unit } from '../basic/types'

const lesson = lessonsFor('i1')

// Unit 1 parts.
const DA: P = ['だ', 'is (plain)']
const GA: P = ['が', 'subject']

// ---------- Intermediate Unit 1: plain forms ----------

const ru = lesson('i1-ru', 'grammar', 'Dictionary form: る-verbs and the irregulars',
  'Every verb has a plain form: the one in the dictionary, the one friends use, the one grammar is built on. You have been speaking in ます all along. Time to meet the verbs without their suit and tie.',
  words('i1-ru', 'dictform', [
    { id: 'taberu', kana: 'たべる', written: '食べる', meaning: 'eat (dictionary form)', note: 'たべ*ます* → たべ*る*. Same meaning as たべます, minus the politeness. This is the form you look up in a dictionary.' },
    { id: 'miru', kana: 'みる', written: '見る', meaning: 'see, watch (dictionary form)', note: 'み*ます* → み*る*. Swap ます for る. That is the whole rule for this group.' },
    { id: 'neru', kana: 'ねる', written: '寝る', meaning: 'sleep (dictionary form)', note: 'ね*ます* → ね*る*. Also "go to bed". Sensei recommends it.' },
    { id: 'okiru', kana: 'おきる', written: '起きる', meaning: 'get up (dictionary form)', note: 'おき*ます* → おき*る*. Its kanji {起|o|get up} is in this unit.' },
    { id: 'deru', kana: 'でる', written: '出る', meaning: 'leave, go out (dictionary form)', note: 'New verb: {でます|demasu|leave} → でる. {うちを でる|uchi o deru|leave home}: the place you leave takes を. Kanji {出|de|exit} later in this unit.' },
    { id: 'oshieru', kana: 'おしえる', written: '教える', meaning: 'teach, tell (dictionary form)', note: 'おしえ*ます* → おしえ*る*. Verbs whose ます-stem ends in an e-sound (たべ, ね, で, おしえ) are almost always this easy group.' },
    { id: 'suru', kana: 'する', meaning: 'do (dictionary form)', note: 'Irregular: {します|shimasu|do} → *する*. It also powers every {べんきょうする|benkyou suru|study}-type verb.' },
    { id: 'kuru', kana: 'くる', written: '来る', meaning: 'come (dictionary form)', note: 'Irregular: {きます|kimasu|come} → *くる*. Not きる. The vowel changes. It is irregular; that is the whole point.' },
  ]),
  {
    pattern: [{ jp: 'たべます', gloss: 'eat (polite)' }, { jp: '→ たべる', gloss: 'eat (plain)' }],
    points: [
      'The *dictionary form* means exactly what the ます form means. It is just plain instead of polite: {たべます|tabemasu|eat (polite)} = {たべる|taberu|eat (plain)}.',
      'Verbs come in three groups. The *る-verbs* are the easy ones: ます → る. {みます|mimasu|see} → みる, {ねます|nemasu|sleep} → ねる.',
      'The two *irregulars*: {します|shimasu|do} → する, {きます|kimasu|come} → くる. Only two. Japan is generous like that.',
      'Use plain forms with friends and family, in diaries, and inside longer sentences (coming soon). With teachers, strangers and shops, keep ます.',
    ],
  })

const u = lesson('i1-u', 'grammar', 'Dictionary form: う-verbs',
  'The biggest group. Their dictionary form ends in an う-sound: う, く, す, つ, む, る and friends. The trick: the sound before ます slides from the い-row to the う-row.',
  words('i1-u', 'dictform', [
    { id: 'nomu', kana: 'のむ', written: '飲む', meaning: 'drink (dictionary form)', note: 'の*み*ます → の*む*. み slides down to む: same row of the kana chart, い-sound to う-sound.' },
    { id: 'yomu', kana: 'よむ', written: '読む', meaning: 'read (dictionary form)', note: 'よ*み*ます → よ*む*. Same slide as のむ.' },
    { id: 'kau', kana: 'かう', written: '買う', meaning: 'buy (dictionary form)', note: 'か*い*ます → か*う*. い → う. Kanji {買|ka|buy} later in this unit.' },
    { id: 'au', kana: 'あう', written: '会う', meaning: 'meet (dictionary form)', note: 'New verb: {あいます|aimasu|meet} → あう. You meet *with* someone: {ともだちに あう|tomodachi ni au|meet a friend}, with に.' },
    { id: 'matsu', kana: 'まつ', written: '待つ', meaning: 'wait (dictionary form)', note: 'ま*ち*ます → ま*つ*. ち → つ. Same row (た-row), different vowel.' },
    { id: 'kaku', kana: 'かく', written: '書く', meaning: 'write (dictionary form)', note: 'か*き*ます → か*く*. き → く.' },
    { id: 'hanasu', kana: 'はなす', written: '話す', meaning: 'speak (dictionary form)', note: 'はな*し*ます → はな*す*. し → す.' },
    { id: 'iku', kana: 'いく', written: '行く', meaning: 'go (dictionary form)', note: 'い*き*ます → い*く*. Perfectly regular here. It only rebels in the て-form (いって).' },
  ]),
  {
    pattern: [{ jp: 'のみます', gloss: 'drink (polite)' }, { jp: '→ のむ', gloss: 'み → む' }],
    points: [
      'For *う-verbs*, look at the sound before ます and move it from the い-row to the う-row: {のみます|nomimasu|drink} → のむ, {かきます|kakimasu|write} → かく, {まちます|machimasu|wait} → まつ.',
      'い → う: {かいます|kaimasu|buy} → かう. し → す: {はなします|hanashimasu|speak} → はなす.',
      'Why it matters: the ない and た forms coming up are built from the dictionary form, and they treat the two groups differently. Know the group, know every form.',
    ],
  })

const traps = lesson('i1-trap', 'grammar', 'Traps: verbs in disguise',
  'Some う-verbs end in る and look exactly like る-verbs. You cannot tell from the dictionary form alone, but the ます form gives them away.',
  words('i1-trap', 'dictform', [
    { id: 'kaeru', kana: 'かえる', written: '帰る', meaning: 'go home (dictionary form)', note: '{かえります|kaerimasu|go home} → かえる. It ends in える like たべる, but it is an *う-verb*: the り in かえ*り*ます is the giveaway. That is why its て-form is かえって, not かえて.' },
    { id: 'hairu', kana: 'はいる', written: '入る', meaning: 'enter, go in (dictionary form)', note: 'New verb: {はいります|hairimasu|enter} → はいる. Another う-verb in disguise. You enter *into* a place: {へやに はいる|heya ni hairu|go into the room}.' },
    { id: 'hashiru', kana: 'はしる', written: '走る', meaning: 'run (dictionary form)', note: 'New verb: {はしります|hashirimasu|run} → はしる. う-verb. Sensei does not run. Sensei walks, disappointed.' },
    { id: 'aru', kana: 'ある', meaning: 'there is, exists (things) (dictionary form)', note: '{あります|arimasu|there is (things)} → ある. う-verb, with a weird ない-form you will meet next lesson.' },
    { id: 'iru', kana: 'いる', meaning: 'there is, exists (people, animals) (dictionary form)', note: '{います|imasu|there is (people, animals)} → いる. This one *is* a regular る-verb. Yes, ある and いる are in different groups. Japanese did this on purpose.' },
  ]),
  {
    pattern: [{ jp: 'かえります', gloss: 'り before ます' }, { jp: '→ かえる', gloss: 'う-verb!' }],
    points: [
      'The ます form tells you the group. *り* before ます (かえ*り*ます, はい*り*ます, はし*り*ます) means an う-verb whose dictionary form ends in る.',
      'A plain る-verb has nothing before ます but its stem: {たべます|tabemasu|eat} → たべる, {みます|mimasu|see} → みる.',
      'Pairs to remember: {いる|iru|exists (people)} is a る-verb, {ある|aru|exists (things)} is an う-verb. {かえる|kaeru|go home} and {はいる|hairu|enter} are う-verbs.',
    ],
  })

const nai = lesson('i1-nai', 'grammar', 'The ない-form: plain "not"',
  'The plain way to say you don\'t do something. It replaces ません. Every group makes it differently, which is exactly why you just learned the groups.',
  words('i1-nai', 'naiform', [
    { id: 'tabenai', kana: 'たべない', written: '食べない', meaning: 'not eat (ない-form)', note: 'る-verb: たべ*る* → たべ*ない*. Swap る for ない. Plain version of たべません.' },
    { id: 'minai', kana: 'みない', written: '見ない', meaning: 'not see, not watch (ない-form)', note: 'る-verb: み*る* → み*ない*.' },
    { id: 'shinai', kana: 'しない', meaning: 'not do (ない-form)', note: 'Irregular: する → *しない*. Plain version of しません.' },
    { id: 'konai', kana: 'こない', written: '来ない', meaning: 'not come (ない-form)', note: 'Irregular: くる → *こない*. The vowel changes yet again: き, く, こ. It keeps you humble.' },
    { id: 'nomanai', kana: 'のまない', written: '飲まない', meaning: 'not drink (ない-form)', note: 'う-verb: の*む* → の*ま*ない. The last sound moves to the あ-row, then add ない.' },
    { id: 'ikanai', kana: 'いかない', written: '行かない', meaning: 'not go (ない-form)', note: 'う-verb: い*く* → い*か*ない. く → か, then ない.' },
    { id: 'kawanai', kana: 'かわない', written: '買わない', meaning: 'not buy (ない-form)', note: 'う-verb ending in う: か*う* → か*わ*ない, not かあない. う becomes *わ*. Same for {あう|au|meet} → あわない.' },
    { id: 'nai', kana: 'ない', meaning: 'there isn\'t (ない-form of ある)', note: 'The weird one: ある → just *ない*, not あらない. {じかんが ない|jikan ga nai|there\'s no time}. You will say this a lot.' },
  ]),
  {
    pattern: [{ jp: 'たべる → たべない', gloss: 'る → ない' }, { jp: 'のむ → のまない', gloss: 'う-row → あ-row + ない' }],
    points: [
      '*る-verbs*: drop る, add ない. {たべる|taberu|eat} → たべない, {みる|miru|see} → みない.',
      '*う-verbs*: move the last sound to the あ-row, add ない. {のむ|nomu|drink} → のまない, {かく|kaku|write} → かかない, {かえる|kaeru|go home} → かえらない. A final *う becomes わ*: {かう|kau|buy} → かわない.',
      '*Irregulars*: する → しない, くる → こない. And ある → plain *ない*.',
      'Past negative: change ない to *なかった*: たべなかった (didn\'t eat), いかなかった (didn\'t go). ない behaves like an い-adjective.',
    ],
  })

const ta = lesson('i1-ta', 'grammar', 'The た-form: plain past',
  'Good news: you already know this form. Take the て-form from Basic Unit 8 and change て to た (and で to だ). Done. That is the plain past.',
  words('i1-ta', 'taform', [
    { id: 'tabeta', kana: 'たべた', written: '食べた', meaning: 'ate (た-form)', note: 'たべ*て* → たべ*た*. Plain version of たべました.' },
    { id: 'mita', kana: 'みた', written: '見た', meaning: 'saw, watched (た-form)', note: 'み*て* → み*た*.' },
    { id: 'shita-past', kana: 'した', meaning: 'did (た-form)', note: 'し*て* → し*た*. Sounds exactly like した "under". Context saves you, as always.' },
    { id: 'kita', kana: 'きた', written: '来た', meaning: 'came (た-form)', note: 'き*て* → き*た*. Note: き here, not く or こ. くる collects vowels.' },
    { id: 'nonda', kana: 'のんだ', written: '飲んだ', meaning: 'drank (た-form)', note: 'のん*で* → のん*だ*. When the て-form has で, the past has *だ*.' },
    { id: 'katta', kana: 'かった', written: '買った', meaning: 'bought (た-form)', note: 'かっ*て* → かっ*た*.' },
    { id: 'kaita', kana: 'かいた', written: '書いた', meaning: 'wrote (た-form)', note: 'かい*て* → かい*た*.' },
    { id: 'hanashita', kana: 'はなした', written: '話した', meaning: 'spoke, talked (た-form)', note: 'はなし*て* → はなし*た*.' },
    { id: 'itta', kana: 'いった', written: '行った', meaning: 'went (た-form)', note: 'いっ*て* → いっ*た*. The rebel stays a rebel: not いいた.' },
  ]),
  {
    pattern: [{ jp: 'たべて → たべた', gloss: 'て → た' }, { jp: 'のんで → のんだ', gloss: 'で → だ' }],
    points: [
      'Make the *て-form*, then swap *て → た* and *で → だ*: {まって|matte|wait (て-form)} → まった, {よんで|yonde|read (て-form)} → よんだ.',
      'All the て-form sound rules carry over, including the いく rebel: {いって|itte|go (て-form)} → いった.',
      'The た-form is the plain version of ました: {みました|mimashita|saw} = {みた|mita|saw}. Just less polite.',
    ],
  })

const plain = lesson('i1-plain', 'grammar', 'Plain sentences: four forms',
  'Four plain forms, four meanings: do, don\'t, did, didn\'t. Same sentences you have been making all along, minus ます.',
  sentences('i1-plain', [
    { parts: [['まいにち', 'every day', '毎日'], ['コーヒー', 'coffee'], WO, ['のむ', 'drink', '飲む']], en: 'I drink coffee every day.', note: 'Plain present: のむ = のみます.' },
    { parts: [['あした', 'tomorrow', '明日'], ['がっこう', 'school', '学校'], or(NI, 'へ'), ['いかない', 'not go', '行かない']], en: 'I\'m not going to school tomorrow.', note: 'Plain negative: いかない = いきません. Like ます verbs, the present also covers the future.' },
    { parts: [['きのう', 'yesterday', '昨日'], ['えいが', 'movie', '映画'], WO, ['みた', 'watched', '見た']], en: 'I watched a movie yesterday.', note: 'Plain past: みた = みました.' },
    { parts: [['きのう', 'yesterday', '昨日'], ['にく', 'meat', '肉'], or(WO, 'は'), ['たべなかった', 'didn\'t eat', '食べなかった']], en: 'I didn\'t eat meat yesterday.', note: 'Plain past negative: たべなかった = たべませんでした. は instead of を is fine too: "meat, I didn\'t eat".' },
    { parts: [['しゅうまつ', 'weekend', '週末'], ['ともだち', 'friend', '友達'], or(['に', 'with'], 'と'), ['あった', 'met', '会った']], en: 'I met a friend at the weekend.', note: 'あう takes に for the person you meet (と works too). あった is the た-form: あって → あった.' },
    { parts: [MARIA, WA, ['テレビ', 'TV'], or(WO, 'は'), ['みなかった', 'didn\'t watch', '見なかった']], en: 'Maria didn\'t watch TV.' },
  ]),
  {
    pattern: [{ jp: 'のむ', gloss: 'drink' }, { jp: 'のまない', gloss: "don't drink" }, { jp: 'のんだ', gloss: 'drank' }, { jp: 'のまなかった', gloss: "didn't drink" }],
    points: [
      'Four plain forms map onto the four ます forms: のむ = のみます, のまない = のみません, のんだ = のみました, のまなかった = のみませんでした.',
      'The rest of the sentence does not change at all. Particles, word order and time words stay exactly where they were.',
      'Plain is not rude, it is *casual*. You would use these with friends and in a diary, not with your boss.',
    ],
  })

const da = lesson('i1-da', 'grammar', 'Plain だ: nouns and adjectives',
  'Nouns and adjectives have plain forms too. です becomes だ, and the rest follows a pattern you half-know already.',
  sentences('i1-da', [
    { parts: [['きょう', 'today', '今日'], WA, ['にちようび', 'Sunday', '日曜日'], DA], en: 'Today is Sunday.', note: 'です → だ. Same meaning, plain.' },
    { parts: [WATASHI, WA, ['がくせい', 'student', '学生'], ['じゃない', "isn't (plain)"]], en: 'I\'m not a student.', note: 'じゃありません → じゃない. It is the ない you just learned.' },
    { parts: [['きのう', 'yesterday', '昨日'], WA, ['ひま', 'free (not busy)', '暇'], ['だった', 'was (plain)']], en: 'I was free yesterday.', note: 'でした → だった. Works the same for nouns and な-adjectives.' },
    { parts: [['へや', 'room', '部屋'], WA, ['しずか', 'quiet', '静か'], ['じゃなかった', "wasn't (plain)"]], en: 'The room wasn\'t quiet.', note: 'じゃありませんでした → じゃなかった.' },
    { parts: [['にほんご', 'Japanese', '日本語'], WA, ['むずかしい', 'difficult', '難しい']], en: 'Japanese is difficult.', note: 'い-adjectives just drop です: むずかしいです → むずかしい. *Never* むずかしいだ.' },
    { parts: [['えいが', 'movie', '映画'], WA, ['おもしろくなかった', "wasn't interesting", '面白くなかった']], en: 'The movie wasn\'t interesting.', note: 'い-adjective, past negative: おもしろくなかったです → おもしろくなかった. Drop です, done.' },
  ]),
  {
    pattern: [{ jp: 'がくせい です', gloss: 'polite' }, { jp: '→ がくせい だ', gloss: 'plain' }],
    points: [
      '*Nouns and な-adjectives*: です → だ, じゃありません → じゃない, でした → だった, じゃありませんでした → じゃなかった.',
      '*い-adjectives* are already plain. Just drop です: {たかいです|takai desu|it\'s expensive} → たかい, たかくなかったです → たかくなかった. Never add だ to them.',
      'Plain だ at the end of a sentence sounds firm, even a bit blunt. In casual talk people often drop it (next unit).',
    ],
  })

const kanji = kanjiFor('i1-kanji')
const kanjiLesson = lesson('i1-kanji', 'kanji', 'Kanji: buy, return, get up, meet, enter, exit',
  'Six kanji for the verbs in this unit. In a dictionary form, the kanji carries the meaning and the kana after it (the okurigana) carries the grammar: {買う|kau|buy}, {買わない|kawanai|not buy}, {買った|katta|bought}.',
  [
    kanji('買', 'buy', [{ kana: 'か', where: 'in {買う|kau|buy}' }],
      [{ written: '買う', kana: 'かう', meaning: 'buy' }, { written: '買い物', kana: 'かいもの', meaning: 'shopping' }],
      'A net on top, and below it a shell ({貝|kai|shellfish}), which was money in ancient China. Catch goods in your net, pay with shells. Shopping.'),
    kanji('帰', 'return, go home', [{ kana: 'かえ', where: 'in {帰る|kaeru|go home}' }],
      [{ written: '帰る', kana: 'かえる', meaning: 'go home' }],
      'On the right, a broom. You go home, and someone hands you a broom. Welcome back.'),
    kanji('起', 'get up, wake up', [{ kana: 'お', where: 'in {起きる|okiru|get up}' }],
      [{ written: '起きる', kana: 'おきる', meaning: 'get up' }],
      'On the left, {走|hashiru|run}: you jump out of bed running, because you are late. Every morning.'),
    kanji('会', 'meet', [{ kana: 'あ', where: 'in {会う|au|meet}' }, { kana: 'かい', where: 'in {会社|kaisha|company}' }],
      [{ written: '会う', kana: 'あう', meaning: 'meet' }, { written: '会社', kana: 'かいしゃ', meaning: 'company; office' }],
      'A roof, with people gathered underneath it. Meeting under one roof. A company is people meeting all day, mostly in meetings.'),
    kanji('入', 'enter', [{ kana: 'はい', where: 'in {入る|hairu|enter}' }],
      [{ written: '入る', kana: 'はいる', meaning: 'enter' }],
      'Two legs, walking in. Do not mix it up with {人|hito|person}: in {入|hairu|enter}, the right leg is the long one, stepping inside.'),
    kanji('出', 'exit, go out', [{ kana: 'で', where: 'in {出る|deru|leave}' }],
      [{ written: '出る', kana: 'でる', meaning: 'leave, go out' }],
      'Two mountains ({山|yama|mountain}) stacked up: climbing out, over and over. Look for it on every exit sign in Japan.'),
  ])

// ---------- N4 vocabulary: everyday verbs, in dictionary form ----------

const v1 = lesson('i1-v1', 'vocab', 'Words: moving around',
  'Verbs for getting your body from A to B. All in dictionary form, because that is how you will meet them from now on: in dictionaries, in plain speech, and inside longer sentences.',
  words('i1-v1', 'dictform', [
    { id: 'aruku', kana: 'あるく', written: '歩く', meaning: 'walk', note: 'う-verb: あるきます → あるく. {えきまで あるく|eki made aruku|walk to the station}. Sensei\'s preferred speed.' },
    { id: 'tatsu', kana: 'たつ', written: '立つ', meaning: 'stand, stand up', note: 'う-verb: たちます → たつ, the same ち → つ slide as {まつ|matsu|wait}. Its opposite is right below.' },
    { id: 'suwaru', kana: 'すわる', written: '座る', meaning: 'sit, sit down', note: 'You know {すわります|suwarimasu|sit down}. The り gives it away: う-verb, すわる. You sit *on* something with に: {いすに すわる|isu ni suwaru|sit on a chair}.' },
    { id: 'ugoku', kana: 'うごく', written: '動く', meaning: 'move', note: 'う-verb: うごきます → うごく. Things move by themselves, so it takes が: {くるまが うごかない|kuruma ga ugokanai|the car won\'t move}. Moving house is a different verb, coming later.' },
    { id: 'tobu', kana: 'とぶ', written: '飛ぶ', meaning: 'fly, jump', note: 'う-verb: とびます → とぶ. Birds, planes and very excited children all とぶ.' },
    { id: 'modoru', kana: 'もどる', written: '戻る', meaning: 'go back, come back', note: 'う-verb (り in もどります). Back to where you were: {せきに もどる|seki ni modoru|go back to your seat}. For going home, you still have {かえる|kaeru|go home}.' },
    { id: 'tsuku', kana: 'つく', written: '着く', meaning: 'arrive', note: 'う-verb: つきます → つく. The place you reach takes に: {えきに つく|eki ni tsuku|arrive at the station}.' },
    { id: 'sanposuru', kana: 'さんぽする', written: '散歩する', meaning: 'go for a walk', note: 'する-verb: さんぽします. Walking for fun, not to get anywhere. The route takes を: {こうえんを さんぽする|kouen o sanpo suru|take a walk in the park}.' },
    { id: 'asobu', kana: 'あそぶ', written: '遊ぶ', meaning: 'play, hang out', note: 'う-verb: あそびます → あそぶ. Children play, adults "hang out". Not for instruments: that is {ひく|hiku|play (an instrument)}.' },
  ]))

const v2 = lesson('i1-v2', 'vocab', 'Words: things in your hands',
  'Holding, carrying, putting, dropping. The verbs of a person who has too many bags, which is everyone on a Japanese train.',
  words('i1-v2', 'dictform', [
    { id: 'motsu', kana: 'もつ', written: '持つ', meaning: 'hold, have (on you)', note: 'う-verb: もちます → もつ. {もっています|motte imasu|have it on me} is how you say you have an umbrella, a pen, a ticket.' },
    { id: 'motteiku', kana: 'もっていく', written: '持って行く', meaning: 'take (something) along', note: 'Literally "hold it and go": {もつ|motsu|hold} + {いく|iku|go}. Conjugates like いく: もっていきます.' },
    { id: 'mottekuru', kana: 'もってくる', written: '持って来る', meaning: 'bring', note: '"Hold it and come": {もつ|motsu|hold} + {くる|kuru|come}. Irregular like くる: もってきます, もってこない.' },
    { id: 'hakobu', kana: 'はこぶ', written: '運ぶ', meaning: 'carry (to another place)', note: 'う-verb: はこびます → はこぶ. Moving things from here to there: boxes, luggage, a very heavy desk.' },
    { id: 'oku', kana: 'おく', written: '置く', meaning: 'put, place', note: 'う-verb: おきます → おく. Yes, おきます also means "get up". Context, as ever, is your only friend. {つくえの うえに おく|tsukue no ue ni oku|put it on the desk}.' },
    { id: 'ireru', kana: 'いれる', written: '入れる', meaning: 'put in', note: 'る-verb: いれます. The partner of {はいる|hairu|enter}: you はいる a room, you いれる something into a bag. Also "make" tea or coffee: {コーヒーを いれる|koohii o ireru|make coffee}.' },
    { id: 'dasu', kana: 'だす', written: '出す', meaning: 'take out; send (a letter)', note: 'う-verb: だします. The partner of {でる|deru|go out}: you でる, you だす something. {てがみを だす|tegami o dasu|mail a letter}.' },
    { id: 'kiru-cut', kana: 'きる', written: '切る', meaning: 'cut', note: 'Trap! う-verb: *きります* → きる. Same sound as {きる|kiru|wear}, which is a る-verb (きます). The ます form tells them apart.' },
    { id: 'watasu', kana: 'わたす', written: '渡す', meaning: 'hand over', note: 'う-verb: わたします → わたす. Give something into someone\'s hand: {しゃしんを わたす|shashin o watasu|hand over the photo}.' },
    { id: 'otosu', kana: 'おとす', written: '落とす', meaning: 'drop (something)', note: 'う-verb: おとします → おとす. {さいふを おとした|saifu o otoshita|I dropped my wallet}. Japan usually gives it back.' },
    { id: 'suteru', kana: 'すてる', written: '捨てる', meaning: 'throw away', note: 'る-verb: すてます. {ごみを すてる|gomi o suteru|throw away the rubbish}. In Japan, into the *correct* bin. There are many bins.' },
  ]))

const v3 = lesson('i1-v3', 'vocab', 'Words: open, close, start, stop',
  'Japanese loves verb pairs: one where *you* do it to something (with を), one where it happens by itself (with が). {まどを あける|mado o akeru|I open the window}, {まどが あく|mado ga aku|the window opens}.',
  words('i1-v3', 'dictform', [
    { id: 'akeru', kana: 'あける', written: '開ける', meaning: 'open (something)', note: 'You know {あけます|akemasu|open}: る-verb, あける. Someone opens it, so を: {ドアを あける|doa o akeru|open the door}.' },
    { id: 'aku', kana: 'あく', written: '開く', meaning: 'open, be open (by itself)', note: 'う-verb: あきます. The partner of あける, with が: {みせが あく|mise ga aku|the shop opens}. Nobody in the sentence is doing the opening.' },
    { id: 'shimeru', kana: 'しめる', written: '閉める', meaning: 'close, shut (something)', note: 'る-verb: しめます. {まどを しめる|mado o shimeru|close the window}. Opposite of あける.' },
    { id: 'shimaru', kana: 'しまる', written: '閉まる', meaning: 'close (by itself)', note: 'う-verb: しまります. The partner of しめる, with が: {ドアが しまります|doa ga shimarimasu|the doors are closing}. You will hear that on every train.' },
    { id: 'hajimeru', kana: 'はじめる', written: '始める', meaning: 'start, begin (something)', note: 'る-verb: はじめます. You start it, with を: {しごとを はじめる|shigoto o hajimeru|start work}.' },
    { id: 'hajimaru', kana: 'はじまる', written: '始まる', meaning: 'begin (by itself)', note: 'う-verb: はじまります. It starts, with が: {えいがが はじまる|eiga ga hajimaru|the movie starts}. Same pattern as あく / あける.' },
    { id: 'owaru', kana: 'おわる', written: '終わる', meaning: 'end, finish', note: 'う-verb: おわります. Usually with が: {じゅぎょうが おわる|jugyou ga owaru|class ends}. The happiest verb in any school.' },
    { id: 'tsukeru', kana: 'つける', meaning: 'turn on (a light, the TV)', note: 'る-verb: つけます. Usually written in kana. {でんきを つける|denki o tsukeru|turn on the light}.' },
    { id: 'kesu', kana: 'けす', written: '消す', meaning: 'turn off; erase', note: 'う-verb: けします. The opposite of つける, and also what an eraser does. {でんきを けす|denki o kesu|turn off the light}.' },
    { id: 'yameru', kana: 'やめる', meaning: 'quit, stop (doing)', note: 'る-verb: やめます. Usually kana. {たばこを やめる|tabako o yameru|quit smoking}. Also: quit a job. Sensei considers it daily.' },
    { id: 'tsuzukeru', kana: 'つづける', written: '続ける', meaning: 'continue (something)', note: 'る-verb: つづけます. {にほんごの べんきょうを つづける|nihongo no benkyou o tsuzukeru|keep studying Japanese}. Yes, that is a hint.' },
  ]))

const v4 = lesson('i1-v4', 'vocab', 'Words: thinking and knowing',
  'Verbs for what goes on inside your head: thinking, remembering, forgetting, deciding. Sensei has seen your test results and suggests learning these well.',
  words('i1-v4', 'dictform', [
    { id: 'kangaeru', kana: 'かんがえる', written: '考える', meaning: 'think about, consider', note: 'る-verb: かんがえます. Thinking something *through*: {よく かんがえる|yoku kangaeru|think it over carefully}.' },
    { id: 'omou', kana: 'おもう', written: '思う', meaning: 'think, believe', note: 'You know {おもいます|omoimasu|think}: う-verb, おもう. For opinions and feelings; かんがえる is for working something out.' },
    { id: 'wakaru', kana: 'わかる', written: '分かる', meaning: 'understand', note: 'う-verb: わかります. Takes が, not を: {にほんごが わかる|nihongo ga wakaru|understand Japanese}. Often written in kana too.' },
    { id: 'oboeru', kana: 'おぼえる', written: '覚える', meaning: 'remember, memorize', note: 'る-verb: おぼえます. {かんじを おぼえる|kanji o oboeru|memorize kanji}. {おぼえていますか|oboete imasu ka|do you remember?} is the "remember" you will use most.' },
    { id: 'wasureru', kana: 'わすれる', written: '忘れる', meaning: 'forget', note: 'る-verb: わすれます. Also "leave something behind": {かさを わすれた|kasa o wasureta|I left my umbrella}. Japan\'s lost-and-found offices are full of them.' },
    { id: 'kimeru', kana: 'きめる', written: '決める', meaning: 'decide', note: 'る-verb: きめます. {なにを たべるか きめる|nani o taberu ka kimeru|decide what to eat}. The hardest decision of every day.' },
    { id: 'shiraberu', kana: 'しらべる', written: '調べる', meaning: 'look up, check', note: 'る-verb: しらべます. {じしょで しらべる|jisho de shiraberu|look it up in a dictionary}. Or on your phone, like everyone.' },
    { id: 'narau', kana: 'ならう', written: '習う', meaning: 'learn (from someone)', note: 'う-verb: ならいます, ない-form ならわない. Learning *from a teacher*: {ピアノを ならう|piano o narau|take piano lessons}. Studying alone is べんきょうする.' },
    { id: 'machigaeru', kana: 'まちがえる', written: '間違える', meaning: 'make a mistake', note: 'る-verb: まちがえます. {こたえを まちがえた|kotae o machigaeta|I got the answer wrong}. Happens to the best of us. Rarely to Sensei.' },
    { id: 'komaru', kana: 'こまる', written: '困る', meaning: 'be in trouble, be stuck', note: 'う-verb: こまります. Mostly as {こまっています|komatte imasu|I\'m in trouble}. Say it at a station and someone will help.' },
  ]))

const v5 = lesson('i1-v5', 'vocab', 'Words: talking to people',
  'Asking, answering, calling, sending. Plus the emotional ones: laughing, crying, getting angry, apologizing. In roughly that order, at most parties.',
  [
    ...words('i1-v5', 'dictform', [
      { id: 'kiku', kana: 'きく', written: '聞く', meaning: 'listen, hear; ask', note: 'You know {ききます|kikimasu|listen}: う-verb, きく. It also means "ask": {みちを きく|michi o kiku|ask the way}.' },
      { id: 'kotaeru', kana: 'こたえる', written: '答える', meaning: 'answer', note: 'る-verb: こたえます. The question takes に: {しつもんに こたえる|shitsumon ni kotaeru|answer a question}.' },
      { id: 'yobu', kana: 'よぶ', written: '呼ぶ', meaning: 'call (out to); invite', note: 'う-verb: よびます. {タクシーを よぶ|takushii o yobu|call a taxi}, {パーティーに よぶ|paatii ni yobu|invite to a party}. Phoning someone is a different verb.' },
      { id: 'okuru', kana: 'おくる', written: '送る', meaning: 'send', note: 'う-verb: おくります. {メールを おくる|meeru o okuru|send an email}. Also "see someone off" or "give someone a ride".' },
      { id: 'tsutaeru', kana: 'つたえる', written: '伝える', meaning: 'pass on (a message)', note: 'る-verb: つたえます. {せんせいに つたえて ください|sensei ni tsutaete kudasai|please tell the teacher}. Sensei gets a lot of those.' },
      { id: 'renrakusuru', kana: 'れんらくする', written: '連絡する', meaning: 'contact, get in touch', note: 'する-verb: れんらくします. By phone, email, anything. The person takes に: {ともだちに れんらくする|tomodachi ni renraku suru|contact a friend}.' },
      { id: 'ayamaru', kana: 'あやまる', written: '謝る', meaning: 'apologize', note: 'う-verb: あやまります. The verb behind every すみません. Japan does a lot of this.' },
      { id: 'warau', kana: 'わらう', written: '笑う', meaning: 'laugh, smile', note: 'う-verb: わらいます, ない-form わらわない. Covers both laughing and smiling. Sensei does neither in class.' },
      { id: 'naku', kana: 'なく', written: '泣く', meaning: 'cry', note: 'う-verb: なきます. People なく. Animals also なく, but that one has a different kanji. Japanese has thought about this.' },
      { id: 'okoru', kana: 'おこる', written: '怒る', meaning: 'get angry', note: 'う-verb: おこります. {せんせいが おこった|sensei ga okotta|the teacher got angry}. Only when the homework is missing.' },
    ]),
    ...words('i1-v5', 'noun', [
      { id: 'kotae', kana: 'こたえ', written: '答え', meaning: 'answer (noun)', note: 'The ます-stem of {こたえる|kotaeru|answer}, used as a noun. Many verbs do this. {こたえは なんですか|kotae wa nan desu ka|what\'s the answer?}' },
    ]),
  ])

const v6 = lesson('i1-v6', 'vocab', 'Words: shops and money',
  'Selling, paying, choosing, lending, losing. Everything that happens to your money between payday and the end of the month.',
  [
    ...words('i1-v6', 'dictform', [
      { id: 'uru', kana: 'うる', written: '売る', meaning: 'sell', note: 'う-verb: うります. The opposite of {かう|kau|buy}. {あの みせで うって いる|ano mise de utte iru|that shop sells it}.' },
      { id: 'harau', kana: 'はらう', written: '払う', meaning: 'pay', note: 'う-verb: はらいます, ない-form はらわない. {カードで はらう|kaado de harau|pay by card}.' },
      { id: 'erabu', kana: 'えらぶ', written: '選ぶ', meaning: 'choose', note: 'う-verb: えらびます. {プレゼントを えらぶ|purezento o erabu|choose a present}. Takes longer than buying it.' },
      { id: 'kaesu', kana: 'かえす', written: '返す', meaning: 'give back, return (a thing)', note: 'う-verb: かえします. Returning a thing, not yourself: you {かえる|kaeru|go home}, but you かえす a book.' },
      { id: 'torikaeru', kana: 'とりかえる', written: '取り替える', meaning: 'exchange, swap', note: 'る-verb: とりかえます. {おおきい サイズと とりかえる|ookii saizu to torikaeru|exchange it for a bigger size}.' },
      { id: 'tsukau', kana: 'つかう', written: '使う', meaning: 'use', note: 'You know {つかいます|tsukaimasu|use}: う-verb, つかう. {おかねを つかう|okane o tsukau|spend money}: "use money" is how Japanese spends it.' },
      { id: 'kasu', kana: 'かす', written: '貸す', meaning: 'lend', note: 'You know {かします|kashimasu|lend}: う-verb, かす. Mix it up with the next one and you will lose money.' },
      { id: 'kariru', kana: 'かりる', written: '借りる', meaning: 'borrow', note: 'You know {かります|karimasu|borrow}. Trap: there is a り before ます, but this one is a *る-verb*, かりる (the り is part of the stem). Not かる.' },
      { id: 'nakusu', kana: 'なくす', meaning: 'lose (something)', note: 'う-verb: なくします. Usually written in kana. {かぎを なくした|kagi o nakushita|I lost my key}. Losing a game is a different verb.' },
    ]),
    ...words('i1-v6', 'shop', [
      { id: 'uriba', kana: 'うりば', written: '売り場', meaning: 'sales floor, counter (in a store)', note: '{うる|uru|sell} + ば (place): where things are sold. {くつうりば|kutsu uriba|shoe department}. Department stores are made of these.' },
    ]),
  ])

const v7 = lesson('i1-v7', 'vocab', 'Words: life events',
  'Born, moved, married, maybe broken up, eventually dead. A whole life in ten words. Sensei apologizes for the ending.',
  [
    ...words('i1-v7', 'dictform', [
      { id: 'sumu', kana: 'すむ', written: '住む', meaning: 'live (somewhere)', note: 'う-verb: すみます. Almost always as {すんでいます|sunde imasu|live}, with に for the place: {おおさかに すんでいます|oosaka ni sunde imasu|I live in Osaka}.' },
      { id: 'umareru', kana: 'うまれる', written: '生まれる', meaning: 'be born', note: 'る-verb: うまれます. Usually past: {にほんで うまれた|nihon de umareta|I was born in Japan}.' },
      { id: 'ikiru', kana: 'いきる', written: '生きる', meaning: 'live, be alive', note: 'る-verb, so the ます form is いきます, the same as {いきます|ikimasu|go}. Being alive, not where you live: that is すむ.' },
      { id: 'shinu', kana: 'しぬ', written: '死ぬ', meaning: 'die', note: 'う-verb: しにます. The *only* verb ending in ぬ. Forms: しなない, しんだ. Learn it once, use it rarely.' },
      { id: 'kekkonsuru', kana: 'けっこんする', written: '結婚する', meaning: 'get married', note: 'する-verb: けっこんします. You marry *with* someone: {〜と けっこんする|to kekkon suru|marry …}. Being married is {けっこんしています|kekkon shite imasu|be married}.' },
      { id: 'wakareru', kana: 'わかれる', written: '別れる', meaning: 'part, break up', note: 'る-verb: わかれます. With と: {かれと わかれた|kare to wakareta|I broke up with him}. Also simply parting at the station.' },
      { id: 'sodateru', kana: 'そだてる', written: '育てる', meaning: 'raise, bring up', note: 'る-verb: そだてます. Children, plants, pets. {こどもを そだてる|kodomo o sodateru|raise children}.' },
      { id: 'hikkosu', kana: 'ひっこす', written: '引っ越す', meaning: 'move house', note: 'う-verb: ひっこします. Mind the small っ. Not {うごく|ugoku|move}: that is things moving, this is you moving all your things.' },
      { id: 'nareru', kana: 'なれる', written: '慣れる', meaning: 'get used to', note: 'る-verb: なれます. With に: {にほんの せいかつに なれた|nihon no seikatsu ni nareta|I got used to life in Japan}. Give it a year.' },
    ]),
    ...words('i1-v7', 'noun', [
      { id: 'juusho', kana: 'じゅうしょ', written: '住所', meaning: 'address', note: 'Where you live, as written on a letter. Same first kanji as {すむ|sumu|live}. Japanese addresses go from big to small: prefecture first, flat number last.' },
    ]),
  ])

const v8 = lesson('i1-v8', 'vocab', 'Words: making, breaking, gathering',
  'Make it, break it, fix it, decorate it. Another verb pair or two along the way, because Japanese cannot help itself.',
  words('i1-v8', 'dictform', [
    { id: 'tsukuru', kana: 'つくる', written: '作る', meaning: 'make', note: 'う-verb: つくります. Food, things, friends: {ばんごはんを つくる|bangohan o tsukuru|make dinner}.' },
    { id: 'atsumeru', kana: 'あつめる', written: '集める', meaning: 'collect, gather (things)', note: 'る-verb: あつめます. You gather something, with を: {きってを あつめる|kitte o atsumeru|collect stamps}.' },
    { id: 'atsumaru', kana: 'あつまる', written: '集まる', meaning: 'gather, get together', note: 'う-verb: あつまります. The partner of あつめる, with が: {みんなが あつまった|minna ga atsumatta|everyone got together}.' },
    { id: 'naosu', kana: 'なおす', written: '直す', meaning: 'fix, repair', note: 'う-verb: なおします. Bikes, computers, mistakes in your homework. {まちがいを なおす|machigai o naosu|correct a mistake}.' },
    { id: 'kowasu', kana: 'こわす', written: '壊す', meaning: 'break (something)', note: 'う-verb: こわします. Someone breaks it, with を: {とけいを こわした|tokei o kowashita|I broke the clock}.' },
    { id: 'kowareru', kana: 'こわれる', written: '壊れる', meaning: 'break, get broken', note: 'る-verb: こわれます. The partner of こわす, with が: {パソコンが こわれた|pasokon ga kowareta|my computer broke}. Nobody\'s fault. Probably.' },
    { id: 'kazaru', kana: 'かざる', written: '飾る', meaning: 'decorate', note: 'う-verb: かざります. {へやに はなを かざる|heya ni hana o kazaru|put flowers in the room}.' },
    { id: 'naraberu', kana: 'ならべる', written: '並べる', meaning: 'line up, arrange', note: 'る-verb: ならべます. Put things in a row: {いすを ならべる|isu o naraberu|set out the chairs}.' },
  ]))

const v9 = lesson('i1-v9', 'vocab', 'Words: getting ready',
  'Washing, brushing, dressing, cleaning. Japanese has a separate verb for putting on almost every kind of clothing. Sensei did not design this.',
  words('i1-v9', 'dictform', [
    { id: 'arau', kana: 'あらう', written: '洗う', meaning: 'wash', note: 'う-verb: あらいます, ない-form あらわない. {てを あらう|te o arau|wash your hands}.' },
    { id: 'abiru', kana: 'あびる', written: '浴びる', meaning: 'take (a shower)', note: 'る-verb: あびます. Almost only in {シャワーを あびる|shawaa o abiru|take a shower}.' },
    { id: 'migaku', kana: 'みがく', written: '磨く', meaning: 'brush (teeth), polish', note: 'う-verb: みがきます. {はを みがく|ha o migaku|brush your teeth}. Also shoes and, apparently, your skills.' },
    { id: 'haku', kana: 'はく', meaning: 'put on, wear (shoes, trousers)', note: 'う-verb: はきます. Usually kana. For anything your legs go into: shoes, socks, trousers, skirts. Shirts are {きる|kiru|wear}.' },
    { id: 'kaburu', kana: 'かぶる', meaning: 'put on (a hat)', note: 'う-verb: かぶります. Usually kana. For things on your head. Yes, a third "put on". There are more.' },
    { id: 'nugu', kana: 'ぬぐ', written: '脱ぐ', meaning: 'take off (clothes, shoes)', note: 'You know {ぬぎます|nugimasu|take off}: う-verb, ぬぐ. One verb for taking off everything, thankfully.' },
    { id: 'soujisuru', kana: 'そうじする', written: '掃除する', meaning: 'clean (a room)', note: 'する-verb: そうじします. {へやを そうじする|heya o souji suru|clean the room}. Japanese pupils clean their own classrooms.' },
    { id: 'sentakusuru', kana: 'せんたくする', written: '洗濯する', meaning: 'do the laundry', note: 'する-verb: せんたくします. The {せんたくき|sentakuki|washing machine} does the actual work. You press the button.' },
    { id: 'katazukeru', kana: 'かたづける', written: '片付ける', meaning: 'tidy up, put away', note: 'る-verb: かたづけます. Note づ, not ず. {へやを かたづける|heya o katazukeru|tidy your room}. Sensei says this with no hope.' },
  ]))

// ---------- N4 kanji ----------

const kj2 = kanjiFor('i1-kj2')
const kanji2 = lesson('i1-kj2', 'kanji', 'Kanji: stand, walk, move, hold, arrive, send',
  'Six kanji for getting yourself and your things around. Same deal as before: the kanji carries the meaning, the kana after it carries the grammar.',
  [
    kj2('立', 'stand', [{ kana: 'た', where: 'in {立つ|tatsu|stand}' }],
      [{ written: '立つ', kana: 'たつ', meaning: 'stand, stand up' }],
      'A person standing tall: a head on top, two legs spread, and one long line for the ground under their feet.'),
    kj2('歩', 'walk', [{ kana: 'ある', where: 'in {歩く|aruku|walk}' }, { kana: 'ぽ', where: 'in {散歩|sanpo|a walk}' }],
      [{ written: '歩く', kana: 'あるく', meaning: 'walk' }, { written: '散歩する', kana: 'さんぽする', meaning: 'go for a walk' }],
      'On top, {止|shi|stop}: one foot planted. Underneath, the other foot stepping forward. Stop, step, stop, step: walking.'),
    kj2('動', 'move', [{ kana: 'うご', where: 'in {動く|ugoku|move}' }],
      [{ written: '動く', kana: 'うごく', meaning: 'move' }],
      'On the left, {重|omoi|heavy}; on the right, {力|chikara|power}. Put enough power into something heavy and it moves.'),
    kj2('持', 'hold, have', [{ kana: 'も', where: 'in {持つ|motsu|hold}' }],
      [{ written: '持つ', kana: 'もつ', meaning: 'hold, have (on you)' }, { written: '持って来る', kana: 'もってくる', meaning: 'bring' }],
      'A hand on the left, {寺|tera|temple} on the right. Hold on tight to anything you buy at the temple shop.'),
    kj2('着', 'arrive; wear', [{ kana: 'つ', where: 'in {着く|tsuku|arrive}' }, { kana: 'き', where: 'in {着る|kiru|wear}' }],
      [{ written: '着く', kana: 'つく', meaning: 'arrive' }, { written: '着る', kana: 'きる', meaning: 'wear, put on' }],
      'A sheep on top, an {目|me|eye} underneath. Wear the sheep\'s wool and you arrive warm, with only your eyes peeking out.'),
    kj2('送', 'send', [{ kana: 'おく', where: 'in {送る|okuru|send}' }],
      [{ written: '送る', kana: 'おくる', meaning: 'send' }],
      'The road runs along the bottom left. On it, a parcel with two little ribbons on top, sent off down the road.'),
  ])

const kj3 = kanjiFor('i1-kj3')
const kanji3 = lesson('i1-kj3', 'kanji', 'Kanji: begin, end, open, cut, sell, make, gather',
  'Seven kanji for verbs that get things done. Two of them come in pairs: one kanji, two verbs, depending on who does what.',
  [
    kj3('始', 'begin', [{ kana: 'はじ', where: 'in {始める|hajimeru|start} and {始まる|hajimaru|begin}' }],
      [{ written: '始める', kana: 'はじめる', meaning: 'start, begin (something)' }, { written: '始まる', kana: 'はじまる', meaning: 'begin (by itself)' }],
      'On the left, {女|onna|woman}; on the right, {台|dai|stand}. A woman steps up on a stand and the meeting begins.'),
    kj3('終', 'end, finish', [{ kana: 'お', where: 'in {終わる|owaru|end}' }],
      [{ written: '終わる', kana: 'おわる', meaning: 'end, finish' }],
      'On the left, {糸|ito|thread}; on the right, {冬|fuyu|winter}. The thread of the year runs out in winter. The end.'),
    kj3('開', 'open', [{ kana: 'あ', where: 'in {開ける|akeru|open} and {開く|aku|be open}' }],
      [{ written: '開ける', kana: 'あける', meaning: 'open (something)' }, { written: '開く', kana: 'あく', meaning: 'open, be open (by itself)' }],
      'A pair of gates ({門|mon|gate}) with the bar inside lifted off. Bar off, gates open.'),
    kj3('切', 'cut', [{ kana: 'き', where: 'in {切る|kiru|cut}' }],
      [{ written: '切る', kana: 'きる', meaning: 'cut' }],
      'On the left, {七|nana|seven}; on the right, {刀|katana|sword}. Seven slashes of a sword: cut.'),
    kj3('売', 'sell', [{ kana: 'う', where: 'in {売る|uru|sell} and {売り場|uriba|sales floor}' }],
      [{ written: '売る', kana: 'うる', meaning: 'sell' }, { written: '売り場', kana: 'うりば', meaning: 'sales floor, counter' }],
      'A {士|shi|samurai} standing behind a little stall on legs, selling off his things. Times are hard.'),
    kj3('作', 'make', [{ kana: 'つく', where: 'in {作る|tsukuru|make}' }],
      [{ written: '作る', kana: 'つくる', meaning: 'make' }],
      'A person on the left; on the right, something half built, planks sticking out everywhere. People make things.'),
    kj3('集', 'gather, collect', [{ kana: 'あつ', where: 'in {集める|atsumeru|collect} and {集まる|atsumaru|gather}' }],
      [{ written: '集める', kana: 'あつめる', meaning: 'collect, gather (things)' }, { written: '集まる', kana: 'あつまる', meaning: 'gather, get together' }],
      'A bird perched on top of a {木|ki|tree}. Birds gather in trees, loudly, at dawn.'),
  ])

const kj4 = kanjiFor('i1-kj4')
const kanji4 = lesson('i1-kj4', 'kanji', 'Kanji: think, answer, hear, learn, live, die',
  'Six kanji for the mind and for life itself. Heavy stuff, but they are all from words you just learned.',
  [
    kj4('考', 'consider, think over', [{ kana: 'かんが', where: 'in {考える|kangaeru|think about}' }],
      [{ written: '考える', kana: 'かんがえる', meaning: 'think about, consider' }],
      'An old man with a bent walking stick underneath. Old people think things over carefully before they move.'),
    kj4('答', 'answer', [{ kana: 'こた', where: 'in {答える|kotaeru|answer} and {答え|kotae|answer}' }],
      [{ written: '答える', kana: 'こたえる', meaning: 'answer' }, { written: '答え', kana: 'こたえ', meaning: 'answer (noun)' }],
      'Bamboo ({竹|take|bamboo}) on top, {合|gou|fit together} below. In old China, the answer was written on a bamboo slip that had to fit the question.'),
    kj4('聞', 'hear, listen; ask', [{ kana: 'き', where: 'in {聞く|kiku|listen}' }],
      [{ written: '聞く', kana: 'きく', meaning: 'listen, hear; ask' }],
      'An {耳|mimi|ear} inside a {門|mon|gate}: someone with their ear pressed to the gate, listening.'),
    kj4('習', 'learn', [{ kana: 'なら', where: 'in {習う|narau|learn}' }],
      [{ written: '習う', kana: 'ならう', meaning: 'learn (from someone)' }],
      'Two wings ({羽|hane|feather}) on top, {白|shiro|white} below. A baby bird flaps its white wings again and again, learning to fly.'),
    kj4('住', 'live, reside', [{ kana: 'す', where: 'in {住む|sumu|live}' }, { kana: 'じゅう', where: 'in {住所|juusho|address}' }],
      [{ written: '住む', kana: 'すむ', meaning: 'live (somewhere)' }, { written: '住所', kana: 'じゅうしょ', meaning: 'address' }],
      'A person on the left, {主|nushi|master} on the right. The master of the house is the person who lives there.'),
    kj4('死', 'die, death', [{ kana: 'し', where: 'in {死ぬ|shinu|die}' }],
      [{ written: '死ぬ', kana: 'しぬ', meaning: 'die' }],
      'A line on top, {夕|yuu|evening} beneath it, and a person kneeling on the right. At the end of the day, someone kneels for the dead.'),
  ])

const diary = lesson('i1-diary', 'grammar', 'Put it together: Maria\'s diary',
  'Diaries are written in plain form: nobody is polite to their own notebook. Here is one day of Maria\'s, from getting up to the bad news about tomorrow.',
  sentences('i1-diary', [
    { parts: [['きょう', 'today', '今日'], WA, ['しちじ', '7:00', '七時'], ['に', 'at'], ['おきた', 'got up', '起きた']], en: 'Today I got up at seven.' },
    { parts: [['ともだち', 'friend', '友達'], ['と', 'with'], ['デパート', 'department store'], or(NI, 'へ'), ['いった', 'went', '行った']], en: 'I went to a department store with a friend.', orders: [swap(5, [0, 1], [2, 3])] },
    { parts: [['あたらしい', 'new', '新しい'], ['くつ', 'shoes', '靴'], WO, ['かった', 'bought', '買った']], en: 'I bought new shoes.' },
    { parts: [['でも、', 'but,'], ['ちょっと', 'a bit'], ['たかかった', 'was expensive', '高かった']], en: 'But they were a bit expensive.', note: 'い-adjective past: たかかったです minus です.' },
    { parts: [['よる', 'evening', '夜'], WA, ['うち', 'home'], ['で', 'at'], ['ほん', 'book', '本'], WO, ['よんだ', 'read (past)', '読んだ']], en: 'In the evening I read a book at home.', orders: [swap(7, [2, 3], [4, 5])] },
    { parts: [['あした', 'tomorrow', '明日'], WA, ['がっこう', 'school', '学校'], GA, ['ない', "there isn't"]], en: 'There\'s no school tomorrow.', note: 'ない as the plain of ありません: "school doesn\'t exist tomorrow". Maria is thrilled. Sensei is not.' },
  ]),
  {
    pattern: [{ jp: '〜た', gloss: 'did' }, { jp: '〜かった', gloss: 'was (い-adj)' }, { jp: '〜ない', gloss: "isn't / doesn't" }],
    points: [
      'A diary uses plain past for what happened: {おきた|okita|got up}, {いった|itta|went}, {かった|katta|bought}.',
      'Adjectives go plain too: {たかかった|takakatta|was expensive}, with no です.',
      'Same particles, same word order as ます sentences. Only the endings changed. That is the whole unit.',
    ],
    dialogue: [['Maria', 's:i1-diary-1'], ['Maria', 's:i1-diary-2'], ['Maria', 's:i1-diary-3'], ['Maria', 's:i1-diary-4'], ['Maria', 's:i1-diary-5'], ['Maria', 's:i1-diary-6']],
  })

export const INTER1: Unit = {
  id: 'i1',
  level: 'intermediate',
  n: 1,
  title: 'Plain forms',
  canDo: 'turn verbs, nouns and adjectives into their plain forms, and write the way diaries (and friends) do',
  jp: '普通形',
  romaji: 'futsūkei',
  meaning: 'plain form',
  blurb: 'The forms behind everything else: the three verb groups and the dictionary form, the ない-form, the た-form, past negative なかった, plain だ / じゃない / だった for nouns and adjectives. Plus about ninety new words, nearly all everyday verbs in dictionary form: moving around, things in your hands, open / close and start / stop pairs, thinking, talking to people, shops and money, life events, making and fixing, getting ready. And twenty-five kanji: 買 帰 起 会 入 出 立 歩 動 持 着 送 始 終 開 切 売 作 集 考 答 聞 習 住 死.',
  lessons: [ru, u, traps, nai, ta, plain, da, kanjiLesson, v1, v2, v3, v4, v5, v6, v7, v8, v9, kanji2, kanji3, kanji4, diary],
  test: { size: 20, pass: 0.8 },
}
