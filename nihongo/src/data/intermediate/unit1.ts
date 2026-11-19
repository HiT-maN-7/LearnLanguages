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
  blurb: 'The forms behind everything else: the three verb groups and the dictionary form, the ない-form, the た-form, past negative なかった, plain だ / じゃない / だった for nouns and adjectives, and six kanji: 買 帰 起 会 入 出.',
  lessons: [ru, u, traps, nai, ta, plain, da, kanjiLesson, diary],
  test: { size: 20, pass: 0.8 },
}
