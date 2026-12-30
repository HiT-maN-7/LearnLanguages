import { kanjiFor, lessonsFor, MARIA, NI, NO, or, sentences, swap, TANAKA, WA, WO, words, type P } from '../basic/build'
import type { Unit } from '../basic/types'

const lesson = lessonsFor('i2')

// Unit 2 parts. Sentence-final よ / ね / よね are not particles in the engine: plain parts, never blanked.
const DA: P = ['だ', 'is (plain)']
const GA: P = ['が', 'subject']
const DE: P = ['で', 'at']
const YO: P = ['よ', '(I tell you)']
const NE: P = ['ね', "(isn't it?)"]
const YONE: P = ['よね', '(right?)', undefined, 'yo ne']
const UN: P = ['うん、', 'yeah,']
const UUN: P = ['ううん、', 'nope,']
const JAA: P = ['じゃあ、', 'then,']

// ---------- Intermediate Unit 2: casual speech ----------

const casualWords = words('i2-words', 'casual', [
  { id: 'un', kana: 'うん', meaning: 'yeah (casual yes)', note: 'Casual {はい|hai|yes}. A short hum with your mouth nearly closed. Half of all Japanese agreement happens through this one sound.' },
  { id: 'uun', kana: 'ううん', meaning: 'nope (casual no)', note: 'Casual {いいえ|iie|no}. Two notes: うー then ん, usually with a little head shake. It sounds a lot like うん, so shake the head. Nobody wants that misunderstanding.' },
  { id: 'sou', kana: 'そう', meaning: 'so, like that; right', note: '{そう！|sou!|right!}, {そうだね|sou da ne|yeah, true}, {そう？|sou?|you think so?}. The casual cousin of {そうですか|sou desu ka|I see}.' },
  { id: 'hontou', kana: 'ほんとう', written: '本当', meaning: 'true; really?', note: '{ほんとう？|hontou?|really?} with a rising voice. Fast speech squashes it to ほんと. And {ほんとうだよ|hontou da yo|it\'s true, I swear} for when nobody believes you.' },
  { id: 'sugoi', kana: 'すごい', meaning: 'amazing, great', note: 'The all-purpose wow. Good news, a big dog, a loud concert: すごい covers it. {すごいね|sugoi ne|amazing, huh}.' },
  { id: 'gomen', kana: 'ごめん', meaning: 'sorry (casual)', note: 'Casual {すみません|sumimasen|sorry}. {ごめんね|gomen ne|sorry, OK?} is softer. Your boss does not get ごめん. Your boss gets すみません, with a bow.' },
  { id: 'jaane', kana: 'じゃあね', meaning: 'bye, see you (casual)', note: 'How friends say goodbye. {さようなら|sayounara|goodbye} sounds like you are moving abroad forever. じゃあね means "see you", probably tomorrow.' },
  { id: 'arigatou-casual', kana: 'ありがとう', meaning: 'thanks (casual)', note: 'Just drop ございます. With friends, the full {ありがとうございます|arigatou gozaimasu|thank you} sounds like you are accepting an award.' },
  { id: 'iiyo', kana: 'いいよ', meaning: 'sure, OK; it\'s fine', note: 'いい (good) + よ: "sure!", "no problem". Also "it\'s fine, don\'t worry" after a ごめん. Said flat and quick, it can mean "no thanks". Tone matters. Japanese, everyone.' },
])
  // ううん must not accept "un": that is うん, the opposite answer.
  // (its only lenient alt is "un").
  .map(w => (w.id === 'w:uun' ? (({ alt: _alt, ...rest }) => rest)(w) : w))

const vocab = lesson('i2-words', 'vocab', 'Casual words',
  'Before the grammar, the small words that make casual Japanese sound casual: yeah, nope, really?, sorry, bye. You will hear these more than any verb.',
  casualWords)

const verbs = lesson('i2-verbs', 'grammar', 'Friends: drop the ます',
  'With friends, ます is a suit and tie at the beach. Take Unit 1\'s plain forms and use them as they are. For a question, raise your voice at the end. That is casual Japanese. Sensei is almost disappointed by how easy it is.',
  sentences('i2-verbs', [
    { parts: [['きょう', 'today', '今日'], WA, ['がっこう', 'school', '学校'], or(NI, 'へ'), ['いく', 'go', '行く']], en: 'Are you going to school today?', question: true, note: 'No か, no ます. The rising voice does all the work. Polite version: {いきますか|ikimasu ka|are you going?}.' },
    { parts: [UN, ['いく', 'go', '行く']], en: 'Yeah, I\'m going.', note: 'うん replaces はい, いく replaces いきます. Two swaps, instantly casual.' },
    { parts: [UUN, ['いかない', 'not go', '行かない']], en: 'Nope, I\'m not going.', note: 'Plain negative from Unit 1: いかない = いきません.' },
    { parts: [['きのう', 'yesterday', '昨日'], WA, ['なに', 'what', '何'], WO, ['した', 'did']], en: 'What did you do yesterday?', question: true, note: 'Question words work exactly as before. Just end on the plain form and lift your voice.' },
    { parts: [['ともだち', 'friend', '友達'], ['と', 'with'], ['えいが', 'movie', '映画'], WO, ['みた', 'watched', '見た']], en: 'I watched a movie with a friend.', orders: [swap(5, [0, 1], [2, 3])] },
  ]),
  {
    pattern: [{ jp: 'いきますか', gloss: 'polite question' }, { jp: '→ いく？', gloss: 'casual: rising voice' }],
    points: [
      'Casual speech = *plain forms*: {いく|iku|go}, {いかない|ikanai|not go}, {いった|itta|went}. Same meanings as the ます forms, minus the suit.',
      'Questions drop か and just go up at the end: {いく？|iku?|are you going?}. Plain form + か sounds blunt, even rough, so friends leave it off.',
      'Answer with {うん|un|yeah} and {ううん|uun|nope} instead of はい and いいえ.',
      '*Who gets casual*: friends, family, and people younger than you once you know them. *Who gets ます*: teachers, bosses, shop staff, strangers, anyone older you don\'t know well. When in doubt, ます. Nobody ever got in trouble for being too polite.',
    ],
  })

const noDa = lesson('i2-da', 'grammar', 'Nouns and adjectives: lose the だ',
  'Unit 1 taught you plain だ. Now the twist: in conversation, friends mostly leave it out. A noun or adjective can end the sentence all by itself.',
  sentences('i2-da', [
    { parts: [['あした', 'tomorrow', '明日'], WA, ['ひま', 'free (not busy)', '暇']], en: 'Are you free tomorrow?', question: true, note: 'Never ひまだ？ in a question. だ always disappears when you ask.' },
    { parts: [UN, ['ひま', 'free (not busy)', '暇']], en: 'Yeah, I\'m free.', note: 'うん、ひまだ is grammatical but sounds like a formal declaration. Friends say ひま, or soften it to ひまだよ (next lesson).' },
    { parts: [['ねこ', 'cat', '猫'], GA, ['すき', 'like', '好き']], en: 'Do you like cats?', question: true, note: 'すき is a な-adjective, so it follows the noun rule: no だ in the question.' },
    { parts: [UUN, ['いぬ', 'dog', '犬'], GA, ['すき', 'like', '好き']], en: 'Nope, I like dogs.' },
    { parts: [['えいが', 'movie', '映画'], WA, ['おもしろかった', 'was interesting', '面白かった']], en: 'Was the movie interesting?', question: true, note: 'い-adjectives never had a だ to drop. Past is past: おもしろかった, voice up, done.' },
  ]),
  {
    pattern: [{ jp: 'ひまです', gloss: 'polite' }, { jp: '→ ひま', gloss: 'casual (no だ)' }],
    points: [
      'A noun or な-adjective can end a casual sentence bare: {ひま|hima|free}, {すき|suki|like}. Plain だ at the end sounds firm, like closing a door a little too hard.',
      'In questions, だ *always* goes: {ひま？|hima?|are you free?}. ひまだ？ sounds like an interrogation.',
      'い-adjectives never take だ anyway: {おもしろい|omoshiroi|interesting}, {おもしろかった？|omoshirokatta?|was it interesting?}.',
      'Negatives and pasts stay as they are: {すきじゃない|suki ja nai|don\'t like}, {ひまだった|hima datta|was free}.',
    ],
  })

const yo = lesson('i2-yo', 'grammar', 'よ: news for you',
  'Put よ at the end when you are telling someone something they don\'t know yet. It is the "you know", the "FYI", the "trust me". Use it well and you sound natural. Use it on every sentence and you sound like a know-it-all.',
  sentences('i2-yo', [
    { parts: [['これ', 'this'], WA, ['おいしい', 'tasty', '美味しい'], YO], en: 'This is tasty, you know.', note: 'い-adjective + よ. No だ: おいしいだよ is a classic learner mistake. Sensei has heard it. Sensei has wept.' },
    { parts: [['あした', 'tomorrow', '明日'], WA, ['どようび', 'Saturday', '土曜日'], DA, YO], en: 'Tomorrow is Saturday, you know.', note: 'Noun + *だよ*. Here だ comes back: it is the よ that softens it.' },
    { parts: [['いま', 'now', '今'], ['しちじ', '7:00', '七時'], DA, YO], en: 'It\'s seven o\'clock now, you know.', dropped: ['は'], note: 'A hint to hurry up, delivered gently. The gentle part is optional.' },
    { parts: [MARIA, WA, ['こない', 'not come', '来ない'], YO], en: 'Maria isn\'t coming, you know.', note: 'Verb + よ, no だ. Plain negative works the same: こないよ.' },
    { parts: [TANAKA, WA, ['としょかん', 'library', '図書館'], ['に', 'in'], ['いる', 'is (there)'], YO], en: 'Tanaka-san is in the library, you know.', note: 'Place に いる: the plain form of にいます. The listener was looking for him; you have the news.' },
  ]),
  {
    pattern: [{ jp: '〜よ', gloss: 'I\'m telling you' }, { jp: 'noun + だよ', gloss: 'it\'s X, you know' }],
    points: [
      '*よ* marks information the listener doesn\'t have yet: "you know", "FYI", "trust me".',
      'After a noun or な-adjective: *だよ*. {どようびだよ|doyoubi da yo|it\'s Saturday, you know}. After a verb or い-adjective: just *よ*. {おいしいよ|oishii yo|it\'s tasty, you know}. Never おいしいだよ.',
      'It works with ます too: {いきますよ|ikimasu yo|I\'m going, you know}. So よ is not rude. Just don\'t lecture your teacher with it.',
    ],
  })

const ne = lesson('i2-ne', 'grammar', 'ね and よね: we agree, right?',
  'よ tells. ね shares. Put ね at the end when you expect the other person to feel the same: the weather, a cute dog, a great view. よね checks something you are fairly sure of.',
  sentences('i2-ne', [
    { parts: [['きょう', 'today', '今日'], WA, ['あつい', 'hot', '暑い'], NE], en: 'It\'s hot today, isn\'t it?', note: 'The national conversation opener. Say this in summer and you will never run out of small talk.' },
    { parts: [TANAKA, NO, ['いぬ', 'dog', '犬'], WA, ['おおきい', 'big', '大きい'], NE], en: 'Tanaka-san\'s dog is big, isn\'t it?' },
    { parts: [MARIA, WA, ['にほんご', 'Japanese', '日本語'], GA, ['じょうず', 'good at', '上手'], DA, NE], en: 'Maria is good at Japanese, isn\'t she?', note: 'な-adjective + *だね*: same だ rule as だよ.' },
    { parts: [['すごい', 'amazing'], NE], en: 'Wow, that\'s amazing.', note: 'The reaction to almost anything. Practise it; you will need it daily.' },
    { parts: [TANAKA, WA, ['くる', 'come', '来る'], YONE], en: 'Tanaka-san is coming, right?', question: true, note: 'よね with a rising voice: "I think so, confirm it for me".' },
    { parts: [['これ', 'this'], WA, MARIA, NO, ['かばん', 'bag', '鞄'], DA, YONE], en: 'This is Maria\'s bag, right?', question: true },
  ]),
  {
    pattern: [{ jp: '〜ね', gloss: "isn't it? (we agree)" }, { jp: '〜よね', gloss: 'right? (checking)' }],
    points: [
      '*ね* invites agreement about something you both know or feel: {あついね|atsui ne|it\'s hot, isn\'t it}. English uses "isn\'t it?", "huh?", or a look.',
      '*よね* = よ + ね: "I believe this, you agree, right?" Use it to check: {くるよね？|kuru yo ne?|you\'re coming, right?}.',
      'Same だ rule as よ: noun or な-adjective + *だね* / *だよね*, verb or い-adjective + ね. Never あついだね.',
      'Polite speech uses it too: {いいですね|ii desu ne|that sounds nice} from Basic Unit 2. ね is the glue of Japanese conversation. Without it, you sound like a weather report.',
    ],
  })

const time = lesson('i2-time', 'vocab', 'Time words for making plans',
  'Friends make plans, and plans need time words: this week, next year, the afternoon, later. Most of them hide this unit\'s kanji, so you are learning those too, quietly.',
  words('i2-time', 'time', [
    { id: 'kotoshi', kana: 'ことし', written: '今年', meaning: 'this year', note: 'Written {今|ima|now} + {年|toshi|year}, but read ことし. A special reading: learn the whole word as a block.' },
    { id: 'rainen', kana: 'らいねん', written: '来年', meaning: 'next year', note: 'らい (coming, the {来|ki|come} of {きます|kimasu|come}) + ねん (year). The year that is coming.' },
    { id: 'konshuu', kana: 'こんしゅう', written: '今週', meaning: 'this week', note: 'こん (now) + しゅう (week). The same しゅう as in {しゅうまつ|shuumatsu|weekend}.' },
    { id: 'raishuu', kana: 'らいしゅう', written: '来週', meaning: 'next week', note: 'らい + しゅう: the week that is coming. Same pattern as らいねん.' },
    { id: 'maishuu', kana: 'まいしゅう', written: '毎週', meaning: 'every week', note: 'まい = every, as in {まいにち|mainichi|every day}. Like other time words, no particle needed: {まいしゅう テニスを する|maishuu tenisu o suru|I play tennis every week}.' },
    { id: 'gogo', kana: 'ごご', written: '午後', meaning: 'afternoon; p.m.', note: 'Literally "after noon". Before a time it means p.m.: {ごご さんじ|gogo sanji|3 p.m.}. It goes *in front* of the time, not after.' },
    { id: 'gozen', kana: 'ごぜん', written: '午前', meaning: 'a.m. (before noon)', note: 'Literally "before noon": {ごぜん くじ|gozen kuji|9 a.m.}. Partner of ごご. Sensei is not available ごぜん.' },
    { id: 'atode', kana: 'あとで', written: '後で', meaning: 'later', note: '{あとでね|ato de ne|later, OK?} is the classic way to end a chat. Also how you postpone homework. Sensei has noticed.' },
  ]))

const drop = lesson('i2-drop', 'grammar', 'Dropped particles',
  'Friends also drop particles. Not all of them: just the ones everyone can guess. A tiny pause takes their place.',
  sentences('i2-drop', [
    { parts: [['コーヒー', 'coffee'], ['のむ', 'drink', '飲む']], en: 'Do you want some coffee?', question: true, dropped: ['を', 'は'], note: 'コーヒーを のむ？ minus を. A plain verb with a rising voice is also an offer: "will you drink?" = "want some?".' },
    { parts: [['らいしゅう', 'next week', '来週'], ['どこ', 'where'], ['いく', 'go', '行く']], en: 'Where are you going next week?', question: true, dropped: ['に', 'へ', 'は'], note: 'どこに いく？ minus に. With いく, the destination is obvious.' },
    { parts: [['ごご', 'afternoon', '午後'], ['テニス', 'tennis'], ['する', 'do']], en: 'I\'m playing tennis this afternoon.', dropped: ['を', 'は', 'に'], note: 'テニスを する minus を. ごご on its own means this afternoon.' },
    { parts: [['ねこ', 'cat', '猫'], ['いる', 'there is (animals)']], en: 'Do you have a cat?', question: true, dropped: ['が', 'は'], note: 'ねこが いる？ minus が. "Is there a cat (in your life)?" is how Japanese asks about pets.' },
    { parts: [['あれ、', 'that (over there),'], ['なに', 'what', '何']], en: 'What\'s that over there?', question: true, dropped: ['は'], note: 'あれは なに？ minus は, and minus だ too. Two words. Peak efficiency.' },
  ]),
  {
    pattern: [{ jp: 'コーヒー（を）', gloss: 'particle dropped' }, { jp: 'のむ？', gloss: 'want some?' }],
    points: [
      'In casual speech the obvious particles often drop: *は, を, が*, and *に / へ* after いく / くる. {コーヒー のむ？|koohii nomu?|want some coffee?}.',
      'Keeping them is never wrong: {コーヒーを のむ？|koohii o nomu?|want some coffee?} is fine too. Dropping them just sounds more relaxed.',
      'Particles that carry real meaning stay: {で|de|at}, {と|to|with}, {から|kara|from}, {まで|made|until}. Drop those and nobody knows what you mean.',
      'In writing, a comma can mark the gap: {あれ、なに？|are, nani?|what\'s that?}. With ます, keep every particle. Dropping is a casual-only habit.',
    ],
  })

const noQ = lesson('i2-no', 'grammar', 'Questions with の',
  'Add の to a plain form and the question gets curious: "so, what are you doing?", "wait, who with?". It asks for the story behind something. Friends use it all the time. Overuse it and you are a detective.',
  sentences('i2-no', [
    { parts: [['しゅうまつ', 'weekend', '週末'], WA, ['なに', 'what', '何'], WO, ['するの', 'do? (asking)', undefined, 'suru no']], en: 'What are you doing at the weekend?', question: true, note: 'する + の, voice up. Warmer than a bare なにを する？, which can sound like a form to fill in.' },
    { parts: [['どこ', 'where'], or(NI, 'へ'), ['いくの', 'go? (asking)', '行くの', 'iku no']], en: 'Where are you going?', question: true, note: 'You see a friend in a coat, bag in hand. This is the question.' },
    { parts: [['だれ', 'who', '誰'], ['と', 'with'], ['いくの', 'go? (asking)', '行くの', 'iku no']], en: 'Who are you going with?', question: true, note: 'The follow-up, asked with great interest.' },
    { parts: [['なに', 'what', '何'], WO, ['かったの', 'bought? (asking)', '買ったの', 'katta no']], en: 'What did you buy?', question: true, note: 'Past + の: かった + の. Usually asked while looking at the shopping bag.' },
    { parts: [MARIA, WA, ['こないの', 'not come? (asking)', '来ないの', 'konai no']], en: 'Isn\'t Maria coming?', question: true, note: 'Negative + の: surprise. "Wait, Maria\'s not coming?"' },
  ]),
  {
    pattern: [{ jp: 'plain form', gloss: 'たべる / たべた' }, { jp: '+ の？', gloss: 'curious question' }],
    points: [
      '*Plain form + の？* asks for an explanation, or shows you are curious: {なに たべるの？|nani taberu no?|so what are you eating?}.',
      'Works with every plain form: {いくの？|iku no?|are you going?}, {いかないの？|ikanai no?|aren\'t you going?}, {いったの？|itta no?|did you go?}.',
      'Nouns and な-adjectives put *な* before の: {ひまなの？|hima na no?|oh, so you\'re free?}.',
      'A bare question (いく？) just asks. An の question (いくの？) asks with interest. Mix them; a string of の questions sounds like a police report.',
    ],
  })

const kanji = kanjiFor('i2-kanji')
const kanjiLesson = lesson('i2-kanji', 'kanji', 'Kanji: now, every, week, year, noon, after',
  'Six kanji for talking about time. You know most of their words already, so this lesson is mostly about recognising them on a calendar, a timetable, or a friend\'s message.',
  [
    kanji('今', 'now', [{ kana: 'いま', where: 'on its own: {今|ima|now}' }, { kana: 'こん', where: 'in {今週|konshuu|this week}' }],
      [{ written: '今', kana: 'いま', meaning: 'now' }, { written: '今週', kana: 'こんしゅう', meaning: 'this week' }, { written: '今日', kana: 'きょう', meaning: 'today' }, { written: '今年', kana: 'ことし', meaning: 'this year' }],
      'A roof, and under it a short line with a hook: the clock hand, pointing at right now. {今日|kyou|today} and {今年|kotoshi|this year} are special readings: learn those as whole words.'),
    kanji('毎', 'every', [{ kana: 'まい', where: 'in {毎日|mainichi|every day} and {毎週|maishuu|every week}' }],
      [{ written: '毎日', kana: 'まいにち', meaning: 'every day' }, { written: '毎週', kana: 'まいしゅう', meaning: 'every week' }],
      'A little hat on top of {母|haha|mother}. Every day, mother is there. Every single day.'),
    kanji('週', 'week', [{ kana: 'しゅう', where: 'in {週末|shuumatsu|weekend}, {今週|konshuu|this week}, {来週|raishuu|next week}' }],
      [{ written: '週末', kana: 'しゅうまつ', meaning: 'weekend' }, { written: '今週', kana: 'こんしゅう', meaning: 'this week' }, { written: '来週', kana: 'らいしゅう', meaning: 'next week' }, { written: '毎週', kana: 'まいしゅう', meaning: 'every week' }],
      'A long road sweeping along the bottom, carrying a box that goes all the way round. A week: one lap of the road, and you are back where you started. On Monday. Again.'),
    kanji('年', 'year', [{ kana: 'ねん', where: 'in {来年|rainen|next year}' }, { kana: 'とし', where: 'in {今年|kotoshi|this year}, and alone: year, age' }],
      [{ written: '来年', kana: 'らいねん', meaning: 'next year' }, { written: '今年', kana: 'ことし', meaning: 'this year' }],
      'A person bent over a stalk of rice. One harvest is one year. The long stroke down the middle is the year, dragging on.'),
    kanji('午', 'noon', [{ kana: 'ご', where: 'in {午後|gogo|p.m.} and {午前|gozen|a.m.}' }],
      [{ written: '午後', kana: 'ごご', meaning: 'afternoon; p.m.' }, { written: '午前', kana: 'ごぜん', meaning: 'a.m. (before noon)' }],
      'Almost {牛|ushi|cow}, but the middle stroke does not poke out of the top. At noon it is too hot: even the cow keeps its head down.'),
    kanji('後', 'after, behind', [{ kana: 'うし', where: 'in {後ろ|ushiro|behind}' }, { kana: 'ご', where: 'in {午後|gogo|p.m.}' }, { kana: 'あと', where: 'in {後で|ato de|later}' }],
      [{ written: '後ろ', kana: 'うしろ', meaning: 'behind' }, { written: '午後', kana: 'ごご', meaning: 'afternoon; p.m.' }, { written: '後で', kana: 'あとで', meaning: 'later' }],
      'On the left, the "walking person" from {待|matsu|wait}. On the right, a thread and dragging feet. Someone trailing behind, arriving after everyone else. Probably you, to this lesson.'),
  ])

// ---------- N4 top-up: counters, dates, durations, time words ----------

const things = lesson('i2-v1', 'vocab', 'Words: counting things (ひとつ to とお)',
  'Japanese has a second set of numbers just for counting things: apples, cups, ideas, problems. When you don\'t know the right counter, these work for almost anything. Sensei\'s favourite safety net.',
  words('i2-v1', 'counter', [
    { id: 'hitotsu', kana: 'ひとつ', written: '一つ', meaning: '1 thing', note: 'The all-purpose counter: {りんごを ひとつ ください|ringo o hitotsu kudasai|one apple, please}. Forget the proper counter and ひとつ, ふたつ, みっつ will still get you through most shops.' },
    { id: 'futatsu', kana: 'ふたつ', written: '二つ', meaning: '2 things', note: 'The ふた is the same as in {ふたり|futari|2 people}. Same family, different job.' },
    { id: 'mittsu', kana: 'みっつ', written: '三つ', meaning: '3 things', note: 'Small っ: *みっつ*, with a tiny pause before つ. Say みつ and you have asked for honey.' },
    { id: 'yottsu', kana: 'よっつ', written: '四つ', meaning: '4 things', note: 'Small っ again: *よっつ*, not よんつ. Four doing its own thing, as usual.' },
    { id: 'itsutsu', kana: 'いつつ', written: '五つ', meaning: '5 things', note: '*いつつ*: three syllables, no small っ. The odd one out in the middle of the list.' },
    { id: 'muttsu', kana: 'むっつ', written: '六つ', meaning: '6 things', note: '*むっつ*, with the small っ. Nothing like ろく. This list is its own little language.' },
    { id: 'nanatsu', kana: 'ななつ', written: '七つ', meaning: '7 things', note: 'なな + つ. Finally, one that sounds like the number you already know.' },
    { id: 'yattsu', kana: 'やっつ', written: '八つ', meaning: '8 things', note: '*やっつ*. Do not mix it up with よっつ (4). Sensei has seen people order four coffees and get eight.' },
    { id: 'kokonotsu', kana: 'ここのつ', written: '九つ', meaning: '9 things', note: 'The longest one: *ここのつ*. Four syllables to say nine. Efficiency was not the goal.' },
    { id: 'too', kana: 'とお', written: '十', meaning: '10 things', note: 'Ten is just *とお*, no つ at all, with a long お. After ten, use the normal numbers: {じゅういち|juuichi|11}.' },
    { id: 'ikutsu', kana: 'いくつ', meaning: 'how many things?; how old?', note: 'Answer with ひとつ, ふたつ… It also asks a child\'s age: {いくつ？|ikutsu?|how old are you?}. Adults get the politer {おいくつですか|oikutsu desu ka|may I ask your age?}.' },
  ]))

const shapes = lesson('i2-v2', 'vocab', 'Words: flat and long things (まい, ほん)',
  'Japanese counts things by their shape. Flat things (paper, shirts, plates, tickets) take まい. Long, thin things (pens, bottles, umbrellas) take ほん. ほん changes its sound with the number, so this lesson is mostly about surviving that.',
  words('i2-v2', 'counter', [
    { id: 'ichimai', kana: 'いちまい', written: '一枚', meaning: '1 flat thing (sheet, shirt, ticket)', note: 'Flat things: paper, shirts, plates, tickets. {きっぷを いちまい|kippu o ichimai|one ticket}. Regular: number + まい, no surprises.' },
    { id: 'nimai', kana: 'にまい', written: '二枚', meaning: '2 flat things', note: 'に + まい. {シャツを にまい かった|shatsu o nimai katta|I bought two shirts}.' },
    { id: 'sanmai', kana: 'さんまい', written: '三枚', meaning: '3 flat things', note: 'さん + まい. Before ま, the ん sounds like an m: sammai.' },
    { id: 'nanmai', kana: 'なんまい', written: '何枚', meaning: 'how many flat things?', note: 'How many sheets, tickets, plates? Answer with the same counter: いちまい, にまい…' },
    { id: 'ippon', kana: 'いっぽん', written: '一本', meaning: '1 long thing (pen, bottle, umbrella)', note: 'Long, thin things: pens, bottles, umbrellas, trees, even films. いち + ほん squashes to *いっぽん*: small っ, and ほ turns into ぽ.' },
    { id: 'nihon-long', kana: 'にほん', written: '二本', meaning: '2 long things', note: 'Sounds exactly like {にほん|nihon|Japan}. Two bottles are not a country. Context, as ever.' },
    { id: 'sanbon', kana: 'さんぼん', written: '三本', meaning: '3 long things', note: 'After さん, ほん softens to *ぼん*. The same trick as {さんびゃく|sanbyaku|300}.' },
    { id: 'roppon', kana: 'ろっぽん', written: '六本', meaning: '6 long things', note: 'ろく + ほん squashes to *ろっぽん*, like {ろっぴゃく|roppyaku|600}. Eight does it too: はっぽん.' },
    { id: 'juppon', kana: 'じゅっぽん', written: '十本', meaning: '10 long things', note: 'じゅう + ほん → *じゅっぽん*, just like {じゅっぷん|juppun|10 minutes}.' },
    { id: 'nanbon', kana: 'なんぼん', written: '何本', meaning: 'how many long things?', note: '*なんぼん*, with the soft ぼ of さんぼん. {ビール なんぼん？|biiru nanbon?|how many beers?}: the classic party question.' },
  ]))

const more = lesson('i2-v3', 'vocab', 'Words: books, small things, animals, machines',
  'Four more counters for every bookshop, market and pet shop: さつ for books, こ for small round things, ひき for small animals, だい for machines. The sound changes follow the ほん patterns, so you are halfway there already.',
  words('i2-v3', 'counter', [
    { id: 'issatsu', kana: 'いっさつ', written: '一冊', meaning: '1 book (or magazine)', note: 'Bound things: books, magazines, notebooks. いち + さつ → *いっさつ*.' },
    { id: 'nisatsu', kana: 'にさつ', written: '二冊', meaning: '2 books', note: 'に + さつ. No surprises. Enjoy it while it lasts.' },
    { id: 'nansatsu', kana: 'なんさつ', written: '何冊', meaning: 'how many books?', note: '{ほんを なんさつ よんだ？|hon o nansatsu yonda?|how many books did you read?} Sensei asks this every summer. The answer is always disappointing.' },
    { id: 'ikko', kana: 'いっこ', written: '一個', meaning: '1 small object (apple, egg)', note: 'Small, roundish things: apples, eggs, sweets, erasers. いち + こ → *いっこ*.' },
    { id: 'nanko', kana: 'なんこ', written: '何個', meaning: 'how many small objects?', note: '{たまご なんこ？|tamago nanko?|how many eggs?} ひとつ, ふたつ works for these too, and sounds a little softer.' },
    { id: 'ippiki', kana: 'いっぴき', written: '一匹', meaning: '1 small animal (cat, dog, fish)', note: 'Small animals: cats, dogs, fish, insects. いち + ひき → *いっぴき*. Cows and horses get a different counter, so leave them out of this.' },
    { id: 'sanbiki', kana: 'さんびき', written: '三匹', meaning: '3 small animals', note: 'After さん, ひき softens to *びき*. Same habit as さんぼん.' },
    { id: 'nanbiki', kana: 'なんびき', written: '何匹', meaning: 'how many small animals?', note: '{ねこ なんびき いる？|neko nanbiki iru?|how many cats have you got?} The honest answer is never "enough".' },
    { id: 'ichidai', kana: 'いちだい', written: '一台', meaning: '1 machine (car, TV, computer)', note: 'Machines and vehicles: cars, bikes, TVs, computers. Regular: いち + だい, no squashing. A rare mercy.' },
    { id: 'nandai', kana: 'なんだい', written: '何台', meaning: 'how many machines?', note: 'How many cars, how many computers? *なんだい*, perfectly regular.' },
  ]))

const months = lesson('i2-v4', 'vocab', 'Words: the months',
  'Japanese months have no names, only numbers: month one, month two… Twelve words, almost nothing to memorise. Except three. There are always three.',
  words('i2-v4', 'calendar', [
    { id: 'ichigatsu', kana: 'いちがつ', written: '一月', meaning: 'January', note: 'いち + がつ (month). Literally "month one".' },
    { id: 'nigatsu', kana: 'にがつ', written: '二月', meaning: 'February', note: 'Month two. You are getting the hang of this.' },
    { id: 'sangatsu', kana: 'さんがつ', written: '三月', meaning: 'March', note: 'Month three. The cherry blossoms are nearly here.' },
    { id: 'shigatsu', kana: 'しがつ', written: '四月', meaning: 'April', note: 'Trap one: *しがつ*, not よんがつ. Four uses its old reading し. April is when the Japanese school and work year begins.' },
    { id: 'gogatsu', kana: 'ごがつ', written: '五月', meaning: 'May', note: 'Month five. Early May is Golden Week: a string of holidays, everyone travels, everything is full.' },
    { id: 'rokugatsu', kana: 'ろくがつ', written: '六月', meaning: 'June', note: 'Month six, the rainy season. Plain ろく, no small っ here.' },
    { id: 'shichigatsu', kana: 'しちがつ', written: '七月', meaning: 'July', note: 'Trap two: *しちがつ*, not なながつ. Seven\'s old reading しち.' },
    { id: 'hachigatsu', kana: 'はちがつ', written: '八月', meaning: 'August', note: 'Month eight. Hot. Very hot. At least はち behaves.' },
    { id: 'kugatsu', kana: 'くがつ', written: '九月', meaning: 'September', note: 'Trap three: *くがつ*, not きゅうがつ. Nine\'s short reading く, as in {くじ|kuji|9:00}.' },
    { id: 'juugatsu', kana: 'じゅうがつ', written: '十月', meaning: 'October', note: 'Month ten. Long vowel: じゅう.' },
    { id: 'juuichigatsu', kana: 'じゅういちがつ', written: '十一月', meaning: 'November', note: 'Ten-one month. Japanese maths, honest as ever.' },
    { id: 'juunigatsu', kana: 'じゅうにがつ', written: '十二月', meaning: 'December', note: 'Ten-two month. The year is ending, and so is this list.' },
  ]))

const dates = lesson('i2-v5', 'vocab', 'Words: dates, 1st to 10th',
  'The first ten days of the month are the trickiest numbers in Japanese: they use the old counting words from ひとつ, ふたつ. The good news: from the 2nd on, each one also means that many days. Two words for the price of one.',
  words('i2-v5', 'calendar', [
    { id: 'tsuitachi', kana: 'ついたち', written: '一日', tts: 'ついたち', meaning: '1st (of the month)', note: 'No number in sight: *ついたち* is its own word. {いちにち|ichinichi|one day} is spelled the same, {一日|tsuitachi / ichinichi|the 1st / one day}, but means a day long.' },
    { id: 'futsuka', kana: 'ふつか', written: '二日', tts: 'ふつか', meaning: '2nd (of the month); 2 days', note: 'Close to {ふたつ|futatsu|2 things}. Also "two days": {ふつか やすむ|futsuka yasumu|take two days off}.' },
    { id: 'mikka', kana: 'みっか', written: '三日', tts: 'みっか', meaning: '3rd (of the month); 3 days', note: 'Small っ: *みっか*, like {みっつ|mittsu|3 things}.' },
    { id: 'yokka', kana: 'よっか', written: '四日', tts: 'よっか', meaning: '4th (of the month); 4 days', note: '*よっか*, short and snappy. {ようか|youka|the 8th} is four days later. One long vowel decides when you turn up.' },
    { id: 'itsuka-date', kana: 'いつか', written: '五日', tts: 'いつか', meaning: '5th (of the month); 5 days', note: 'Like {いつつ|itsutsu|5 things}. The same sound also means "someday", so pin down which one your friend meant.' },
    { id: 'muika', kana: 'むいか', written: '六日', tts: 'むいか', meaning: '6th (of the month); 6 days', note: '*むいか*: no small っ here, unlike むっつ. Just to keep you awake.' },
    { id: 'nanoka', kana: 'なのか', written: '七日', tts: 'なのか', meaning: '7th (of the month); 7 days', note: '*なのか*, from なな. Not ななか, and not しちにち.' },
    { id: 'youka', kana: 'ようか', written: '八日', tts: 'ようか', meaning: '8th (of the month); 8 days', note: '*ようか*, with a long よう. Say it short and you have the 4th.' },
    { id: 'kokonoka', kana: 'ここのか', written: '九日', tts: 'ここのか', meaning: '9th (of the month); 9 days', note: 'From {ここのつ|kokonotsu|9 things}: drop the つ, add か.' },
    { id: 'tooka', kana: 'とおか', written: '十日', tts: 'とおか', meaning: '10th (of the month); 10 days', note: 'とお + か. After this, dates go back to normal numbers + にち. Mostly.' },
  ]))

const moreDates = lesson('i2-v6', 'vocab', 'Words: more dates, and asking when',
  'From the 11th, a date is just number + にち: {じゅういちにち|juuichinichi|the 11th}. Mostly. Four and nine keep causing trouble, and the 20th is a word all of its own.',
  [
    ...words('i2-v6', 'calendar', [
      { id: 'juuichinichi', kana: 'じゅういちにち', written: '十一日', tts: 'じゅういちにち', meaning: '11th (of the month)', note: 'The normal pattern starts here: number + にち. Also "eleven days".' },
      { id: 'juuyokka', kana: 'じゅうよっか', written: '十四日', tts: 'じゅうよっか', meaning: '14th (of the month)', note: 'Dates ending in four end in *よっか*, never よんにち. Valentine\'s Day is {にがつ じゅうよっか|nigatsu juuyokka|February 14th}.' },
      { id: 'juukunichi', kana: 'じゅうくにち', written: '十九日', tts: 'じゅうくにち', meaning: '19th (of the month)', note: 'Nine in dates is *く*: じゅうくにち, not じゅうきゅうにち. The same く as in {くがつ|kugatsu|September}.' },
      { id: 'hatsuka', kana: 'はつか', written: '二十日', tts: 'はつか', meaning: '20th (of the month); 20 days', note: 'Not にじゅうにち: the 20th is *はつか*, a word all of its own. Nothing else looks like it. Just accept it.' },
      { id: 'nijuuyokka', kana: 'にじゅうよっか', written: '二十四日', tts: 'にじゅうよっか', meaning: '24th (of the month)', note: 'Four strikes again: にじゅう*よっか*. Christmas Eve is {じゅうにがつ にじゅうよっか|juunigatsu nijuuyokka|December 24th}.' },
      { id: 'sanjuunichi', kana: 'さんじゅうにち', written: '三十日', tts: 'さんじゅうにち', meaning: '30th (of the month)', note: 'Back to normal: さんじゅう + にち. The month is nearly over, and so is the trouble.' },
      { id: 'nannichi', kana: 'なんにち', written: '何日', tts: 'なんにち', meaning: 'what date?; how many days?', note: '{きょうは なんにち？|kyou wa nannichi?|what\'s the date today?} Also "how many days": {なんにち やすむ？|nannichi yasumu?|how many days are you taking off?}' },
      { id: 'nangatsu', kana: 'なんがつ', written: '何月', meaning: 'what month?', note: '{たんじょうびは なんがつ？|tanjoubi wa nangatsu?|what month is your birthday?} Japanese puts the month first, then the day: しがつ はつか, April 20th.' },
    ]),
    ...words('i2-v6', 'question', [
      { id: 'itsu', kana: 'いつ', meaning: 'when?', note: 'The all-purpose "when": {いつ いく？|itsu iku?|when are you going?} No に after it, unlike a real date: {はつかに いく|hatsuka ni iku|I\'m going on the 20th}.' },
    ]),
  ])

const howLong = lesson('i2-v7', 'vocab', 'Words: how long?',
  'Durations: an hour, two weeks, three months. Most of them add one small piece to a word you know: かん for hours and weeks, かげつ for months. Years just take ねん, no extra piece.',
  [
    ...words('i2-v7', 'time', [
      { id: 'jikan', kana: 'じかん', written: '時間', meaning: 'time', note: 'Time itself: {じかんが ない|jikan ga nai|there\'s no time}. Sensei hears this a lot, usually about homework.' },
    ]),
    ...words('i2-v7', 'clock', [
      { id: 'ichijikan', kana: 'いちじかん', written: '一時間', meaning: '1 hour (how long)', note: 'Clock time + かん = a length of time. {いちじ|ichiji|1:00} is a moment, いちじかん lasts. Mix them up and your one-hour meeting starts at one.' },
      { id: 'nanjikan', kana: 'なんじかん', written: '何時間', meaning: 'how many hours?', note: '{なんじかん ねた？|nanjikan neta?|how many hours did you sleep?} Not {なんじ|nanji|what time?}: that asks when, this asks how long.' },
    ]),
    ...words('i2-v7', 'calendar', [
      { id: 'ichinichi', kana: 'いちにち', written: '一日', tts: 'いちにち', meaning: '1 day (how long)', note: 'One day long: {いちにち いちじかん|ichinichi ichijikan|an hour a day}. Same spelling as {ついたち|tsuitachi|the 1st}, so let the context decide.' },
      { id: 'isshuukan', kana: 'いっしゅうかん', written: '一週間', meaning: '1 week (how long)', note: '{しゅう|shuu|week} + かん: a week long. いち squashes to *いっ*: いっしゅうかん.' },
      { id: 'nishuukan', kana: 'にしゅうかん', written: '二週間', meaning: '2 weeks', note: 'に + しゅうかん. {にしゅうかん やすむ|nishuukan yasumu|take two weeks off}. Sensei can only dream.' },
      { id: 'ikkagetsu', kana: 'いっかげつ', written: '一か月', meaning: '1 month (how long)', note: 'A month long: *いっかげつ*. Not {いちがつ|ichigatsu|January}: one is any month, the other is a specific, cold one.' },
      { id: 'sankagetsu', kana: 'さんかげつ', written: '三か月', meaning: '3 months', note: 'さん + かげつ. {さんがつ|sangatsu|March} is one month; さんかげつ is three of them.' },
      { id: 'ichinen', kana: 'いちねん', written: '一年', meaning: '1 year (how long)', note: 'Years need no extra piece: いちねん is "one year". {いちねんに いちど|ichinen ni ichido|once a year}.' },
      { id: 'nannen', kana: 'なんねん', written: '何年', meaning: 'how many years?; what year?', note: 'Both at once: {なんねん べんきょうした？|nannen benkyou shita?|how many years did you study?} and "what year was it?". Context sorts it out.' },
    ]),
  ])

const dayParts = lesson('i2-v8', 'vocab', 'Words: from morning to night',
  'The parts of the day, from this morning to last night. Like other time words, most of them need no particle: {けさ しちじに おきた|kesa shichiji ni okita|this morning I got up at seven}.',
  words('i2-v8', 'time', [
    { id: 'kesa', kana: 'けさ', written: '今朝', tts: 'けさ', meaning: 'this morning', note: 'Written {今|ima|now} + {朝|asa|morning} but read *けさ*. A special reading: learn it as one block, like {きょう|kyou|today}.' },
    { id: 'maiasa', kana: 'まいあさ', written: '毎朝', meaning: 'every morning', note: 'まい + あさ: the morning cousin of {まいにち|mainichi|every day}. {まいあさ コーヒーを のむ|maiasa koohii o nomu|I drink coffee every morning}.' },
    { id: 'hiru', kana: 'ひる', written: '昼', meaning: 'midday; lunch (casual)', note: 'The middle of the day. Casually it also means lunch: {ひる たべた？|hiru tabeta?|had lunch yet?}.' },
    { id: 'hiruma', kana: 'ひるま', written: '昼間', meaning: 'daytime', note: 'The light part of the day, from morning till evening: {ひるまは しずか|hiruma wa shizuka|it\'s quiet in the daytime}.' },
    { id: 'hiruyasumi', kana: 'ひるやすみ', written: '昼休み', meaning: 'lunch break', note: 'ひる + やすみ (rest): the best hour of any school or office day.' },
    { id: 'yuugata', kana: 'ゆうがた', written: '夕方', meaning: 'early evening, dusk', note: 'From late afternoon until it gets dark, before {よる|yoru|night}. {ゆうがた かえる|yuugata kaeru|I\'ll be home this evening}.' },
    { id: 'konya', kana: 'こんや', written: '今夜', meaning: 'tonight', note: 'Written {今|ima|now} + {夜|yoru|night}: this very night. A touch more written than {こんばん|konban|this evening}, but you will hear both.' },
    { id: 'yuube', kana: 'ゆうべ', meaning: 'last night', note: 'Last night, usually written in kana. {ゆうべ ねなかった|yuube nenakatta|I didn\'t sleep last night}. Sensei can tell.' },
    { id: 'maiban', kana: 'まいばん', written: '毎晩', meaning: 'every night', note: 'まい + ばん (evening). That ばん is the one hiding in {こんばんは|konbanwa|good evening}. Mystery solved.' },
  ]))

const lastNext = lesson('i2-v9', 'vocab', 'Words: last, this, next',
  'Last week, this month, next month, last year. Three little prefixes do most of the work: せん (last), こん (this), らい (next). You met こん and らい with weeks already. Years, as usual, refuse to cooperate.',
  words('i2-v9', 'time', [
    { id: 'senshuu', kana: 'せんしゅう', written: '先週', meaning: 'last week', note: 'せん (before) + しゅう (week). The partner of {こんしゅう|konshuu|this week} and {らいしゅう|raishuu|next week}.' },
    { id: 'sengetsu', kana: 'せんげつ', written: '先月', meaning: 'last month', note: 'せん + げつ. Month is げつ here, as in {げつようび|getsuyoubi|Monday}, not the がつ of the month names.' },
    { id: 'kongetsu', kana: 'こんげつ', written: '今月', meaning: 'this month', note: 'こん + げつ, the same pattern as こんしゅう.' },
    { id: 'raigetsu', kana: 'らいげつ', written: '来月', meaning: 'next month', note: 'らい + げつ: the month that is coming.' },
    { id: 'maitsuki', kana: 'まいつき', written: '毎月', meaning: 'every month', note: 'まい + つき (moon, month). Yes, つき, not げつ. Consistency is for other languages.' },
    { id: 'kyonen', kana: 'きょねん', written: '去年', meaning: 'last year', note: 'The odd one out: not せんねん, which means a thousand years. Last year is *きょねん*, the year that has gone.' },
    { id: 'maitoshi', kana: 'まいとし', written: '毎年', alt: ['mainen'], meaning: 'every year', note: 'まい + とし (year). まいねん is also correct and means the same thing.' },
    { id: 'ototoi', kana: 'おととい', meaning: 'the day before yesterday', note: 'The day before {きのう|kinou|yesterday}. Usually written in kana in everyday writing.' },
    { id: 'asatte', kana: 'あさって', meaning: 'the day after tomorrow', note: 'The day after {あした|ashita|tomorrow}. Perfect for promises: {あさって する|asatte suru|I\'ll do it the day after tomorrow}. Sensei has heard that one before.' },
    { id: 'saikin', kana: 'さいきん', written: '最近', meaning: 'recently, lately', note: '{さいきん いそがしい|saikin isogashii|I\'ve been busy lately}. The all-purpose excuse for not calling.' },
  ]))

const kanji2 = kanjiFor('i2-kj2')
const numbersKanji = lesson('i2-kj2', 'kanji', 'Kanji: four to nine',
  'You know {一|ichi|one}, {二|ni|two}, {三|san|three} and {十|juu|ten}. Here is the rest of the set. Each one has several readings, and the counters, months and dates in this unit have already shown you nearly all of them.',
  [
    kanji2('四', 'four', [{ kana: 'よっ', where: 'in {四つ|yottsu|4 things} and {四日|yokka|the 4th}' }, { kana: 'し', where: 'in {四月|shigatsu|April}' }],
      [{ written: '四つ', kana: 'よっつ', meaning: '4 things' }, { written: '四日', kana: 'よっか', meaning: '4th (of the month)' }, { written: '四月', kana: 'しがつ', meaning: 'April' }],
      'A box with two little legs inside, trying to get out. Four walls, four corners, and something in there that wants to leave.'),
    kanji2('五', 'five', [{ kana: 'いつ', where: 'in {五つ|itsutsu|5 things} and {五日|itsuka|the 5th}' }, { kana: 'ご', where: 'in {五月|gogatsu|May}, and alone: five' }],
      [{ written: '五つ', kana: 'いつつ', meaning: '5 things' }, { written: '五日', kana: 'いつか', meaning: '5th (of the month)' }, { written: '五月', kana: 'ごがつ', meaning: 'May' }],
      'A lid on top, a floor at the bottom, and a zigzag holding them apart. Squint at the middle and you can almost see a 5.'),
    kanji2('六', 'six', [{ kana: 'むっ', where: 'in {六つ|muttsu|6 things}' }, { kana: 'ろく', where: 'in {六月|rokugatsu|June}' }, { kana: 'ろっ', where: 'in {六本|roppon|6 long things}' }],
      [{ written: '六つ', kana: 'むっつ', meaning: '6 things' }, { written: '六月', kana: 'ろくがつ', meaning: 'June' }, { written: '六本', kana: 'ろっぽん', meaning: '6 long things' }],
      'A little pointed hat on top of two legs walking apart. Six is the number that wears a hat.'),
    kanji2('七', 'seven', [{ kana: 'なな', where: 'in {七つ|nanatsu|7 things}' }, { kana: 'なの', where: 'in {七日|nanoka|the 7th}' }, { kana: 'しち', where: 'in {七月|shichigatsu|July}' }],
      [{ written: '七つ', kana: 'ななつ', meaning: '7 things' }, { written: '七日', kana: 'なのか', meaning: '7th (of the month)' }, { written: '七月', kana: 'しちがつ', meaning: 'July' }],
      'Turn it upside down and it is practically a 7, crossed the European way. Japanese just hung it the other way up.'),
    kanji2('八', 'eight', [{ kana: 'やっ', where: 'in {八つ|yattsu|8 things}' }, { kana: 'よう', where: 'in {八日|youka|the 8th}' }, { kana: 'はち', where: 'in {八月|hachigatsu|August}' }],
      [{ written: '八つ', kana: 'やっつ', meaning: '8 things' }, { written: '八日', kana: 'ようか', meaning: '8th (of the month)' }, { written: '八月', kana: 'はちがつ', meaning: 'August' }],
      'Two strokes spreading apart like the foot of a mountain. Eight is a lucky number in Japan for exactly that: it gets wider and wider, like your future.'),
    kanji2('九', 'nine', [{ kana: 'ここの', where: 'in {九つ|kokonotsu|9 things} and {九日|kokonoka|the 9th}' }, { kana: 'く', where: 'in {九月|kugatsu|September}' }],
      [{ written: '九つ', kana: 'ここのつ', meaning: '9 things' }, { written: '九日', kana: 'ここのか', meaning: '9th (of the month)' }, { written: '九月', kana: 'くがつ', meaning: 'September' }],
      'A bent arm with a hooked tail, straining to reach ten. So close. Never quite there.'),
  ])

const kanji3 = kanjiFor('i2-kj3')
const calendarKanji = lesson('i2-kj3', 'kanji', 'Kanji: thousand, ten thousand, weekday, between, last',
  'Prices, calendars and timetables: a thousand, ten thousand, the kanji in every weekday, the gap between two things, and two different ways of saying "last".',
  [
    kanji3('千', 'thousand', [{ kana: 'せん', where: 'alone: {千|sen|1,000}' }, { kana: 'ぜん', where: 'after さん: {三千|sanzen|3,000}' }],
      [{ written: '千', kana: 'せん', meaning: '1,000' }, { written: '三千', kana: 'さんぜん', meaning: '3,000' }],
      '{十|juu|ten} with a slanted stroke on top like a little hat. Ten puts on a hat and becomes a thousand. Fashion is powerful.'),
    kanji3('万', 'ten thousand', [{ kana: 'まん', where: 'in {一万|ichiman|10,000}' }],
      [{ written: '一万', kana: 'いちまん', meaning: '10,000' }],
      'A lid with a big hook swinging underneath. Japanese counts big numbers in ten-thousands, so this is the kanji on every serious price tag: {一万円|ichiman en|10,000 yen}.'),
    kanji3('曜', 'day of the week', [{ kana: 'よう', where: 'in {日曜日|nichiyoubi|Sunday} and every other weekday' }],
      [{ written: '日曜日', kana: 'にちようび', meaning: 'Sunday' }, { written: '土曜日', kana: 'どようび', meaning: 'Saturday' }, { written: '何曜日', kana: 'なんようび', meaning: 'what day (of the week)?' }],
      'The sun ({日|hi|sun}) on the left, and on the right a bird with two feathered wings. The sun flying across the week, one day at a time. Busy kanji: you will write it seven times a week.'),
    kanji3('間', 'interval, between', [{ kana: 'かん', where: 'in {時間|jikan|time} and {一週間|isshuukan|1 week}' }, { kana: 'ま', where: 'in {昼間|hiruma|daytime}' }],
      [{ written: '時間', kana: 'じかん', meaning: 'time' }, { written: '一週間', kana: 'いっしゅうかん', meaning: '1 week (how long)' }, { written: '昼間', kana: 'ひるま', meaning: 'daytime' }],
      'A big double gate with the sun ({日|hi|sun}) shining through the gap. The space between things, in a room or on the clock.'),
    kanji3('先', 'ahead, previous', [{ kana: 'せん', where: 'in {先週|senshuu|last week}, {先月|sengetsu|last month}, {先生|sensei|teacher}' }],
      [{ written: '先週', kana: 'せんしゅう', meaning: 'last week' }, { written: '先月', kana: 'せんげつ', meaning: 'last month' }, { written: '先生', kana: 'せんせい', meaning: 'teacher' }],
      'A sprout on top, two legs underneath: someone who walked on ahead. A {先生|sensei|teacher} is literally "born ahead" of you. Sensei likes that one.'),
    kanji3('去', 'past, gone', [{ kana: 'きょ', where: 'in {去年|kyonen|last year}' }],
      [{ written: '去年', kana: 'きょねん', meaning: 'last year' }],
      '{土|tsuchi|earth} on top, and under it a little bundle (like katakana ム) being carried away. Someone leaving the ground behind for good. Gone, like last year.'),
  ])

const kanji4 = kanjiFor('i2-kj4')
const dayKanji = lesson('i2-kj4', 'kanji', 'Kanji: morning, noon, evening, night',
  'Five kanji for the whole day, sunrise to bedtime. The sun ({日|hi|sun}) and the moon ({月|tsuki|moon}) turn up in most of them, which is only fair.',
  [
    kanji4('朝', 'morning', [{ kana: 'あさ', where: 'alone: {朝|asa|morning}, and in {毎朝|maiasa|every morning}' }],
      [{ written: '朝', kana: 'あさ', meaning: 'morning' }, { written: '毎朝', kana: 'まいあさ', meaning: 'every morning' }, { written: '今朝', kana: 'けさ', meaning: 'this morning' }],
      'On the left, the sun rising between blades of grass; on the right, the moon ({月|tsuki|moon}) still hanging in the sky. Morning: the sun is up and the moon has not left yet. {今朝|kesa|this morning} is a special reading: learn it whole.'),
    kanji4('昼', 'noon, daytime', [{ kana: 'ひる', where: 'alone: {昼|hiru|midday}, and in {昼休み|hiruyasumi|lunch break} and {昼間|hiruma|daytime}' }],
      [{ written: '昼', kana: 'ひる', meaning: 'midday; lunch' }, { written: '昼休み', kana: 'ひるやすみ', meaning: 'lunch break' }, { written: '昼間', kana: 'ひるま', meaning: 'daytime' }],
      'A sun ({日|hi|sun}) standing on the horizon line, with a shade hung over it. Midday: the sun is at its highest and everyone wants a roof.'),
    kanji4('夕', 'evening', [{ kana: 'ゆう', where: 'in {夕方|yuugata|early evening}' }],
      [{ written: '夕方', kana: 'ゆうがた', meaning: 'early evening, dusk' }],
      'The moon ({月|tsuki|moon}) with a stroke missing: it is only just coming out. Early evening, and the moon is not fully drawn yet.'),
    kanji4('夜', 'night', [{ kana: 'よる', where: 'alone: {夜|yoru|night}' }, { kana: 'や', where: 'in {今夜|konya|tonight}' }],
      [{ written: '夜', kana: 'よる', meaning: 'night' }, { written: '今夜', kana: 'こんや', meaning: 'tonight' }],
      'A roof, a person under it, and the evening moon ({夕|yuu|evening}) tucked in beside them. Night: everyone home, the moon outside.'),
    kanji4('明', 'bright', [{ kana: 'あした', where: '{明日|ashita|tomorrow}, a special reading of the whole word' }],
      [{ written: '明日', kana: 'あした', meaning: 'tomorrow' }],
      'The sun ({日|hi|sun}) and the moon ({月|tsuki|moon}) side by side: double the light. Bright. And after a bright day comes the next one: {明日|ashita|tomorrow}.'),
  ])

const chat = lesson('i2-chat', 'grammar', 'Put it together: weekend plans',
  'Tanaka and Maria are friends, so no ます in sight. Tanaka wants to see a movie; Maria wants details. Listen for dropped だ, よ, ね, the の question, and a ない invitation.',
  sentences('i2-chat', [
    { parts: [['マリアさん、', 'Maria,', undefined, 'Maria-san'], ['どようび', 'Saturday', '土曜日'], WA, ['ひま', 'free (not busy)', '暇']], en: 'Maria, are you free on Saturday?', question: true },
    { parts: [['ごご', 'afternoon', '午後'], WA, ['ひま', 'free (not busy)', '暇'], DA, YO], en: 'I\'m free in the afternoon.', note: 'ごごは: "the afternoon, at least". Maria is keeping the morning for herself.' },
    { parts: [['えいが', 'movie', '映画'], WO, ['みない', "won't (you) watch", '見ない']], en: 'Do you want to watch a movie?', question: true, note: 'Plain negative + rising voice = an invitation, the casual version of {みませんか|mimasen ka|won\'t you watch?}.' },
    { parts: [['いいよ。', 'sure.', undefined, 'ii yo'], ['なに', 'what', '何'], WO, ['みるの', 'watch? (asking)', '見るの', 'miru no']], en: 'Sure. What are we watching?', question: true },
    { parts: [['あたらしい', 'new', '新しい'], ['にほん', 'Japan', '日本'], NO, ['えいが', 'movie', '映画'], DA, YO], en: 'It\'s a new Japanese movie.' },
    { parts: [JAA, ['にじ', '2:00', '二時'], ['に', 'at'], ['えき', 'station', '駅'], DE, ['あう', 'meet', '会う']], en: 'Then shall we meet at the station at two?', question: true, orders: [swap(6, [1, 2], [3, 4])], note: 'A plain verb with a rising voice is also a suggestion: "shall we?".' },
    { parts: [UN, ['にじ', '2:00', '二時'], NE], en: 'Yeah, two o\'clock it is.' },
    { parts: [['じゃあね', 'see you', undefined, 'jaa ne']], en: 'See you!' },
  ]),
  {
    pattern: [{ jp: '〜？', gloss: 'rising voice' }, { jp: '〜よ / 〜ね', gloss: 'tell / agree' }, { jp: '〜の？', gloss: 'curious' }],
    points: [
      'Plain forms all the way: {ひま？|hima?|free?}, {みない？|minai?|want to watch?}, {あう？|au?|shall we meet?}.',
      'だ only appears with よ: {ひまだよ|hima da yo|I\'m free, you know}, {えいがだよ|eiga da yo|it\'s a movie}.',
      'Maria\'s {なにを みるの？|nani o miru no?|what are we watching?} shows interest. Tanaka\'s {にじね|niji ne|two, then} seals the deal. {じゃあね|jaa ne|see you} ends it.',
    ],
    dialogue: [['Tanaka', 's:i2-chat-1'], ['Maria', 's:i2-chat-2'], ['Tanaka', 's:i2-chat-3'], ['Maria', 's:i2-chat-4'], ['Tanaka', 's:i2-chat-5'], ['Maria', 's:i2-chat-6'], ['Tanaka', 's:i2-chat-7'], ['Maria', 's:i2-chat-8']],
  })

export const INTER2: Unit = {
  id: 'i2',
  level: 'intermediate',
  n: 2,
  title: 'Casual speech',
  canDo: 'chat with friends in casual Japanese: drop ます and だ, share news with よ and agreement with ね, ask with just your voice, and make weekend plans',
  jp: 'タメ口',
  romaji: 'tameguchi',
  meaning: 'casual talk',
  blurb: 'Talking like friends do: plain forms without ます, dropping だ, よ (telling) and ね / よね (agreeing), questions with a rising voice, dropped particles, curious の questions, casual words like うん and ごめん, time words for plans; counting things with つ, まい, ほん, さつ, こ, ひき and だい, the months and dates, how long (hours, weeks, months, years), morning to night, last / this / next; and 23 kanji: 今 毎 週 年 午 後 四 五 六 七 八 九 千 万 曜 間 先 去 朝 昼 夕 夜 明.',
  lessons: [vocab, verbs, noDa, yo, ne, time, drop, noQ, kanjiLesson, things, shapes, more, months, dates, moreDates, howLong, dayParts, lastNext, numbersKanji, calendarKanji, dayKanji, chat],
  test: { size: 20, pass: 0.8 },
}
