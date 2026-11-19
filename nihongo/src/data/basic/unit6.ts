import { DESU, KA, kanjiFor, lessonsFor, NO, sentences, swap, TANAKA, WA, words, type P } from './build'
import type { Unit } from './types'

const lesson = lessonsFor('u6')

// Unit 6 parts.
const GA: P = ['が', 'subject']
const PLACE_NI: P = ['に', 'in / at']
const ARIMASU: P = ['あります', 'there is (thing)']
const IMASU: P = ['います', 'there is (living)']
const TSUKUE: P = ['つくえ', 'desk', '机']
const ISU: P = ['いす', 'chair', '椅子']
const HEYA: P = ['へや', 'room', '部屋']
const REIZOUKO: P = ['れいぞうこ', 'fridge', '冷蔵庫']
const UE: P = ['うえ', 'on top', '上']
const SHITA: P = ['した', 'under', '下']
const NAKA: P = ['なか', 'inside', '中']
const MAE: P = ['まえ', 'in front', '前']
const NEKO: P = ['ねこ', 'cat', '猫']
const INU: P = ['いぬ', 'dog', '犬']

// ---------- Unit 6: existence & places ----------

const position = lesson('u6-position', 'vocab', 'On, under, inside: where things are',
  'Position words. In Japanese they are nouns: "the desk\'s top", "the box\'s inside". Next lessons glue them together with の and に.',
  words('u6-position', 'position', [
    { id: 'ue', kana: 'うえ', written: '上', meaning: 'on top; above', note: 'On top, above, up. {つくえの うえ|tsukue no ue|on the desk}, literally "the desk\'s top".' },
    { id: 'shita', kana: 'した', written: '下', meaning: 'under; below', note: 'Under, below. Also the word for "tongue", same sound, different kanji. Context, once again, carries you.' },
    { id: 'naka', kana: 'なか', written: '中', meaning: 'inside; in', note: 'Inside: in the bag, in the fridge, in the room. {かばんの なか|kaban no naka|inside the bag}.' },
    { id: 'mae', kana: 'まえ', written: '前', meaning: 'in front (of)', note: 'In front of a place: {えきの まえ|eki no mae|in front of the station}, the classic Japanese meeting spot. Also "before" in time.' },
    { id: 'ushiro', kana: 'うしろ', written: '後ろ', meaning: 'behind', note: 'Behind, at the back. What Sensei is, silently, while you do your reviews.' },
    { id: 'tonari', kana: 'となり', written: '隣', meaning: 'next to', note: 'Right next to, side by side: {となりの ひと|tonari no hito|the person next to you}. Also your next-door neighbour.' },
    { id: 'chikaku', kana: 'ちかく', written: '近く', meaning: 'near; nearby', note: 'Nearby, in the area: {えきの ちかく|eki no chikaku|near the station}. Every apartment ad claims this. Most are lying.' },
    { id: 'doko', kana: 'どこ', meaning: 'where?', note: 'Where? The ど of the こ / そ / あ / ど set again: ここ (here), そこ (there), あそこ (over there), どこ (where).' },
  ]))

const room = lesson('u6-room', 'vocab', 'Around the house',
  'Furniture and rooms: the things that will be "on", "under" and "inside" each other for the rest of this unit.',
  words('u6-room', 'furniture', [
    { id: 'heya', kana: 'へや', written: '部屋', meaning: 'room', note: 'Room. Japanese apartments are measured in tatami mats; a 6-mat へや is about 10 m². Cozy is the polite word.' },
    { id: 'tsukue', kana: 'つくえ', written: '机', meaning: 'desk', note: 'Desk, for working or studying. The place this app wants you to sit every day.' },
    { id: 'isu', kana: 'いす', written: '椅子', meaning: 'chair', note: 'Chair. Japanese homes often have zero: people sit on the floor. Your knees will have opinions.' },
    { id: 'beddo', kana: 'ベッド', meaning: 'bed', note: 'Bed: Western style. The traditional option is a {ふとん|futon|futon} on the floor, folded away every morning.' },
    { id: 'teeburu', kana: 'テーブル', meaning: 'table', note: 'Table, from English. A low traditional one is a {ちゃぶだい|chabudai|low dining table}, famous for being flipped in anime.' },
    { id: 'doa', kana: 'ドア', meaning: 'door', note: 'Door (Western, hinged). Sliding doors have their own word. Japan has a lot of door vocabulary.' },
    { id: 'mado', kana: 'まど', written: '窓', meaning: 'window', note: 'Window. You met it as an example word in hiragana. It has been waiting for this moment.' },
    { id: 'reizouko', kana: 'れいぞうこ', written: '冷蔵庫', meaning: 'fridge', note: 'Literally "cold storage box". Long word, long vowel (ぞう). It is where the snacks live.' },
  ]))

const aru = lesson('u6-aru', 'grammar', 'あります: there is (things)',
  'How to say something is somewhere. Place + に, thing + が, あります. A new particle, が, and the verb for things that do not move by themselves.',
  [
    ...words('u6-aru', 'verb', [
      { id: 'arimasu', kana: 'あります', meaning: 'there is (things)', note: 'There is, for *things*: books, TVs, problems. Things that do not move on their own. Negative: {ありません|arimasen|there isn\'t}.' },
    ]),
    ...sentences('u6-aru', [
      { parts: [TSUKUE, NO, UE, PLACE_NI, ['ほん', 'book', '本'], GA, ARIMASU], en: 'There\'s a book on the desk.', note: 'つくえの うえに = "at the desk\'s top". Then the thing + が, then あります.', orders: [swap(7, [0, 3], [4, 5])] },
      { parts: [HEYA, PLACE_NI, ['テレビ', 'TV'], GA, ARIMASU], en: 'There\'s a TV in the room.', orders: [swap(5, [0, 1], [2, 3])] },
      { parts: [ISU, NO, SHITA, PLACE_NI, ['かばん', 'bag', '鞄'], GA, ARIMASU], en: 'There\'s a bag under the chair.', orders: [swap(7, [0, 3], [4, 5])] },
      { parts: [REIZOUKO, NO, NAKA, PLACE_NI, ['なに', 'what', '何'], GA, ARIMASU, KA], en: 'What\'s in the fridge?', note: 'Question words take が, never は: なにが, not なには.', orders: [swap(8, [0, 3], [4, 5])] },
      { parts: [['みず', 'water', '水'], GA, ARIMASU], en: 'There\'s water.', note: 'The answer drops the place: everyone knows we are talking about the fridge.' },
    ]),
  ],
  {
    pattern: [{ jp: 'place', gloss: 'where' }, { jp: 'に', gloss: 'ni: in / at', particle: true }, { jp: 'thing', gloss: 'what' }, { jp: 'が', gloss: 'ga', particle: true }, { jp: 'あります', gloss: 'there is' }],
    points: [
      '*Place に thing が あります* = "there is a thing in the place": {へやに テレビが あります|heya ni terebi ga arimasu|there\'s a TV in the room}.',
      '*が* marks the thing that exists. It is new, and it is not は: が introduces something, は talks about something already known.',
      'Positions are nouns joined with の: {つくえの うえ|tsukue no ue|on the desk}, {いすの した|isu no shita|under the chair}. Use に, never で: existence is not an action.',
    ],
  })

const iru = lesson('u6-iru', 'grammar', 'います: there is (people and animals)',
  'Living things get their own verb. Cats, dogs, Tanaka-san: います. Japan decided the line between "thing" and "being" matters. Sensei agrees, mostly.',
  [
    ...words('u6-iru', 'verb', [
      { id: 'imasu', kana: 'います', meaning: 'there is (people, animals)', note: 'There is, for things that move on their own: people, animals, Sensei. Plants and robots? あります. Taxis with a driver? Debated. Do not ask.' },
    ]),
    ...words('u6-iru', 'animal', [
      { id: 'inu', kana: 'いぬ', written: '犬', meaning: 'dog', note: 'Dog. Says {ワンワン|wan wan|woof woof} in Japanese. Japanese dogs are bilingual.' },
      { id: 'neko', kana: 'ねこ', written: '猫', meaning: 'cat', note: 'Cat. Says {ニャー|nyā|meow}. Has the internet and most of Japan wrapped around its paw.' },
    ]),
    ...words('u6-iru', 'question', [
      { id: 'dare', kana: 'だれ', written: '誰', meaning: 'who?', note: 'Who? {だれが いますか|dare ga imasu ka|who is there?}. Polite version: {どなた|donata|who (polite)}.' },
    ]),
    ...sentences('u6-iru', [
      { parts: [HEYA, PLACE_NI, NEKO, GA, IMASU], en: 'There\'s a cat in the room.', orders: [swap(5, [0, 1], [2, 3])] },
      { parts: [['えき', 'station', '駅'], NO, MAE, PLACE_NI, TANAKA, GA, IMASU], en: 'Tanaka-san is in front of the station.', orders: [swap(7, [0, 3], [4, 5])] },
      { parts: [INU, WA, ISU, NO, SHITA, PLACE_NI, IMASU], en: 'The dog is under the chair.', note: 'Thing は place に います: "the dog is (located) under the chair". The dog is already known, so は.' },
      { parts: [['ほん', 'book', '本'], WA, TSUKUE, NO, UE, PLACE_NI, ARIMASU], en: 'The book is on the desk.', note: 'Same pattern for things, with あります.' },
      { parts: [['だれ', 'who', '誰'], GA, IMASU, KA], en: 'Who is there?' },
    ]),
  ],
  {
    pattern: [{ jp: '〜が います', gloss: 'there is (someone)' }, { jp: 'X は place に います', gloss: 'X is at place' }],
    points: [
      '*います* for people and animals, *あります* for everything else.',
      'Two word orders, two meanings: {へやに ねこが います|heya ni neko ga imasu|there\'s a cat in the room} introduces a cat. {ねこは へやに います|neko wa heya ni imasu|the cat is in the room} tells you where the known cat is.',
      'Asking where: {ねこは どこに いますか|neko wa doko ni imasu ka|where is the cat?}. Asking who: {だれが いますか|dare ga imasu ka|who is there?}.',
    ],
  })

const family = lesson('u6-family', 'vocab', 'Family',
  'Your own family, said humbly. Other people\'s families get politer words, which you already half-know from おかあさん. Japan ranks families by whose they are.',
  words('u6-family', 'family', [
    { id: 'kazoku', kana: 'かぞく', written: '家族', meaning: 'family', note: 'Family. {わたしの かぞく|watashi no kazoku|my family}.' },
    { id: 'chichi', kana: 'ちち', written: '父', meaning: '(my) father', note: 'Your *own* father, when talking to others. Someone else\'s is {おとうさん|otōsan|(your / his) father}. Calling your own dad ちち to his face is weird: at home it is おとうさん too.' },
    { id: 'haha', kana: 'はは', written: '母', meaning: '(my) mother', note: 'Your own mother, said humbly to others. Someone else\'s: {おかあさん|okāsan|(your / his) mother}, which you learned in hiragana.' },
    { id: 'ani', kana: 'あに', written: '兄', meaning: '(my) older brother', note: 'Your own older brother. Someone else\'s: {おにいさん|onīsan|(your) older brother}. Also what anime characters yell. Not the same register.' },
    { id: 'ane', kana: 'あね', written: '姉', meaning: '(my) older sister', note: 'Your own older sister. Someone else\'s: {おねえさん|onēsan|(your) older sister}. Also how shop staff address young women. Flattery is a sales technique.' },
    { id: 'otouto', kana: 'おとうと', written: '弟', meaning: '(my) younger brother', note: 'Younger brother. No polite version is needed for younger siblings: Japan decided they are fine as they are.' },
    { id: 'imouto', kana: 'いもうと', written: '妹', meaning: '(my) younger sister', note: 'Younger sister. Same deal: one word, no fuss. Being younger has its perks.' },
    { id: 'kodomo', kana: 'こども', written: '子供', meaning: 'child; children', note: 'Child, or children: Japanese rarely marks plurals. You met it in hiragana. It has grown up a little since.' },
  ]))

const people = lesson('u6-people', 'grammar', 'Counting people: ひとり, ふたり, 〜にん',
  'People are counted with their own counter. One and two are irregular, then it is number + にん. Japan has a counter for nearly everything; this is the first one.',
  [
    ...words('u6-people', 'counter', [
      { id: 'hitori', kana: 'ひとり', written: '一人', meaning: '1 person', cue: '1 person', note: 'One person. Irregular: not いちにん. Also means "alone": {ひとりで|hitori de|by oneself}.' },
      { id: 'futari', kana: 'ふたり', written: '二人', meaning: '2 people', cue: '2 people', note: 'Two people. Also irregular. "The two of them", "a couple". After this it goes regular.' },
      { id: 'sannin', kana: 'さんにん', written: '三人', meaning: '3 people', cue: '3 people', note: 'さん + にん. Regular from here: number + にん.' },
      { id: 'yonin', kana: 'よにん', written: '四人', meaning: '4 people', cue: '4 people', note: 'Careful: *よにん*, not よんにん. Four keeps finding new ways to annoy you.' },
      { id: 'nannin', kana: 'なんにん', written: '何人', tts: 'なんにん', meaning: 'how many people?', note: 'How many people? Careful: {なにじん|nanijin|what nationality?} is written the same, {何人|nannin / nanijin|how many people / what nationality}, and means something else.' },
    ]),
    ...sentences('u6-people', [
      { parts: [['かぞく', 'family', '家族'], WA, ['よにん', '4 people', '四人'], DESU], en: 'There are four people in my family.', note: '"My family is four people." The usual way to give your family size.' },
      { parts: [['あに', 'older brother', '兄'], GA, ['ひとり', '1 person', '一人'], IMASU], en: 'I have one older brother.', note: 'Counter goes right before the verb: "older brother が, one, there is". No "I have": in Japanese, siblings simply exist.' },
      { parts: [['いもうと', 'younger sister', '妹'], GA, ['ふたり', '2 people', '二人'], IMASU], en: 'I have two younger sisters.' },
      { parts: [['がっこう', 'school', '学校'], PLACE_NI, ['がくせい', 'students', '学生'], GA, ['なんにん', 'how many people', '何人'], IMASU, KA], en: 'How many students are there at the school?' },
    ]),
  ],
  {
    pattern: [{ jp: 'person が', gloss: 'who' }, { jp: 'ふたり', gloss: 'how many' }, { jp: 'います', gloss: 'there are' }],
    points: [
      '*ひとり* (1) and *ふたり* (2) are irregular; then number + にん: さんにん, *よにん* (4), ごにん…',
      'The count goes right before the verb: {いもうとが ふたり います|imōto ga futari imasu|I have two younger sisters}.',
      'Family size: {かぞくは よにんです|kazoku wa yonin desu|there are four of us}.',
    ],
  })

const kanji = kanjiFor('u6-kanji')
const kanjiLesson = lesson('u6-kanji', 'kanji', 'Kanji: up, down, inside, front, father, mother',
  'Four position kanji you use every day, and the two most important people you will describe. {上|ue|above} and {下|shita|below} are the friendliest kanji since {一 二 三|ichi ni san|one, two, three}.',
  [
    kanji('上', 'up; above', [{ kana: 'うえ', where: 'on its own: on top, above' }],
      [{ written: '上', kana: 'うえ', meaning: 'on top; above' }],
      'A line on the ground with a mark pointing up from it. Above. If only all kanji were this honest.'),
    kanji('下', 'down; below', [{ kana: 'した', where: 'on its own: under, below' }],
      [{ written: '下', kana: 'した', meaning: 'under; below' }],
      'The same idea flipped: a line with a mark hanging down beneath it. Below. Pairs with {上|ue|above}.'),
    kanji('中', 'inside; middle', [{ kana: 'なか', where: 'on its own: inside' }, { kana: 'ちゅう', where: 'in {中国|chūgoku|China}' }],
      [{ written: '中', kana: 'なか', meaning: 'inside' }, { written: '中国', kana: 'ちゅうごく', meaning: 'China ("middle country")' }],
      'A box with a line straight through the middle. Inside, centre, middle. China is the "middle country".'),
    kanji('前', 'front; before', [{ kana: 'まえ', where: 'on its own: in front, before' }],
      [{ written: '前', kana: 'まえ', meaning: 'in front; before' }],
      'A boat with a knife ({刀|katana|sword, knife}) cutting forward through the water. Moving to the front.'),
    kanji('父', 'father', [{ kana: 'ちち', where: 'on its own: (my) father' }],
      [{ written: '父', kana: 'ちち', meaning: '(my) father' }],
      'Two crossed sticks with two marks on top: a dad waving his arms about something you did. Accurate.'),
    kanji('母', 'mother', [{ kana: 'はは', where: 'on its own: (my) mother' }],
      [{ written: '母', kana: 'はは', meaning: '(my) mother' }],
      'A woman ({女|onna|woman}) drawn with two dots: a mother. The dots are traditionally said to be the breasts. Kanji were not designed by committee.'),
  ])

const cat = lesson('u6-cat', 'grammar', 'Put it together: where is the cat?',
  'A search for a cat. Positions, います, and a cat that is never where you think. Everyone who has owned a cat has had this conversation.',
  sentences('u6-cat', [
    { parts: [['たなかさん、', 'Tanaka-san,', '田中さん、', 'Tanaka-san'], NEKO, WA, ['どこ', 'where'], PLACE_NI, IMASU, KA], en: 'Tanaka-san, where is the cat?' },
    { parts: [TSUKUE, NO, SHITA, PLACE_NI, IMASU], en: 'It\'s under the desk.' },
    { parts: [['いいえ、', 'no,'], ['いません', 'isn\'t (there)']], en: 'No, it isn\'t there.' },
    { parts: [['じゃあ、', 'well then,'], REIZOUKO, NO, MAE, PLACE_NI, IMASU], en: 'Well then, it\'s in front of the fridge.', note: 'Where every cat is, eventually. Usually staring at you.' },
  ]),
  {
    pattern: [{ jp: '〜は どこに いますか', gloss: 'where is …?' }, { jp: 'place の position に います', gloss: 'it\'s under / on / in front of …' }],
    points: [
      'Ask where with {ねこは どこに いますか|neko wa doko ni imasu ka|where is the cat?}. For things: {かぎは どこに ありますか|kagi wa doko ni arimasu ka|where are the keys?}.',
      'Answer with place の position に います / あります. You can drop the cat: everyone knows who you mean.',
      'Not there: {いません|imasen|isn\'t there (living)} or {ありません|arimasen|isn\'t there (thing)}.',
    ],
    dialogue: [['Maria', 's:u6-cat-1'], ['Tanaka', 's:u6-cat-2'], ['Maria', 's:u6-cat-3'], ['Tanaka', 's:u6-cat-4'], ['Maria', 'w:soudesuka']],
  })

export const UNIT6: Unit = {
  id: 'u6',
  level: 'basic',
  n: 6,
  title: 'Existence & places',
  canDo: 'say what is where, who is there, and talk about your family',
  jp: '場所',
  romaji: 'basho',
  meaning: 'place, location',
  blurb: 'あります and います, the particle が, position words (on, under, inside, in front…), furniture, family words (yours and theirs), counting people, and six kanji: 上 下 中 前 父 母.',
  lessons: [position, room, aru, iru, family, people, kanjiLesson, cat],
  test: { size: 20, pass: 0.8 },
}
