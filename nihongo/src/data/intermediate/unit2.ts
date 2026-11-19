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
  blurb: 'Talking like friends do: plain forms without ます, dropping だ, よ (telling) and ね / よね (agreeing), questions with a rising voice, dropped particles, curious の questions, casual words like うん and ごめん, time words for plans, and six kanji: 今 毎 週 年 午 後.',
  lessons: [vocab, verbs, noDa, yo, ne, time, drop, noQ, kanjiLesson, chat],
  test: { size: 20, pass: 0.8 },
}
