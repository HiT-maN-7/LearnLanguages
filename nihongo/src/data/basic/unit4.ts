import { DE, DESU, HE, KA, kanjiFor, lessonsFor, NI, or, sentences, swap, WA, WATASHI, WO, words, type P } from './build'
import type { Unit } from './types'

const lesson = lessonsFor('u4')

// Unit 4 parts.
const IMA: P = ['いま', 'now', '今']
const NANJI: P = ['なんじ', 'what time', '何時']
const KINOU: P = ['きのう', 'yesterday', '昨日']
const KARA: P = ['から', 'from']
const MADE: P = ['まで', 'until']
const TIME_NI: P = ['に', 'at / on']
const TEREBI: P = ['テレビ', 'TV']
const KOOHII: P = ['コーヒー', 'coffee']
const TOSHOKAN: P = ['としょかん', 'library', '図書館']
const KAISHA: P = ['かいしゃ', 'office', '会社']
const GAKKOU: P = ['がっこう', 'school', '学校']
const UCHI: P = ['うち', 'home']

// ---------- Unit 4: time & past tense ----------

const hours = lesson('u4-hours', 'vocab', 'Hours: what o\'clock',
  'Number + じ = o\'clock. Easy, except for three hours that use the "other" reading. Japan hid them in plain sight.',
  words('u4-hours', 'clock', [
    { id: 'ichiji', kana: 'いちじ', written: '一時', tts: 'いちじ', meaning: '1:00 (one o\'clock)', cue: '1:00', note: 'いち + じ. Number, then じ. That is the whole system. Mostly.' },
    { id: 'niji', kana: 'にじ', written: '二時', tts: 'にじ', meaning: '2:00 (two o\'clock)', cue: '2:00', note: 'に + じ. Also sounds like {にじ|niji|rainbow}. Context, as always, saves you.' },
    { id: 'sanji', kana: 'さんじ', written: '三時', tts: 'さんじ', meaning: '3:00 (three o\'clock)', cue: '3:00', note: 'さん + じ. 3 o\'clock is snack time in Japan: {おやつ|oyatsu|afternoon snack} literally comes from an old word for this hour.' },
    { id: 'yoji', kana: 'よじ', written: '四時', tts: 'よじ', meaning: '4:00 (four o\'clock)', cue: '4:00', note: 'Trap #1: *よじ*, not よんじ and not しじ. Four o\'clock has its own short reading. Memorize it, do not reason about it.' },
    { id: 'shichiji', kana: 'しちじ', written: '七時', tts: 'しちじ', meaning: '7:00 (seven o\'clock)', cue: '7:00', note: 'Trap #2: *しちじ*, not ななじ. Seven uses its "other" reading here. Yes, the one Sensei told you to avoid. Surprise.' },
    { id: 'kuji', kana: 'くじ', written: '九時', tts: 'くじ', meaning: '9:00 (nine o\'clock)', cue: '9:00', note: 'Trap #3: *くじ*, not きゅうじ. Nine also uses its other reading. Three traps, all in this lesson. You are welcome.' },
    { id: 'juuniji', kana: 'じゅうにじ', written: '十二時', tts: 'じゅうにじ', meaning: '12:00 (twelve o\'clock)', cue: '12:00', note: 'Ten-two + じ. Noon or midnight; add {ごぜん|gozen|a.m.} or {ごご|gogo|p.m.} in front if it matters.' },
    { id: 'han', kana: 'はん', written: '半', meaning: 'half past', cue: ':30', note: 'Half. After the hour: {さんじはん|sanji han|3:30}. Literally "three o\'clock and a half".' },
    { id: 'nanji', kana: 'なんじ', written: '何時', tts: 'なんじ', meaning: 'what time?', note: 'なん (what) + じ. The question you ask when you are already late.' },
  ]))

const minutes = lesson('u4-minutes', 'vocab', 'Minutes: ふん and ぷん',
  'Minutes are ふん, except when they are ぷん. The number before decides. Japanese thinks this is relaxing.',
  words('u4-minutes', 'clock', [
    { id: 'ippun', kana: 'いっぷん', written: '一分', tts: 'いっぷん', meaning: '1 minute', cue: '1 min', note: 'いち + ふん squashes into *いっぷん*: small っ, and ふ turns into ぷ. Your small-っ lessons, earning their keep.' },
    { id: 'sanpun', kana: 'さんぷん', written: '三分', tts: 'さんぷん', meaning: '3 minutes', cue: '3 min', alt: ['sampun'], note: 'After ん, ふん becomes ぷん: *さんぷん*. The instant-noodle unit of time.' },
    { id: 'yonpun', kana: 'よんぷん', written: '四分', tts: 'よんぷん', meaning: '4 minutes', cue: '4 min', alt: ['yompun'], note: 'よん + ぷん. Here four is よん, not よ. Hours and minutes disagree. Of course they do.' },
    { id: 'gofun', kana: 'ごふん', written: '五分', tts: 'ごふん', meaning: '5 minutes', cue: '5 min', note: 'Plain ふん. Five behaves. Be like five.' },
    { id: 'juppun', kana: 'じゅっぷん', written: '十分', tts: 'じゅっぷん', meaning: '10 minutes', cue: '10 min', alt: ['jippun'], note: 'じゅう + ふん = *じゅっぷん*. Also said じっぷん. Careful: written {十分|juppun / jūbun|10 minutes, or enough} can also be {じゅうぶん|jūbun|enough}. Which one? Context. Always context.' },
    { id: 'sanjuppun', kana: 'さんじゅっぷん', written: '三十分', tts: 'さんじゅっぷん', meaning: '30 minutes', cue: '30 min', alt: ['sanjippun'], note: 'Thirty minutes. For the time, はん (half) is shorter: {さんじはん|sanji han|3:30}.' },
    { id: 'nanpun', kana: 'なんぷん', written: '何分', tts: 'なんぷん', meaning: 'how many minutes?', alt: ['nampun'], note: 'なん + ぷん. {なんぷん かかりますか|nanpun kakarimasu ka|how many minutes does it take?} is the question before every train.' },
  ]))

const nanjiLesson = lesson('u4-nanji', 'grammar', 'いま なんじですか: telling the time',
  'Asking the time and answering it. Hour, then minutes, then です. In that order, or Sensei sighs.',
  [
    ...words('u4-nanji', 'time', [
      { id: 'ima', kana: 'いま', written: '今', meaning: 'now', note: 'Now. Also "a moment ago" and "in a moment", depending on the verb. Japanese time is flexible. Trains are not.' },
    ]),
    ...sentences('u4-nanji', [
      { parts: [IMA, NANJI, DESU, KA], en: 'What time is it now?' },
      { parts: [IMA, ['くじ', '9 o\'clock', '九時'], DESU], en: 'It\'s 9 o\'clock now.' },
      { parts: [IMA, ['さんじはん', '3:30', '三時半', 'sanji han'], DESU], en: 'It\'s 3:30 now.' },
      { parts: [['じゅうじ', '10 o\'clock', '十時'], ['ごふん', '5 minutes', '五分'], DESU], en: 'It\'s 10:05.', note: 'Hour first, then minutes. The opposite of "five past ten".' },
    ]),
  ],
  {
    pattern: [{ jp: '〜じ', gloss: 'hour' }, { jp: '〜ふん / ぷん', gloss: 'minutes' }, { jp: 'です', gloss: 'it is' }],
    points: [
      'Ask {いま なんじですか|ima nanji desu ka|what time is it now?}. Answer with hour + minutes + です.',
      'Hours: *よじ* (4), *しちじ* (7), *くじ* (9) are the irregular ones.',
      'Half past: add *はん*: {よじはん|yoji han|4:30}. No "past", no "to": Japanese just counts.',
    ],
  })

const days = lesson('u4-days', 'vocab', 'Days of the week',
  'Each day is named after something in nature: moon, fire, water, tree, gold, earth, sun. Japanese weekdays are basically a small solar system.',
  words('u4-days', 'day', [
    { id: 'getsuyoubi', kana: 'げつようび', written: '月曜日', meaning: 'Monday', note: 'げつ = moon. Monday is "moon day" in Japanese too. English and Japanese agree on something. Mark the date.' },
    { id: 'kayoubi', kana: 'かようび', written: '火曜日', meaning: 'Tuesday', note: 'か = fire. Tuesday is "fire day". It burns, like Tuesdays do.' },
    { id: 'suiyoubi', kana: 'すいようび', written: '水曜日', meaning: 'Wednesday', note: 'すい = water. Same kanji as {みず|mizu|water}, read differently. Kanji love a second job.' },
    { id: 'mokuyoubi', kana: 'もくようび', written: '木曜日', meaning: 'Thursday', note: 'もく = tree, wood. Thursday is "wood day". Nobody knows why either.' },
    { id: 'kinyoubi', kana: 'きんようび', written: '金曜日', meaning: 'Friday', alt: ["kin'youbi"], note: 'きん = gold, money. Friday is "gold day": payday energy. The best day, in every language.' },
    { id: 'doyoubi', kana: 'どようび', written: '土曜日', meaning: 'Saturday', note: 'ど = earth, soil. Saturday is "earth day". Lie on the ground. You have earned it.' },
    { id: 'nichiyoubi', kana: 'にちようび', written: '日曜日', meaning: 'Sunday', note: 'にち = sun, the {日|nichi|sun, day} you met in Unit 1. Sunday is "sun day". Again, same as English. Suspicious.' },
    { id: 'nanyoubi', kana: 'なんようび', written: '何曜日', meaning: 'what day (of the week)?', note: '{きょうは なんようびですか|kyō wa nan\'yōbi desu ka|what day is it today?}. Asked by everyone who has lost track of the week.' },
  ]))

const when = lesson('u4-when', 'vocab', 'Yesterday, today & routines',
  'When things happen, and the verbs for a normal day: get up, work, rest, sleep. Riveting.',
  [
    ...words('u4-when', 'time', [
      { id: 'kinou', kana: 'きのう', written: '昨日', meaning: 'yesterday', note: 'Yesterday. With あした (tomorrow) and きょう (today) you now have three whole days. Progress.' },
      { id: 'kyou', kana: 'きょう', written: '今日', meaning: 'today', note: 'Today. You read it as a combo kana word way back in hiragana. Now it means something.' },
      { id: 'asa', kana: 'あさ', written: '朝', meaning: 'morning', note: 'Morning. {あさごはん|asagohan|breakfast} is "morning meal". Japanese builds words like Lego.' },
      { id: 'yoru', kana: 'よる', written: '夜', meaning: 'night; evening', note: 'Night. {よるごはん|yorugohan|dinner} is "night meal". See? Lego.' },
      { id: 'shuumatsu', kana: 'しゅうまつ', written: '週末', meaning: 'weekend', note: 'Literally "week end". The two days Sensei pretends you spend studying.' },
    ]),
    ...words('u4-when', 'verb', [
      { id: 'okimasu', kana: 'おきます', written: '起きます', meaning: 'get up; wake up', note: 'Get up. Not the same as "wake up and stay in bed for 40 minutes". That is a different, unofficial verb.' },
      { id: 'nemasu', kana: 'ねます', written: '寝ます', meaning: 'sleep; go to bed', note: 'Sleep, or go to bed. The verb you will never do enough of while learning kanji.' },
      { id: 'hatarakimasu', kana: 'はたらきます', written: '働きます', meaning: 'work', note: 'Work, as in a job. Japan does a lot of this. More than it should.' },
      { id: 'yasumimasu', kana: 'やすみます', written: '休みます', meaning: 'rest; take a day off', note: 'Rest, or take time off: {がっこうを やすみます|gakkō o yasumimasu|I skip school}. Note the を.' },
    ]),
  ])

const past = lesson('u4-past', 'grammar', 'ました & でした: the past',
  'The past tense in Japanese: swap one syllable. That is it. Sensei had to sit down after finding out too.',
  sentences('u4-past', [
    { parts: [KINOU, TEREBI, WO, ['みました', 'watched', '見ました']], en: 'I watched TV yesterday.', orders: [[1, 2, 0, 3]] },
    { parts: [KINOU, KOOHII, or(WO, 'は'), ['のみませんでした', "didn't drink", '飲みませんでした', 'nomimasen deshita']], en: 'I didn\'t drink coffee yesterday.', orders: [[1, 2, 0, 3]] },
    { parts: [['しゅうまつ', 'weekend', '週末'], TOSHOKAN, or(NI, 'へ'), ['いきました', 'went', '行きました']], en: 'I went to the library on the weekend.', note: 'しゅうまつ (weekend) needs no particle here, like きのう.', orders: [[1, 2, 0, 3]] },
    { parts: [KINOU, ['なに', 'what', '何'], WO, ['しました', 'did'], KA], en: 'What did you do yesterday?' },
    { parts: [KINOU, WA, ['にちようび', 'Sunday', '日曜日'], ['でした', 'was']], en: 'Yesterday was Sunday.', note: 'です becomes でした in the past. Same swap, different word.' },
  ]),
  {
    pattern: [{ jp: '〜ます → 〜ました', gloss: 'did' }, { jp: '〜ません → 〜ませんでした', gloss: "didn't" }, { jp: 'です → でした', gloss: 'was' }],
    points: [
      '*ます → ました*: {たべます|tabemasu|eat} → {たべました|tabemashita|ate}.',
      '*ません → ませんでした*: {たべません|tabemasen|don\'t eat} → {たべませんでした|tabemasen deshita|didn\'t eat}.',
      '*です → でした*: {にちようびでした|nichiyōbi deshita|it was Sunday}. Questions still just add か: {しましたか|shimashita ka|did you do?}.',
    ],
  })

const niTime = lesson('u4-nitime', 'grammar', 'に with times and days',
  'Clock times and weekdays take に ("at", "on"). Words like きのう and あした do not. One rule, one exception list.',
  sentences('u4-nitime', [
    { parts: [['しちじ', '7 o\'clock', '七時'], TIME_NI, ['おきます', 'get up', '起きます']], en: 'I get up at 7.' },
    { parts: [['じゅうにじ', '12 o\'clock', '十二時'], TIME_NI, ['ねます', 'go to bed', '寝ます']], en: 'I go to bed at 12.' },
    { parts: [['どようび', 'Saturday', '土曜日'], TIME_NI, TOSHOKAN, or(HE, 'に'), ['いきます', 'go', '行きます']], en: 'I go to the library on Saturday.', orders: [swap(5, [0, 1], [2, 3])] },
    { parts: [['げつようび', 'Monday', '月曜日'], TIME_NI, KAISHA, DE, ['はたらきます', 'work', '働きます']], en: 'I work at the office on Monday.', orders: [swap(5, [0, 1], [2, 3])] },
    { parts: [KINOU, ['じゅういちじ', '11 o\'clock', '十一時'], TIME_NI, ['ねました', 'went to bed', '寝ました']], en: 'Yesterday I went to bed at 11.', note: 'きのう (no particle) + じゅういちじに (with に). Both kinds of time word in one sentence.' },
  ]),
  {
    pattern: [{ jp: '〜じ / 〜ようび', gloss: 'a time or day' }, { jp: 'に', gloss: 'ni', particle: true }, { jp: '〜ます', gloss: 'verb' }],
    points: [
      '*Clock times and days of the week take に*: {しちじに おきます|shichiji ni okimasu|I get up at 7}, {どようびに|doyōbi ni|on Saturday}.',
      '*Relative time words take nothing*: きのう, きょう, あした, まいにち, いま, しゅうまつ. If it moves with "today", no に.',
      'Time usually comes early in the sentence, before the place and the thing.',
    ],
  })

const karaMade = lesson('u4-kara', 'grammar', 'から and まで: from and until',
  'From here, until there. Works for time and for places. Two particles, zero exceptions. Sensei checked twice.',
  sentences('u4-kara', [
    { parts: [['くじ', '9 o\'clock', '九時'], KARA, ['ごじ', '5 o\'clock', '五時'], MADE, ['はたらきます', 'work', '働きます']], en: 'I work from 9 to 5.' },
    { parts: [TOSHOKAN, WA, ['じゅうじ', '10 o\'clock', '十時'], KARA, ['しちじ', '7 o\'clock', '七時'], MADE, DESU], en: 'The library is open from 10 to 7.', note: 'Literally "the library is from 10 until 7". です does the work of "is open".' },
    { parts: [['げつようび', 'Monday', '月曜日'], KARA, ['きんようび', 'Friday', '金曜日'], MADE, GAKKOU, or(NI, 'へ'), ['いきます', 'go', '行きます']], en: 'I go to school from Monday to Friday.' },
    { parts: [['なんじ', 'what time', '何時'], MADE, ['はたらきます', 'work', '働きます'], KA], en: 'Until what time do you work?' },
  ]),
  {
    pattern: [{ jp: 'A', gloss: 'start' }, { jp: 'から', gloss: 'kara: from', particle: true }, { jp: 'B', gloss: 'end' }, { jp: 'まで', gloss: 'made: until', particle: true }],
    points: [
      '*A から B まで* = from A until B: {くじから ごじまで|kuji kara goji made|from 9 until 5}.',
      'Either half works alone: {なんじまで|nanji made|until what time?}, {げつようびから|getsuyōbi kara|from Monday}.',
      'Places too: {うちから えきまで|uchi kara eki made|from home to the station}.',
    ],
  })

const kanji = kanjiFor('u4-kanji')
const kanjiLesson = lesson('u4-kanji', 'kanji', 'Kanji: the days of the week',
  'The weekday kanji: moon, fire, water, tree, gold, earth. You know the sun already ({日|hi|sun, day}). Every calendar in Japan is written with these.',
  [
    kanji('月', 'moon; month', [{ kana: 'げつ', where: 'in {月曜日|getsuyōbi|Monday}' }, { kana: 'つき', where: 'on its own: the moon' }],
      [{ written: '月曜日', kana: 'げつようび', meaning: 'Monday' }],
      'A crescent moon, standing up, with two lines of craters. Also means "month", because the moon keeps time.'),
    kanji('火', 'fire', [{ kana: 'か', where: 'in {火曜日|kayōbi|Tuesday}' }],
      [{ written: '火曜日', kana: 'かようび', meaning: 'Tuesday' }],
      'A campfire: flames in the middle, sparks flying off both sides. Do not touch.'),
    kanji('水', 'water', [{ kana: 'すい', where: 'in {水曜日|suiyōbi|Wednesday}' }, { kana: 'みず', where: 'on its own: water' }],
      [{ written: '水曜日', kana: 'すいようび', meaning: 'Wednesday' }, { written: '水', kana: 'みず', meaning: 'water' }],
      'A stream splashing off a rock in the middle. Splashes left, splashes right.'),
    kanji('木', 'tree; wood', [{ kana: 'もく', where: 'in {木曜日|mokuyōbi|Thursday}' }, { kana: 'き', where: 'on its own: a tree' }],
      [{ written: '木曜日', kana: 'もくようび', meaning: 'Thursday' }],
      'A tree: trunk, branches up, roots down. You saw it hiding inside {本|hon|book} in Unit 1.'),
    kanji('金', 'gold; money', [{ kana: 'きん', where: 'in {金曜日|kin\'yōbi|Friday}' }, { kana: 'かね', where: 'in {おかね|okane|money}' }],
      [{ written: '金曜日', kana: 'きんようび', meaning: 'Friday' }],
      'A roof over a pile of gold nuggets buried in the earth. A mine, or a bank. Friday: payday.'),
    kanji('土', 'earth; soil', [{ kana: 'ど', where: 'in {土曜日|doyōbi|Saturday}' }],
      [{ written: '土曜日', kana: 'どようび', meaning: 'Saturday' }],
      'A little sprout poking out of the ground. The bottom line is longer: that is the earth. {士|shi|warrior, gentleman} (top line longer) is a different kanji. Of course it is.'),
  ])

const kanjiTime = lesson('u4-kanjitime', 'kanji', 'Kanji: hour, minute, half',
  'Three kanji you will see on every clock, timetable and opening-hours sign in Japan.',
  [
    kanji('時', 'time; o\'clock', [{ kana: 'じ', where: 'after an hour: {三時|sanji|3 o\'clock}' }],
      [{ written: '三時', kana: 'さんじ', meaning: '3 o\'clock' }, { written: '何時', kana: 'なんじ', meaning: 'what time?' }],
      'The sun ({日|hi|sun}) on the left, a temple on the right. Temples rang the hours, by the sun. Time.'),
    kanji('分', 'minute; divide', [{ kana: 'ふん', where: 'in {五分|gofun|5 minutes}' }, { kana: 'ぷん', where: 'after some numbers: {十分|juppun|10 minutes}' }],
      [{ written: '五分', kana: 'ごふん', meaning: '5 minutes' }, { written: '十分', kana: 'じゅっぷん', meaning: '10 minutes' }],
      'A knife ({刀|katana|sword, knife}) cutting something in two. Divide an hour, get minutes.'),
    kanji('半', 'half', [{ kana: 'はん', where: 'in {三時半|sanji han|3:30}' }],
      [{ written: '三時半', kana: 'さんじはん', meaning: '3:30' }],
      'A vertical line splitting everything down the middle, exactly in half. The two little marks on top are the crumbs.'),
  ])

const weekend = lesson('u4-weekend', 'grammar', 'Put it together: what did you do?',
  'Monday morning small talk: what you did at the weekend. Everyone has this conversation. Now you can too.',
  sentences('u4-weekend', [
    { parts: [['マリアさん、', 'Maria,', undefined, 'Maria-san'], ['しゅうまつ', 'weekend', '週末'], ['なに', 'what', '何'], WO, ['しました', 'did'], KA], en: 'Maria, what did you do on the weekend?' },
    { parts: [['どようび', 'Saturday', '土曜日'], TIME_NI, TOSHOKAN, DE, ['べんきょうしました', 'studied', '勉強しました', 'benkyou shimashita']], en: 'On Saturday I studied at the library.', orders: [swap(5, [0, 1], [2, 3])] },
    { parts: [['にちようび', 'Sunday', '日曜日'], or(WA, 'に'), UCHI, DE, ['やすみました', 'rested', '休みました']], en: 'On Sunday I rested at home.', note: 'にちようびは: は instead of に, for contrast. "Saturday I studied; Sunday, though, I rested."' },
    { parts: [WATASHI, WA, KAISHA, DE, ['はたらきました', 'worked', '働きました']], en: 'I worked at the office.', note: 'At the weekend. Japanese work culture, in one sentence.' },
  ]),
  {
    pattern: [{ jp: 'しゅうまつ', gloss: 'when' }, { jp: 'なにを しましたか', gloss: 'what did you do?' }, { jp: '〜ました', gloss: 'I did …' }],
    points: [
      'Ask about the past with {なにを しましたか|nani o shimashita ka|what did you do?}.',
      'Answer with a day (+ に), a place (+ で) and a verb in ました.',
      'Contrast two days with は: {にちようびは|nichiyōbi wa|as for Sunday}. Bounce the question back with {たなかさんは？|Tanaka-san wa?|and you, Tanaka-san?}.',
    ],
    dialogue: [['Tanaka', 's:u4-weekend-1'], ['Maria', 's:u4-weekend-2'], ['Maria', 's:u4-weekend-3'], ['Maria', 's:u2-day-3'], ['Tanaka', 's:u4-weekend-4'], ['Maria', 'w:soudesuka']],
  })

export const UNIT4: Unit = {
  id: 'u4',
  level: 'basic',
  n: 4,
  title: 'Time & past tense',
  canDo: 'tell the time, name the days and say what you did',
  jp: '時間',
  romaji: 'jikan',
  meaning: 'time',
  blurb: 'Clock times (with the よじ / しちじ / くじ traps), minutes (ふん / ぷん), days of the week, your daily routine, the past tense (ました / でした), に for times, から / まで, and nine kanji for days and time.',
  lessons: [hours, minutes, nanjiLesson, days, when, past, niTime, karaMade, kanjiLesson, kanjiTime, weekend],
  test: { size: 20, pass: 0.8 },
}
