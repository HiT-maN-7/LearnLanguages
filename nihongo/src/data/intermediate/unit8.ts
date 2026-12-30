import { KA, kanjiFor, lessonsFor, MARIA, NI, or, sentences, swap, TANAKA, WA, WATASHI, WO, words, type P } from '../basic/build'
import type { Unit } from '../basic/types'

const lesson = lessonsFor('i8')

// Unit 8 parts.
const GA: P = ['が', 'subject']
const FROM: P = ['に', 'from']
const KARA: P = ['から', 'from']
const MADE: P = ['まで', 'as far as']
const TOKI: P = ['とき、', 'when', undefined, 'toki']
const HAHA: P = ['はは', '(my) mother', '母']
const CHICHI: P = ['ちち', '(my) father', '父']
const ANI: P = ['あに', '(my) older brother', '兄']
const IMOUTO: P = ['いもうと', '(my) younger sister', '妹']
const TOMODACHI: P = ['ともだち', 'friend', '友達']
const HON: P = ['ほん', 'book', '本']
const HANA: P = ['はな', 'flowers', '花']
const KASA: P = ['かさ', 'umbrella', '傘']
const TOKEI: P = ['とけい', 'watch', '時計']
const NIHONGO: P = ['にほんご', 'Japanese', '日本語']
const KONO: P = ['この', 'this']
const NANI: P = ['なに', 'what', '何']
const DARE: P = ['だれ', 'who', '誰']
const UCHI: P = ['うち', 'home']
const AGEMASHITA: P = ['あげました', 'gave']
const AGEMASU: P = ['あげます', 'give']
const MORAIMASHITA: P = ['もらいました', 'received']
const KUREMASHITA: P = ['くれました', 'gave (me)']
const OTANJOUBI: P = ['おたんじょうび', 'birthday (polite)', 'お誕生日']

// ---------- Intermediate Unit 8: giving and receiving ----------

const gifts = lesson('i8-gifts', 'vocab', 'Presents, letters and flowers',
  'The last unit of Intermediate is about giving things away. Fitting. First, the things: presents, letters, flowers, and the day you get most of them.',
  [
    ...words('i8-gifts', 'thing', [
      { id: 'purezento', kana: 'プレゼント', meaning: 'present, gift', note: 'From English "present". A birthday present, a Christmas present. Not a souvenir from a trip: that is {おみやげ|omiyage|souvenir}, which you already know.' },
      { id: 'tegami', kana: 'てがみ', written: '手紙', meaning: 'letter (mail)', note: 'A letter, the paper kind. Literally "hand paper": both kanji are in this unit. {てがみを かきます|tegami o kakimasu|I write a letter}.' },
      { id: 'hana', kana: 'はな', written: '花', meaning: 'flower', note: 'Flower, or flowers: Japanese does not care how many. Same sound as {鼻|hana|nose}, so give flowers, not noses. Kanji {花|hana|flower} later in this unit.' },
      { id: 'mono', kana: 'もの', written: '物', meaning: 'thing, object', note: 'A thing you can touch. It hides inside words you know: {かいもの|kaimono|shopping} is "buying things". {いい もの|ii mono|something nice} is what everyone hopes is in the box.' },
    ]),
    ...words('i8-gifts', 'event', [
      { id: 'tanjoubi', kana: 'たんじょうび', written: '誕生日', meaning: 'birthday', note: 'Birthday. Talking about someone else\'s, add お: {おたんじょうび|otanjōbi|(your) birthday}. Note the small ょ: たん・じょう・び.' },
    ]),
    ...words('i8-gifts', 'greeting', [
      { id: 'omedetou', kana: 'おめでとうございます', romaji: 'omedetou gozaimasu', alt: ['omedeto gozaimasu'], meaning: 'congratulations', note: 'Congratulations. {おたんじょうび おめでとうございます|otanjōbi omedetō gozaimasu|happy birthday}. With friends, drop the ございます, exactly like ありがとう.' },
    ]),
  ])

const ageru = lesson('i8-ageru', 'grammar', 'あげます: giving to someone else',
  'Japanese has three verbs for "give", and which one you use depends on *who gets it*. The first is the easy one: あげます, giving outward, away from you.',
  [
    ...words('i8-ageru', 'giving', [
      { id: 'agemasu', kana: 'あげます', meaning: 'give to someone else', note: 'Give, outward: from me to someone else, or between two other people. Plain form {あげる|ageru|give}. The receiver takes に: {ははに あげます|haha ni agemasu|I give it to my mother}.' },
    ]),
    ...sentences('i8-ageru', [
      { parts: [WATASHI, WA, HAHA, NI, HANA, WO, AGEMASHITA], en: 'I gave my mother flowers.', orders: [swap(7, [2, 3], [4, 5])], note: 'Giver は, receiver に, thing を. Mothers like this sentence.' },
      { parts: [MARIA, WA, TANAKA, NI, ['プレゼント', 'present'], WO, AGEMASHITA], en: 'Maria gave Tanaka-san a present.', orders: [swap(7, [2, 3], [4, 5])], note: 'Two other people: still あげる. You are not involved, so the gift goes "outward".' },
      { parts: [TANAKA, WA, ['ねこ', 'cat', '猫'], NI, ['さかな', 'fish', '魚'], WO, AGEMASHITA], en: 'Tanaka-san gave the cat some fish.', orders: [swap(7, [2, 3], [4, 5])], note: 'Animals and plants get あげる too. The cat accepted. Cats always accept.' },
      { parts: [TOMODACHI, NI, NANI, WO, AGEMASU, KA], en: 'What will you give your friend?', orders: [swap(6, [0, 1], [2, 3])] },
      { parts: [['あした', 'tomorrow', '明日'], IMOUTO, NI, KONO, HON, WO, AGEMASU], en: 'I\'ll give my younger sister this book tomorrow.', orders: [swap(7, [1, 2], [3, 5])], note: 'You give to your own family with あげる as well: the arrow still leaves you.' },
    ]),
  ],
  {
    pattern: [{ jp: 'A は', gloss: 'giver' }, { jp: 'B に', gloss: 'receiver' }, { jp: 'X を', gloss: 'thing' }, { jp: 'あげます', gloss: 'give (outward)' }],
    points: [
      '*A は B に X を あげます* = A gives X to B. The receiver takes *に*, the thing takes を.',
      'Use あげる when the gift moves *away from you*: {わたしは ははに あげました|watashi wa haha ni agemashita|I gave it to my mother}, or between two other people: {マリアさんは たなかさんに あげました|Maria-san wa Tanaka-san ni agemashita|Maria gave it to Tanaka}.',
      'The one thing you can never do with あげる: give *to me*. {わたしに あげました|watashi ni agemashita|gave it to me (wrong)} is wrong. That job belongs to くれる, two lessons from now.',
    ],
  })

const morau = lesson('i8-morau', 'grammar', 'もらいます: receiving',
  'Same event, other end of it. With もらいます the *receiver* is the star of the sentence, and the giver gets に or から.',
  [
    ...words('i8-morau', 'giving', [
      { id: 'moraimasu', kana: 'もらいます', meaning: 'receive, get', note: 'Receive, get (from someone). Plain form {もらう|morau|receive}. The giver takes に or から: {ともだちに もらいました|tomodachi ni moraimashita|I got it from a friend}.' },
    ]),
    ...sentences('i8-morau', [
      { parts: [WATASHI, WA, TOMODACHI, or(FROM, 'から'), HANA, WO, MORAIMASHITA], en: 'I got flowers from a friend.', orders: [swap(7, [2, 3], [4, 5])], note: 'Here に means "from". Yes, the same に that means "to" with あげる. The verb tells you which way it points.' },
      { parts: [MARIA, WA, TANAKA, or(FROM, 'から'), ['てがみ', 'letter', '手紙'], WO, MORAIMASHITA], en: 'Maria got a letter from Tanaka-san.', orders: [swap(7, [2, 3], [4, 5])] },
      { parts: [['たんじょうび', 'birthday', '誕生日'], ['に', 'on'], CHICHI, or(KARA, 'に'), TOKEI, WO, MORAIMASHITA], en: 'On my birthday, I got a watch from my father.', orders: [swap(7, [0, 1], [2, 3]), swap(7, [2, 3], [4, 5])], note: 'から instead of に here, to avoid two に in a row. Both are correct.' },
      { parts: [DARE, or(FROM, 'から'), ['その', 'that'], KASA, WO, MORAIMASHITA, KA], en: 'Who did you get that umbrella from?', orders: [swap(7, [0, 1], [2, 4])] },
      { parts: [IMOUTO, WA, ['せんせい', 'teacher', '先生'], or(FROM, 'から'), HON, WO, MORAIMASHITA], en: 'My younger sister got a book from her teacher.', orders: [swap(7, [2, 3], [4, 5])] },
    ]),
  ],
  {
    pattern: [{ jp: 'B は', gloss: 'receiver' }, { jp: 'A に / から', gloss: 'giver' }, { jp: 'X を', gloss: 'thing' }, { jp: 'もらいます', gloss: 'receive' }],
    points: [
      '*B は A に X を もらいます* = B gets X from A. The giver takes *に* or *から*: both are fine.',
      'Flip an あげる sentence and you get a もらう sentence: {マリアさんは たなかさんに あげました|Maria-san wa Tanaka-san ni agemashita|Maria gave it to Tanaka} = {たなかさんは マリアさんに もらいました|Tanaka-san wa Maria-san ni moraimashita|Tanaka got it from Maria}.',
      'With もらう, に means "from", not "to". Read to the end of the sentence before you decide which way the gift went. Japanese saves the verb for last on purpose.',
    ],
  })

const kureru = lesson('i8-kureru', 'grammar', 'くれます: someone gives to me',
  'The tricky one. When something comes *to you*, or to your family, あげる is wrong: you need くれる. English has one "give". Japanese has a direction.',
  [
    ...words('i8-kureru', 'giving', [
      { id: 'kuremasu', kana: 'くれます', meaning: 'give to me (or my family)', note: 'Give, inward: someone gives to me, or to someone on my side (my family, close friends). Plain form {くれる|kureru|give (to me)}. The giver is the subject, often with が.' },
    ]),
    ...sentences('i8-kureru', [
      { parts: [TOMODACHI, or(GA, 'は'), WATASHI, NI, HANA, WO, KUREMASHITA], en: 'A friend gave me flowers.', orders: [swap(7, [2, 3], [4, 5])], note: 'Coming to me: くれました. Compare {ともだちに もらいました|tomodachi ni moraimashita|I got it from a friend}: same event, told from my side.' },
      { parts: [HAHA, or(GA, 'は'), ['てがみ', 'letter', '手紙'], WO, KUREMASHITA], en: 'My mother gave me a letter.', note: 'No わたしに: くれる already means "to me", so it is usually dropped.' },
      { parts: [TANAKA, or(GA, 'は'), IMOUTO, NI, ['プレゼント', 'present'], WO, KUREMASHITA], en: 'Tanaka-san gave my younger sister a present.', orders: [swap(7, [2, 3], [4, 5])], note: 'My sister is on my side, so it is still くれる. Family counts as "me" here.' },
      { parts: [DARE, GA, KONO, TOKEI, WO, KUREMASHITA, KA], en: 'Who gave you this watch?', note: 'Asking about a gift to *you*, the listener: くれる. In a conversation, the person you are talking to is on your side.' },
      { parts: [WATASHI, WA, MARIA, NI, ['おみやげ', 'souvenir', 'お土産'], WO, AGEMASHITA], en: 'I gave Maria a souvenir.', orders: [swap(7, [2, 3], [4, 5])], note: 'The trap sentence. I am the giver, so the gift goes outward: あげました, never くれました.' },
    ]),
  ],
  {
    pattern: [{ jp: 'A が', gloss: 'giver' }, { jp: '(わたしに)', gloss: 'to me' }, { jp: 'X を', gloss: 'thing' }, { jp: 'くれます', gloss: 'give (inward)' }],
    points: [
      'The direction rule: *to me or my side → くれる*. *Away from me, or between others → あげる*. Draw an arrow. If it points at you, it is くれる.',
      '"My side" means you, your family, and in a conversation, the person you are talking to: {いもうとに くれました|imōto ni kuremashita|gave it to my sister}, {だれが くれましたか|dare ga kuremashita ka|who gave it to you?}.',
      'Never {わたしに あげる|watashi ni ageru|give to me (wrong)}, never {わたしが くれる|watashi ga kureru|I give (wrong)}. Sensei has heard both. Sensei is still recovering.',
      '{わたしに|watashi ni|to me} is usually dropped: くれる says it already. And もらう tells the same story from the receiver\'s side.',
    ],
  })

const lend = lesson('i8-lend', 'vocab', 'Lend, borrow, help',
  'Not every gift is forever. Some come back, some are money, and some are just help. Careful with かします and かります: one letter apart, opposite directions.',
  [
    ...words('i8-lend', 'giving', [
      { id: 'kashimasu', kana: 'かします', written: '貸します', meaning: 'lend', note: 'Lend: the thing leaves you, for now. Plain form {かす|kasu|lend}. The borrower takes に: {ともだちに かさを かします|tomodachi ni kasa o kashimasu|I lend my umbrella to a friend}. て-form: かして.' },
      { id: 'karimasu', kana: 'かります', written: '借ります', meaning: 'borrow', note: 'Borrow: the thing comes to you, for now. Plain form {かりる|kariru|borrow}. The lender takes に or から, like もらう. Not {かいます|kaimasu|buy}, not {かえります|kaerimasu|go home}. Japanese loves the か sound.' },
      { id: 'tetsudaimasu', kana: 'てつだいます', written: '手伝います', meaning: 'help', note: 'Help, lend a hand. The person you help takes を: {ははを てつだいます|haha o tetsudaimasu|I help my mother}. て-form: てつだって (い → って).' },
    ]),
    ...words('i8-lend', 'thing', [
      { id: 'okane', kana: 'おかね', written: 'お金', meaning: 'money', note: 'Money, with a polite お that nobody drops. {かね|kane|money} is the same {金|kin|gold, money} as in {きんようび|kin\'yōbi|Friday}. Payday energy.' },
    ]),
  ])

const teageru = lesson('i8-teageru', 'grammar', '〜てあげます, 〜てもらいます: favours',
  'You can give actions, not just things. Put a verb in the て-form, then add あげる or もらう: "do it for someone", "have someone do it for you". Same directions as before.',
  sentences('i8-teageru', [
    { parts: [WATASHI, WA, IMOUTO, NI, HON, WO, ['よんで', 'read', '読んで'], AGEMASHITA], en: 'I read a book to my younger sister.', orders: [swap(8, [2, 3], [4, 5])], note: 'よんで + あげました: I did the reading, she got the favour.' },
    { parts: [TOMODACHI, NI, KASA, WO, ['かして', 'lend', '貸して'], AGEMASHITA], en: 'I lent a friend my umbrella.', orders: [swap(6, [0, 1], [2, 3])], note: 'かします → かして (し → して). Very kind of you. You will get wet.' },
    { parts: [TANAKA, WA, MARIA, NI, NIHONGO, WO, ['おしえて', 'teach', '教えて'], AGEMASHITA], en: 'Tanaka-san taught Maria Japanese.', orders: [swap(8, [2, 3], [4, 5])] },
    { parts: [WATASHI, WA, CHICHI, or(['に', 'by'], 'から'), ['おかね', 'money', 'お金'], WO, ['かして', 'lend', '貸して'], ['もらいました', 'received (the favour)']], en: 'I got my father to lend me some money.', orders: [swap(8, [2, 3], [4, 5])], note: '〜てもらう: I received the favour of lending. The person doing it takes に (から works for "lend" and "teach").' },
    { parts: [WATASHI, WA, ANI, ['に', 'by'], ['えき', 'station', '駅'], or(MADE, 'に', 'へ'), ['きて', 'come', '来て'], ['もらいました', 'received (the favour)']], en: 'I got my older brother to come to the station for me.', orders: [swap(8, [2, 3], [4, 5])], note: 'Here only に for the person: {あにに|ani ni|by my brother}. The station can take まで, に or へ.' },
  ]),
  {
    pattern: [{ jp: '〜て', gloss: 'action' }, { jp: 'あげます', gloss: 'do for others' }, { jp: '〜て', gloss: 'action' }, { jp: 'もらいます', gloss: 'have it done for me' }],
    points: [
      '*〜て あげる* = do something for someone else: {よんで あげる|yonde ageru|read to (them)}, {かして あげる|kashite ageru|lend (them)}.',
      '*〜て もらう* = have someone do something for you, get the favour: {おしえて もらう|oshiete morau|get taught}. The person who does it takes に.',
      'Careful with てあげる to someone\'s face, especially a superior: {もって あげます|motte agemasu|I\'ll carry it for you} can sound like "aren\'t I generous". Polite Japanese just offers. Sensei is always generous, of course.',
    ],
  })

const tekureru = lesson('i8-tekureru', 'grammar', '〜てくれます: kindness coming my way',
  'The inward favour: someone does something for me, or for my side. This is the form for gratitude. Japanese people use it constantly, and you should too.',
  sentences('i8-tekureru', [
    { parts: [MARIA, or(GA, 'は'), KASA, WO, ['かして', 'lend', '貸して'], KUREMASHITA], en: 'Maria lent me an umbrella.', note: 'No わたしに needed: くれる points at me already.' },
    { parts: [CHICHI, or(GA, 'は'), ['えき', 'station', '駅'], or(MADE, 'に', 'へ'), ['きて', 'come', '来て'], KUREMASHITA], en: 'My father came to the station for me.', note: 'A plain {きました|kimashita|came} just reports. きてくれました adds "for me, and I am grateful".' },
    { parts: [TANAKA, or(GA, 'は'), NIHONGO, WO, ['おしえて', 'teach', '教えて'], KUREMASHITA], en: 'Tanaka-san taught me Japanese.' },
    { parts: [ANI, or(GA, 'は'), IMOUTO, NI, HON, WO, ['よんで', 'read', '読んで'], KUREMASHITA], en: 'My older brother read a book to my younger sister.', orders: [swap(8, [2, 3], [4, 5])], note: 'A favour to my sister is a favour to my side: くれる.' },
    { parts: [DARE, GA, ['てつだって', 'help', '手伝って'], KUREMASHITA, KA], en: 'Who helped you?', note: 'てつだいます → てつだって. To the listener, so くれる.' },
  ]),
  {
    pattern: [{ jp: 'A が', gloss: 'kind person' }, { jp: '〜て', gloss: 'action' }, { jp: 'くれます', gloss: 'for me' }],
    points: [
      '*〜て くれる* = someone does something for me or my side: {かして くれました|kashite kuremashita|(they) lent it to me}.',
      'Compare: {たなかさんが おしえてくれました|Tanaka-san ga oshiete kuremashita|Tanaka taught me} and {たなかさんに おしえてもらいました|Tanaka-san ni oshiete moraimashita|I got Tanaka to teach me}. Same favour, different star: the giver with くれる, me with もらう.',
      'Leaving it out is not wrong grammar, but {きました|kimashita|came} instead of {きてくれました|kite kuremashita|came for me} sounds cold. Gratitude is built into the verb.',
    ],
  })

const toki = lesson('i8-toki', 'grammar', '〜とき: when',
  'とき means "time", and after almost anything it means "when". Verbs, adjectives, nouns: each joins the way it would join a noun. You know all of these joins already.',
  sentences('i8-toki', [
    { parts: [['ひまな', 'free (not busy)', '暇な', 'hima na'], TOKI, HON, WO, ['よみます', 'read', '読みます']], en: 'When I\'m free, I read books.', note: 'な-adjective + *な* + とき, just like {しずかな へや|shizuka na heya|a quiet room}.' },
    { parts: [['こども', 'child', '子供'], ['の', 'of'], TOKI, ['いぬ', 'dogs', '犬'], or(GA, 'は'), ['すきでした', 'liked', '好きでした', 'suki deshita']], en: 'When I was a child, I liked dogs.', note: 'Noun + *の* + とき. Tense comes from the end of the sentence: すきでした makes it the past.' },
    { parts: [['さむい', 'cold', '寒い'], TOKI, ['コーヒー', 'coffee'], WO, ['のみます', 'drink', '飲みます']], en: 'When it\'s cold, I drink coffee.', note: 'い-adjective + とき, nothing in between.' },
    { parts: [['おかね', 'money', 'お金'], GA, ['ない', "there isn't"], TOKI, ANI, or(FROM, 'から'), ['かります', 'borrow', '借ります']], en: 'When I have no money, I borrow from my older brother.', note: 'Plain verbs go straight in: {ない|nai|there isn\'t} + とき. Your brother has heard this sentence before.' },
    { parts: [UCHI, or(NI, 'へ'), ['かえる', 'go home', '帰る'], TOKI, HANA, WO, ['かいました', 'bought', '買いました']], en: 'I bought flowers on my way home.', note: 'Dictionary form + とき: *before* it is done. You were not home yet when you bought them.' },
    { parts: [UCHI, or(NI, 'へ'), ['かえった', 'went home', '帰った'], TOKI, HAHA, NI, HANA, WO, AGEMASHITA], en: 'When I got home, I gave my mother the flowers.', orders: [swap(9, [4, 5], [6, 7])], note: 'た-form + とき: *after* it is done. You were home. The flowers made it.' },
  ]),
  {
    pattern: [{ jp: 'のむ / さむい', gloss: 'plain verb, い-adj' }, { jp: 'ひまな / こどもの', gloss: 'な-adj + な, noun + の' }, { jp: 'とき、', gloss: 'when' }],
    points: [
      '*Plain verb + とき*: {ひまが ない とき|hima ga nai toki|when I have no free time}. *い-adjective + とき*: {さむい とき|samui toki|when it\'s cold}.',
      '*な-adjective + な + とき*: {ひまな とき|hima na toki|when I\'m free}. *Noun + の + とき*: {こどもの とき|kodomo no toki|when I was a child}.',
      'Dictionary form or た-form? {かえる とき|kaeru toki|when going home} = on the way, not there yet. {かえった とき|kaetta toki|when I got home} = already there. Ask yourself: had it happened yet?',
      'The tense of the whole sentence comes from the last verb, as usual.',
    ],
  })

const kanji = kanjiFor('i8-kanji')
const kanjiLesson = lesson('i8-kanji', 'kanji', 'Kanji: hand, paper, flower, thing, lend, borrow',
  'Six kanji for things that change hands. Two of them make a word you just learned: {手|te|hand} + {紙|kami|paper} = {手紙|tegami|letter}. A letter is hand-paper. Sometimes kanji are kind.',
  [
    kanji('手', 'hand', [{ kana: 'て', where: 'in {手紙|tegami|letter} and {手伝います|tetsudaimasu|help}' }, { kana: 'ず', where: 'in {上手|jōzu|good at}' }],
      [{ written: '手紙', kana: 'てがみ', meaning: 'letter' }, { written: '手伝います', kana: 'てつだいます', meaning: 'help' }, { written: '上手', kana: 'じょうず', meaning: 'good at, skilled' }],
      'A hand: the bent stroke is the wrist and arm, the lines across are fingers. Being {上手|jōzu|good at} something is having your hand "on top". {下手|heta|bad at}: hand underneath. Sensei\'s hand is always on top.'),
    kanji('紙', 'paper', [{ kana: 'がみ', where: 'in {手紙|tegami|letter}' }],
      [{ written: '手紙', kana: 'てがみ', meaning: 'letter' }],
      'On the left, thread ({糸|ito|thread}): old paper was made from fibres. On its own the kanji reads かみ, paper. After {手|te|hand} the か softens to が: てがみ.'),
    kanji('花', 'flower', [{ kana: 'はな', where: 'in {花|hana|flower}' }],
      [{ written: '花', kana: 'はな', meaning: 'flower' }],
      'Grass on top (the little crown is the grass radical), and below it a person changing, {化|ka|change}. A plant that changes into something beautiful: a flower.'),
    kanji('物', 'thing', [{ kana: 'もの', where: 'in {物|mono|thing} and {買い物|kaimono|shopping}' }],
      [{ written: '物', kana: 'もの', meaning: 'thing, object' }, { written: '買い物', kana: 'かいもの', meaning: 'shopping' }],
      'On the left, a cow ({牛|ushi|cow}). In the old days, a cow was the most valuable thing you could own. Now it is a phone. Same idea.'),
    kanji('貸', 'lend', [{ kana: 'か', where: 'in {貸します|kashimasu|lend}' }],
      [{ written: '貸します', kana: 'かします', meaning: 'lend' }],
      'At the bottom, a shell ({貝|kai|shellfish}): money, as in {買|ka|buy}. On top, {代|dai|replace}. Money that goes out and is replaced later: a loan. In theory.'),
    kanji('借', 'borrow', [{ kana: 'か', where: 'in {借ります|karimasu|borrow}' }],
      [{ written: '借ります', kana: 'かります', meaning: 'borrow' }],
      'A person ({亻|hito|person}) on the left, and on the right {昔|mukashi|long ago}. A person with something from long ago that they still have not given back. You know who you are.'),
  ])

// ---------- N4 vocabulary: family, people, animals, food, home, clothes ----------

const famPolite = lesson('i8-v1', 'vocab', 'Words: family, yours and theirs',
  'In Basic you learned your own family, said humbly. Now the polite words for everybody else\'s family, which are also what you call your own family to their faces. Japanese families are complicated. All families are.',
  words('i8-v1', 'family', [
    { id: 'otousan', kana: 'おとうさん', written: 'お父さん', meaning: 'Dad; someone\'s father', note: 'Someone else\'s father: {たなかさんの おとうさん|Tanaka-san no otōsan|Tanaka\'s father}. Also what you call your own dad to his face. Talking to outsiders, he is {ちち|chichi|(my) father}.' },
    { id: 'okaasan', kana: 'おかあさん', written: 'お母さん', meaning: 'Mom; someone\'s mother', note: 'Someone else\'s mother, and your own when you talk *to* her. To outsiders she becomes {はは|haha|(my) mother}. Same woman, two titles.' },
    { id: 'oniisan', kana: 'おにいさん', written: 'お兄さん', meaning: 'someone\'s older brother', note: 'Someone else\'s older brother, or yours when you call him. Long い: お・に・い・さん. Your own, to outsiders: {あに|ani|(my) older brother}.' },
    { id: 'oneesan', kana: 'おねえさん', written: 'お姉さん', meaning: 'someone\'s older sister', note: 'Someone else\'s older sister, or yours at home. Long え: お・ね・え・さん. Your own, to outsiders: {あね|ane|(my) older sister}.' },
    { id: 'ryoushin', kana: 'りょうしん', written: '両親', meaning: 'parents', note: 'Both parents, mother and father together: {りょうしんは げんきです|ryōshin wa genki desu|my parents are well}. Someone else\'s get a ご: {ごりょうしん|go-ryōshin|(your) parents}.' },
    { id: 'oya', kana: 'おや', written: '親', meaning: 'parent', note: 'A parent, or parents in general. Sounds a bit blunt for your own two: {りょうしん|ryōshin|parents} sounds more grown up. Asking them for money sounds the same either way.' },
    { id: 'kyoudai', kana: 'きょうだい', written: '兄弟', meaning: 'brothers and sisters, siblings', note: 'Siblings, any mix: {きょうだいが いますか|kyōdai ga imasu ka|do you have any brothers or sisters?}. The kanji say "older brother + younger brother". The sisters were not consulted.' },
    { id: 'sofu', kana: 'そふ', written: '祖父', meaning: '(my) grandfather', note: 'Your own grandfather, said to others, like {ちち|chichi|(my) father}. Someone else\'s is {おじいさん|ojīsan|grandpa}.' },
    { id: 'sobo', kana: 'そぼ', written: '祖母', meaning: '(my) grandmother', note: 'Your own grandmother, said to others. Someone else\'s: {おばあさん|obāsan|grandma}. そぼ, not そば: そば is noodles. Grandma is not noodles.' },
    { id: 'ojiisan', kana: 'おじいさん', meaning: 'grandpa; old man', note: 'Someone\'s grandfather, your own at home, or any old man. Long い: おじ*い*さん. Drop it and he becomes {おじさん|ojisan|uncle}, thirty years younger.' },
    { id: 'obaasan', kana: 'おばあさん', meaning: 'grandma; old woman', note: 'Grandmother, or any elderly woman. Long あ: おば*あ*さん. With a short あ she is {おばさん|obasan|aunt}, which she may prefer.' },
  ]))

const famMarried = lesson('i8-v2', 'vocab', 'Words: husbands, wives, children',
  'Married life, in vocabulary. Same rule as before: humble words for your own people, polite ones for everyone else\'s. Get them backwards and you have flattered your own wife and insulted a stranger\'s husband.',
  words('i8-v2', 'family', [
    { id: 'shujin', kana: 'しゅじん', written: '主人', meaning: '(my) husband', note: 'Your own husband, said to others: {しゅじんは かいしゃいんです|shujin wa kaishain desu|my husband is an office worker}. Many younger people say {おっと|otto|husband} instead.' },
    { id: 'goshujin', kana: 'ごしゅじん', written: 'ご主人', meaning: 'someone\'s husband', note: 'Someone else\'s husband: add ご. {ごしゅじんは おげんきですか|go-shujin wa o-genki desu ka|how is your husband?}. Never for your own: that is bragging.' },
    { id: 'tsuma', kana: 'つま', written: '妻', meaning: '(my) wife', note: 'Your own wife, said to others. Short, plain, safe.' },
    { id: 'okusan', kana: 'おくさん', written: '奥さん', meaning: 'someone\'s wife', note: 'Someone else\'s wife: {たなかさんの おくさん|Tanaka-san no okusan|Tanaka\'s wife}. Literally "the person at the back of the house". Japan is working on it.' },
    { id: 'musuko', kana: 'むすこ', written: '息子', meaning: 'son', note: 'Son. For someone else\'s, add さん: {むすこさん|musuko-san|(your) son}.' },
    { id: 'musume', kana: 'むすめ', written: '娘', meaning: 'daughter', note: 'Daughter. Someone else\'s: {むすめさん|musume-san|(your) daughter}. Same trick: add さん, gain respect.' },
    { id: 'ojisan', kana: 'おじさん', meaning: 'uncle; middle-aged man', note: 'Uncle, or any man around fifty. Children call strangers this. Men of fifty pretend not to hear.' },
    { id: 'obasan', kana: 'おばさん', meaning: 'aunt; middle-aged woman', note: 'Aunt, or any middle-aged woman. Short あ, unlike {おばあさん|obāsan|grandma}. Mix them up at your peril.' },
    { id: 'itoko', kana: 'いとこ', meaning: 'cousin', note: 'Cousin: male or female, mother\'s side or father\'s. Usually written in kana. One word for all of them. Efficient.' },
  ]))

const people = lesson('i8-v3', 'vocab', 'Words: men, women and everyone',
  'People by age and gender, plus he, she and the boyfriend. Several are two words glued with の: {おんなの ひと|onna no hito|woman} is literally "female person".',
  words('i8-v3', 'person', [
    { id: 'onnanohito', kana: 'おんなのひと', written: '女の人', romaji: 'onna no hito', meaning: 'woman', note: '{おんな|onna|female} + の + {ひと|hito|person}. The everyday, polite way to say woman. おんな on its own sounds rough.' },
    { id: 'otokonohito', kana: 'おとこのひと', written: '男の人', romaji: 'otoko no hito', meaning: 'man', note: '"Male person": {あの おとこのひとは だれですか|ano otoko no hito wa dare desu ka|who is that man?}. Same deal: おとこ alone sounds rough.' },
    { id: 'onnanoko', kana: 'おんなのこ', written: '女の子', romaji: 'onna no ko', meaning: 'girl', note: '"Female child". Also used for young women, who have opinions about it.' },
    { id: 'otokonoko', kana: 'おとこのこ', written: '男の子', romaji: 'otoko no ko', meaning: 'boy', note: '"Male child": {おとこのこが ふたり います|otoko no ko ga futari imasu|I have two boys}. Sensei sends sympathy.' },
    { id: 'otona', kana: 'おとな', written: '大人', meaning: 'adult, grown-up', note: 'Adult. The kanji say "big person", but the reading follows no rule: you just learn it. Every ticket machine has an おとな button.' },
    { id: 'akachan', kana: 'あかちゃん', written: '赤ちゃん', meaning: 'baby', note: 'Baby: literally "little red one", because newborns are red. {あかちゃんが いますか|akachan ga imasu ka|do you have a baby?}.' },
    { id: 'kare', kana: 'かれ', written: '彼', meaning: 'he; him', note: 'He. Japanese prefers to use the person\'s name, so かれ is rarer than English "he". Said with a certain smile, it also means boyfriend.' },
    { id: 'kanojo', kana: 'かのじょ', written: '彼女', meaning: 'she; girlfriend', note: 'She, and very often girlfriend: {かのじょが いますか|kanojo ga imasu ka|do you have a girlfriend?}. Context decides, as always.' },
    { id: 'kareshi', kana: 'かれし', written: '彼氏', meaning: 'boyfriend', note: 'Boyfriend, with no ambiguity at all. {かのじょ|kanojo|she; girlfriend} does double duty, {かれし|kareshi|boyfriend} does not. Romance is unfair.' },
    { id: 'minna', kana: 'みんな', meaning: 'everyone, all', note: 'Everyone, all of them: {みんなで たべましょう|minna de tabemashō|let\'s all eat together}. A politer version, {みなさん|minasan|everyone (polite)}, opens every speech.' },
  ]))

const animals = lesson('i8-v4', 'vocab', 'Words: animals',
  'You already have dogs and cats. Here comes the rest of the farm, and the bugs nobody invited. Remember: animals exist with {います|imasu|there is (people, animals)}, not あります.',
  words('i8-v4', 'animal', [
    { id: 'doubutsu', kana: 'どうぶつ', written: '動物', meaning: 'animal', note: 'Animal: {どうぶつが すきです|dōbutsu ga suki desu|I like animals}. Long う in the first half only: どう・ぶつ.' },
    { id: 'kingyo', kana: 'きんぎょ', written: '金魚', meaning: 'goldfish', note: '"Gold fish", exactly: {きん|kin|gold} + ぎょ, a short reading of {さかな|sakana|fish}. Won at every summer festival, named by every child.' },
    { id: 'petto', kana: 'ペット', meaning: 'pet', note: 'From English "pet". Keeping one uses {かう|kau|keep (an animal)}, which sounds exactly like "buy". Different kanji. Same bill.' },
    { id: 'tori', kana: 'とり', written: '鳥', meaning: 'bird', note: 'Bird. On menus it also means chicken: {やきとり|yakitori|grilled chicken} is "grilled bird".' },
    { id: 'ushi', kana: 'うし', written: '牛', meaning: 'cow', note: 'Cow, bull, cattle: one word for the lot. On a plate it changes its name to {ぎゅうにく|gyūniku|beef}.' },
    { id: 'uma', kana: 'うま', written: '馬', meaning: 'horse', note: 'Horse. Short and easy. Not {うみ|umi|sea}, unless your horse swims.' },
    { id: 'buta', kana: 'ぶた', written: '豚', meaning: 'pig', note: 'Pig. Also an insult, so keep it for actual pigs. Its meat is {ぶたにく|butaniku|pork}.' },
    { id: 'mushi', kana: 'むし', written: '虫', meaning: 'insect, bug', note: 'Any bug: insect, worm, spider. Japanese children catch them in summer for fun. Sensei prefers them far away.' },
  ]))

const meat = lesson('i8-v5', 'vocab', 'Words: meat, eggs and fruit',
  'You know {にく|niku|meat}, but which meat? Japanese names it after the animal, which is honest of it. Plus eggs, fruit, and the things on every table.',
  words('i8-v5', 'food', [
    { id: 'gyuuniku', kana: 'ぎゅうにく', written: '牛肉', meaning: 'beef', note: '"Cow meat": the cow reads ぎゅう here, not {うし|ushi|cow}. Small ゅ and a long う: ぎゅう・にく.' },
    { id: 'butaniku', kana: 'ぶたにく', written: '豚肉', meaning: 'pork', note: '"Pig meat": {ぶた|buta|pig} + {にく|niku|meat}. Exactly what it says.' },
    { id: 'toriniku', kana: 'とりにく', written: '鶏肉', meaning: 'chicken (meat)', note: '"Bird meat", meaning chicken. The live bird is {にわとり|niwatori|chicken (bird)}. On the plate it is とりにく.' },
    { id: 'tamago', kana: 'たまご', written: '卵', meaning: 'egg', note: 'Egg, usually a hen\'s. Raw egg on hot rice is a classic breakfast. Sensei recommends it. Sensei is serious.' },
    { id: 'kudamono', kana: 'くだもの', written: '果物', meaning: 'fruit', note: 'Fruit, in general. Fruit in Japan is a luxury: a perfect melon can cost more than dinner for four.' },
    { id: 'ringo', kana: 'りんご', meaning: 'apple', note: 'Apple. Usually written in kana. The famous ones come from Aomori, in the cold north.' },
    { id: 'satou', kana: 'さとう', written: '砂糖', meaning: 'sugar', note: 'Sugar. Same sound as the most common family name in Japan, {さとう|Satō|Sato (family name)}. Do not ask Sato-san to pass himself.' },
    { id: 'shio', kana: 'しお', written: '塩', meaning: 'salt', note: 'Salt. Short and sharp, like the taste.' },
    { id: 'shouyu', kana: 'しょうゆ', meaning: 'soy sauce', note: 'Soy sauce, often written in kana. Small ょ: しょう・ゆ. On sushi, dip the fish side, not the rice. Sensei is watching.' },
    { id: 'aji', kana: 'あじ', written: '味', meaning: 'taste, flavour', note: 'Taste, flavour: {あじは どうですか|aji wa dō desu ka|how does it taste?}. The question every cook is secretly waiting for.' },
  ]))

const meals = lesson('i8-v6', 'vocab', 'Words: meals and drinks',
  'Three meals a day, all built on {ごはん|gohan|rice; a meal}, a few drinks, and the two phrases you must say at every Japanese table.',
  [
    ...words('i8-v6', 'food', [
      { id: 'asagohan', kana: 'あさごはん', written: '朝ご飯', meaning: 'breakfast', note: '{あさ|asa|morning} + {ごはん|gohan|meal}. Morning rice, even when it is toast.' },
      { id: 'hirugohan', kana: 'ひるごはん', written: '昼ご飯', meaning: 'lunch', note: '{ひる|hiru|noon} + ごはん. Lunch. ランチ is common too, especially when it is fancy.' },
      { id: 'bangohan', kana: 'ばんごはん', written: '晩ご飯', meaning: 'dinner', note: '{ばん|ban|evening} + ごはん: {ばんごはんは なんですか|bangohan wa nan desu ka|what\'s for dinner?}. The most important question of the day.' },
      { id: 'shokuji', kana: 'しょくじ', written: '食事', meaning: 'meal, eating (formal)', note: 'A meal, a bit more formal than ごはん. {しょくじに いきませんか|shokuji ni ikimasen ka|shall we go for a meal?}: the classic invitation.' },
      { id: 'obentou', kana: 'おべんとう', written: 'お弁当', meaning: 'boxed lunch, bento', note: 'A packed lunch in a box. Without the お it is still fine: {べんとう|bentō|boxed lunch}. Convenience stores sell them by the thousand.' },
      { id: 'gyuunyuu', kana: 'ぎゅうにゅう', written: '牛乳', meaning: 'milk', note: '"Cow milk": ぎゅう・にゅう, two small ゅ and two long う. ミルク also exists, mostly in coffee.' },
      { id: 'koucha', kana: 'こうちゃ', written: '紅茶', meaning: 'black tea', note: 'Black tea, the English kind. Literally "red tea". Plain {おちゃ|ocha|tea} means green tea.' },
      { id: 'juusu', kana: 'ジュース', meaning: 'juice', note: 'Juice, and in everyday Japanese most sweet soft drinks too. Long う: ジュー・ス.' },
      { id: 'osake', kana: 'おさけ', written: 'お酒', meaning: 'alcohol; sake', note: 'Japanese rice wine, and alcohol in general. In Japan, drinking starts legally at twenty. Sensei started at twenty. Exactly.' },
    ]),
    ...words('i8-v6', 'greeting', [
      { id: 'itadakimasu', kana: 'いただきます', meaning: 'let\'s eat (said before eating)', note: 'Said before eating, hands together. It thanks everyone, and everything, that made the meal. Eating without it is like starting before the host sits down.' },
      { id: 'gochisousama', kana: 'ごちそうさまでした', romaji: 'gochisousama deshita', meaning: 'thanks for the meal (said after eating)', note: 'Said after eating, to the cook or the restaurant. With friends, just {ごちそうさま|gochisōsama|thanks for the meal}. Say it to Sensei after Sensei pays.' },
    ]),
  ])

const house = lesson('i8-v7', 'vocab', 'Words: around the house',
  'A tour of a Japanese home, from the door where the shoes come off to the bath you get into *after* washing.',
  [
    ...words('i8-v7', 'place', [
      { id: 'ie', kana: 'いえ', written: '家', meaning: 'house', note: 'House, the building: {あたらしい いえ|atarashii ie|a new house}. {うち|uchi|home; house} is warmer and more personal. Not {いいえ|iie|no}: one い less, and it is a house.' },
    ]),
    ...words('i8-v7', 'furniture', [
      { id: 'genkan', kana: 'げんかん', written: '玄関', meaning: 'entrance hall (of a home)', note: 'The entrance hall, a step below the rest of the house, where shoes come off. Wear shoes past it and Sensei faints.' },
      { id: 'daidokoro', kana: 'だいどころ', written: '台所', meaning: 'kitchen', note: 'Kitchen. キッチン is common too. Its first kanji is in this unit: {台|dai|stand}, the counter where food gets made.' },
      { id: 'ofuro', kana: 'おふろ', written: 'お風呂', meaning: 'bath', note: 'The bath. {おふろに はいる|ofuro ni hairu|take a bath}: you *enter* it. Wash first, outside the tub, then soak.' },
      { id: 'futon', kana: 'ふとん', written: '布団', meaning: 'futon (bedding)', note: 'Bedding laid out on the floor at night and folded away in the morning. The English "futon" is a sofa. The Japanese one is not.' },
      { id: 'tatami', kana: 'たたみ', meaning: 'tatami mat', note: 'Woven straw floor mats. Rooms are measured in them: a six-mat room is small, and that is normal. Socks only, please.' },
      { id: 'niwa', kana: 'にわ', written: '庭', meaning: 'garden, yard', note: 'Garden or yard. In a city it may be three plants and a stone. Still a にわ.' },
      { id: 'hondana', kana: 'ほんだな', written: '本棚', meaning: 'bookshelf', note: '{ほん|hon|book} + たな (shelf). The た softens to だ: ほん・だな.' },
      { id: 'kaaten', kana: 'カーテン', meaning: 'curtain', note: 'From English "curtain". Long あ: カー・テン. Japanese curtains are mostly there to stop the neighbours staring back.' },
    ]),
  ])

const kitchen = lesson('i8-v8', 'vocab', 'Words: in the kitchen',
  'Bowls, plates, chopsticks, a kettle\'s worth of hot water and two ways to cook. Then someone has to take out the rubbish. Learn the word before your roommate does.',
  [
    ...words('i8-v8', 'thing', [
      { id: 'chawan', kana: 'ちゃわん', written: '茶碗', meaning: 'rice bowl', note: 'Rice bowl, even though the kanji say "tea bowl". Everyone in a family often has their own. Do not use Dad\'s.' },
      { id: 'sara', kana: 'さら', written: '皿', meaning: 'plate, dish', note: 'Plate, dish. Often politely {おさら|osara|plate}. A pile of them in the sink is called "your turn".' },
      { id: 'hashi-chopsticks', kana: 'はし', written: '箸', meaning: 'chopsticks', note: 'Chopsticks, often {おはし|ohashi|chopsticks}. Never stand them upright in rice: that is for funerals.' },
      { id: 'koppu', kana: 'コップ', meaning: 'glass, cup', note: 'A glass or cup for cold drinks. From Dutch, not English. Hot coffee goes in a カップ.' },
      { id: 'gomi', kana: 'ごみ', meaning: 'rubbish, trash', note: 'Rubbish. Japan sorts it into many kinds, collected on different days. Getting it wrong is how you meet the neighbours.' },
      { id: 'oyu', kana: 'おゆ', written: 'お湯', meaning: 'hot water', note: 'Hot water. Japanese has a separate word for it: {みず|mizu|water} is cold. Asking for "hot mizu" gets you looks.' },
    ]),
    ...words('i8-v8', 'dictform', [
      { id: 'yaku', kana: 'やく', written: '焼く', meaning: 'grill, bake', note: 'Grill, bake, roast, fry in a pan: cooking with direct heat. う-verb, ます form {やきます|yakimasu|grill}. Hence {やきとり|yakitori|grilled chicken}.' },
      { id: 'wakasu', kana: 'わかす', written: '沸かす', meaning: 'boil (water)', note: 'Bring to the boil: {おゆを わかす|oyu o wakasu|boil water}. う-verb, ます form {わかします|wakashimasu|boil}. Also used for heating the bath.' },
    ]),
  ])

const clothes = lesson('i8-v9', 'vocab', 'Words: clothes',
  'Clothes to go with the "put on" verbs from Unit 1: {きる|kiru|wear} for the top half, {はく|haku|put on (shoes, trousers)} for the legs and feet, {かぶる|kaburu|put on (a hat)} for the head.',
  words('i8-v9', 'clothes', [
    { id: 'fuku', kana: 'ふく', written: '服', meaning: 'clothes', note: 'Clothes, any kind: {あたらしい ふくを かいました|atarashii fuku o kaimashita|I bought new clothes}.' },
    { id: 'youfuku', kana: 'ようふく', written: '洋服', meaning: 'Western clothes', note: 'Western-style clothes, as opposed to {きもの|kimono|kimono}. Today that is nearly all clothes, so ようふく often just means clothes.' },
    { id: 'uwagi', kana: 'うわぎ', written: '上着', meaning: 'jacket', note: '"Upper wear": a jacket worn over your clothes. {うわぎを ぬいでください|uwagi o nuide kudasai|please take off your jacket}.' },
    { id: 'seetaa', kana: 'セーター', meaning: 'sweater', note: 'From English "sweater". Two long vowels: セー・ター.' },
    { id: 'zubon', kana: 'ズボン', meaning: 'trousers', note: 'Trousers, pants. From French, oddly. You put them on with はく, not きる.' },
    { id: 'sukaato', kana: 'スカート', meaning: 'skirt', note: 'Skirt. It goes on the legs, so it takes はく too.' },
    { id: 'boushi', kana: 'ぼうし', written: '帽子', meaning: 'hat, cap', note: 'Hat or cap. Its verb is かぶる: {ぼうしを かぶる|bōshi o kaburu|put on a hat}.' },
    { id: 'megane', kana: 'めがね', written: '眼鏡', meaning: 'glasses', note: 'Glasses. Literally "eye mirror". They get their own verb: {めがねを かける|megane o kakeru|put on glasses}.' },
    { id: 'kutsushita', kana: 'くつした', written: '靴下', meaning: 'socks', note: '{くつ|kutsu|shoes} + {した|shita|under}: "under-shoes". Logical. These take はく as well.' },
    { id: 'tebukuro', kana: 'てぶくろ', written: '手袋', meaning: 'gloves', note: '{て|te|hand} + ふくろ (bag): "hand bags", with ふ softening to ぶ. Gloves take {する|suru|do}: {てぶくろを する|tebukuro o suru|wear gloves}.' },
  ]))

const kanji2 = kanjiFor('i8-kj2')
const kanjiFamily = lesson('i8-kj2', 'kanji', 'Kanji: family',
  'Seven kanji for the family you have been writing in kana since Basic. Watch the polite words: {お兄さん|onīsan|someone\'s older brother} and {お姉さん|onēsan|someone\'s older sister} stretch the reading, and {兄弟|kyōdai|siblings} uses neither brother\'s usual reading.',
  [
    kanji2('家', 'house, home', [{ kana: 'いえ', where: 'in {家|ie|house}' }, { kana: 'か', where: 'in {家族|kazoku|family}' }],
      [{ written: '家', kana: 'いえ', meaning: 'house' }, { written: '家族', kana: 'かぞく', meaning: 'family' }],
      'A roof ({宀|ukanmuri|roof}) with a pig ({豕|buta|pig}) underneath. Long ago the pig lived in the house too. Families have improved since. Mostly.'),
    kanji2('族', 'family, clan', [{ kana: 'ぞく', where: 'in {家族|kazoku|family}' }],
      [{ written: '家族', kana: 'かぞく', meaning: 'family' }],
      'On the left, a flag on a pole; under it on the right, an arrow ({矢|ya|arrow}). A clan gathered under one flag, arrows ready. Family dinners can feel like that.'),
    kanji2('親', 'parent; close', [{ kana: 'おや', where: 'in {親|oya|parent}' }, { kana: 'しん', where: 'in {両親|ryōshin|parents} and {親切|shinsetsu|kind}' }],
      [{ written: '親', kana: 'おや', meaning: 'parent' }, { written: '両親', kana: 'りょうしん', meaning: 'parents' }, { written: '親切', kana: 'しんせつ', meaning: 'kind, helpful' }],
      'Stand ({立|ta|stand}) on a tree ({木|ki|tree}) and look ({見|mi|see}): a parent up a tree, watching for the child to come home. {親切|shinsetsu|kind} is being kind the way a parent is.'),
    kanji2('兄', 'older brother', [{ kana: 'あに', where: 'in {兄|ani|(my) older brother}' }, { kana: 'にい', where: 'in {お兄さん|onīsan|someone\'s older brother}' }, { kana: 'きょう', where: 'in {兄弟|kyōdai|siblings}' }],
      [{ written: '兄', kana: 'あに', meaning: '(my) older brother' }, { written: 'お兄さん', kana: 'おにいさん', meaning: 'someone\'s older brother' }, { written: '兄弟', kana: 'きょうだい', meaning: 'siblings' }],
      'A big mouth ({口|kuchi|mouth}) on two legs. The older brother: always talking, always in charge.'),
    kanji2('弟', 'younger brother', [{ kana: 'おとうと', where: 'in {弟|otōto|(my) younger brother}' }, { kana: 'だい', where: 'in {兄弟|kyōdai|siblings}' }],
      [{ written: '弟', kana: 'おとうと', meaning: '(my) younger brother' }, { written: '兄弟', kana: 'きょうだい', meaning: 'siblings' }],
      'Two little horns on top and a cord wound round a stick. The younger brother, tied in knots by his older brother. Again.'),
    kanji2('姉', 'older sister', [{ kana: 'あね', where: 'in {姉|ane|(my) older sister}' }, { kana: 'ねえ', where: 'in {お姉さん|onēsan|someone\'s older sister}' }],
      [{ written: '姉', kana: 'あね', meaning: '(my) older sister' }, { written: 'お姉さん', kana: 'おねえさん', meaning: 'someone\'s older sister' }],
      'A woman ({女|onna|woman}) next to a market ({市|ichi|market}). The older sister gets sent to the market: she is old enough to handle the money.'),
    kanji2('妹', 'younger sister', [{ kana: 'いもうと', where: 'in {妹|imōto|(my) younger sister}' }],
      [{ written: '妹', kana: 'いもうと', meaning: '(my) younger sister' }],
      'A woman ({女|onna|woman}) beside {未|mi|not yet}: a woman not yet grown up. The younger sister. She will tell you she is grown up.'),
  ])

const kanji3 = kanjiFor('i8-kj3')
const kanjiPeople = lesson('i8-kj3', 'kanji', 'Kanji: people and animals',
  'Seven kanji for people and animals. Two of them are on every toilet door in Japan: learn {男|otoko|man} and {女|onna|woman} first and you will never walk into the wrong one.',
  [
    kanji3('私', 'I, private', [{ kana: 'わたし', where: 'in {私|watashi|I}' }],
      [{ written: '私', kana: 'わたし', meaning: 'I, me' }],
      'On the left, a stalk of grain ({禾|nogi|grain}); on the right, a little hooked arm pulling something close. My grain, for me. That is the whole idea: I, private.'),
    kanji3('女', 'woman, female', [{ kana: 'おんな', where: 'in {女の人|onna no hito|woman} and {女の子|onna no ko|girl}' }, { kana: 'じょ', where: 'in {彼女|kanojo|she; girlfriend}' }],
      [{ written: '女の人', kana: 'おんなのひと', meaning: 'woman' }, { written: '女の子', kana: 'おんなのこ', meaning: 'girl' }, { written: '彼女', kana: 'かのじょ', meaning: 'she; girlfriend' }],
      'A woman kneeling gracefully, arms crossed in front of her. You already saw her on the left of {姉|ane|older sister} and {妹|imōto|younger sister}.'),
    kanji3('男', 'man, male', [{ kana: 'おとこ', where: 'in {男の人|otoko no hito|man} and {男の子|otoko no ko|boy}' }],
      [{ written: '男の人', kana: 'おとこのひと', meaning: 'man' }, { written: '男の子', kana: 'おとこのこ', meaning: 'boy' }],
      'A rice field ({田|ta|rice field}) on top of power ({力|chikara|power}). In the old days, the man was the muscle in the field. Now he is the one on the toilet door.'),
    kanji3('犬', 'dog', [{ kana: 'いぬ', where: 'in {犬|inu|dog}' }],
      [{ written: '犬', kana: 'いぬ', meaning: 'dog' }],
      '{大|ō|big} plus one dot up on the right: a big animal with a floppy ear. A dog. Mind the dot: put it anywhere else and you have a different kanji.'),
    kanji3('鳥', 'bird', [{ kana: 'とり', where: 'in {鳥|tori|bird}' }],
      [{ written: '鳥', kana: 'とり', meaning: 'bird' }],
      'A bird standing sideways: head and eye on top, body in the middle, four dots for the tail and feet. The live bird only: on a plate, {鶏肉|toriniku|chicken (meat)} uses a different kanji.'),
    kanji3('牛', 'cow', [{ kana: 'うし', where: 'in {牛|ushi|cow}' }, { kana: 'ぎゅう', where: 'in {牛肉|gyūniku|beef} and {牛乳|gyūnyū|milk}' }],
      [{ written: '牛', kana: 'うし', meaning: 'cow' }, { written: '牛肉', kana: 'ぎゅうにく', meaning: 'beef' }, { written: '牛乳', kana: 'ぎゅうにゅう', meaning: 'milk' }],
      'It looks like {午|go|noon} with one horn poking out of the top. A cow at noon, chewing. As food or milk it reads ぎゅう.'),
    kanji3('魚', 'fish', [{ kana: 'さかな', where: 'in {魚|sakana|fish}' }],
      [{ written: '魚', kana: 'さかな', meaning: 'fish' }],
      'A fish standing on its tail: the head on top, a scaly body like a rice field ({田|ta|rice field}) in the middle, and four dots of tail fin at the bottom.'),
  ])

const kanji4 = kanjiFor('i8-kj4')
const kanjiFood = lesson('i8-kj4', 'kanji', 'Kanji: food, clothes and the kitchen',
  'Six kanji for food, clothes and the kitchen. Several hide in words you have eaten every day since Basic: {ご飯|gohan|rice; a meal}, {お茶|ocha|tea}, {肉|niku|meat}.',
  [
    kanji4('肉', 'meat', [{ kana: 'にく', where: 'in {肉|niku|meat}, {牛肉|gyūniku|beef} and {豚肉|butaniku|pork}' }],
      [{ written: '肉', kana: 'にく', meaning: 'meat' }, { written: '牛肉', kana: 'ぎゅうにく', meaning: 'beef' }, { written: '豚肉', kana: 'ぶたにく', meaning: 'pork' }],
      'A slab of meat hanging on a hook, with the marbling drawn in. You can almost hear it sizzle.'),
    kanji4('茶', 'tea', [{ kana: 'ちゃ', where: 'in {お茶|ocha|tea}, {紅茶|kōcha|black tea} and {茶碗|chawan|rice bowl}' }],
      [{ written: 'お茶', kana: 'おちゃ', meaning: 'tea (green)' }, { written: '紅茶', kana: 'こうちゃ', meaning: 'black tea' }, { written: '茶碗', kana: 'ちゃわん', meaning: 'rice bowl' }],
      'Grass on top, a tree ({木|ki|tree}) at the bottom, and a person ({人|hito|person}) in between, picking leaves. Tea is leaves from a bush. That is the whole story.'),
    kanji4('飯', 'meal, cooked rice', [{ kana: 'はん', where: 'in {ご飯|gohan|rice; a meal}, {朝ご飯|asagohan|breakfast} and {晩ご飯|bangohan|dinner}' }],
      [{ written: 'ご飯', kana: 'ごはん', meaning: 'rice; a meal' }, { written: '朝ご飯', kana: 'あさごはん', meaning: 'breakfast' }, { written: '晩ご飯', kana: 'ばんごはん', meaning: 'dinner' }],
      'On the left, eat ({食|ta|eat}); on the right, {反|han|against}, which lends its sound: はん. Something you eat: a meal, cooked rice.'),
    kanji4('味', 'taste, flavour', [{ kana: 'あじ', where: 'in {味|aji|taste}' }],
      [{ written: '味', kana: 'あじ', meaning: 'taste, flavour' }],
      'A mouth ({口|kuchi|mouth}) next to {未|mi|not yet}: tasting the soup before it is finished. Every cook does it.'),
    kanji4('服', 'clothes', [{ kana: 'ふく', where: 'in {服|fuku|clothes} and {洋服|yōfuku|Western clothes}' }],
      [{ written: '服', kana: 'ふく', meaning: 'clothes' }, { written: '洋服', kana: 'ようふく', meaning: 'Western clothes' }],
      'On the left, the body (it looks like {月|tsuki|moon}, but here it means flesh). On the right, a hand helping someone dress. Cover the body: clothes.'),
    kanji4('台', 'stand, platform', [{ kana: 'だい', where: 'in {台所|daidokoro|kitchen}' }],
      [{ written: '台所', kana: 'だいどころ', meaning: 'kitchen' }],
      'A little triangle balanced on a box ({口|kuchi|mouth}): a stand, a platform. {台所|daidokoro|kitchen} is the place with the counter where food gets made.'),
  ])

const birthday = lesson('i8-bday', 'grammar', 'Put it together: Maria\'s birthday',
  'Tanaka remembered Maria\'s birthday. Every verb of giving in one short conversation, and both kinds of とき. Then you are done with Intermediate. Sensei will pretend not to be proud.',
  sentences('i8-bday', [
    { parts: [['マリアさん、', 'Maria,', undefined, 'Maria-san'], OTANJOUBI, ['おめでとうございます', 'congratulations', undefined, 'omedetou gozaimasu']], en: 'Happy birthday, Maria!', note: 'Someone else\'s birthday gets the polite お: おたんじょうび.' },
    { parts: [OTANJOUBI, ['に', 'on'], NANI, WO, MORAIMASHITA, KA], en: 'What did you get for your birthday?' },
    { parts: [HAHA, or(GA, 'は'), ['あたらしい', 'new', '新しい'], TOKEI, WO, KUREMASHITA], en: 'My mother gave me a new watch.', note: 'Mother to Maria: inward, くれました.' },
    { parts: [WATASHI, WA, MARIA, NI, KONO, HON, WO, AGEMASU], en: 'And I\'m giving you this book, Maria.', orders: [swap(8, [2, 3], [4, 6])], note: 'Tanaka to Maria: outward from Tanaka, so あげます. He uses her name instead of "you", as always.' },
    { parts: [['こども', 'child', '子供'], ['の', 'of'], TOKI, CHICHI, or(GA, 'は'), HON, WO, ['よんで', 'read', '読んで'], KUREMASHITA], en: 'When I was a child, my father read books to me.', note: 'とき, a favour, and くれる, all in one sentence. You could not have said this a unit ago.' },
    { parts: [['ひまな', 'free (not busy)', '暇な', 'hima na'], TOKI, ['いっしょに', 'together', '一緒に', 'issho ni'], KONO, HON, WO, ['よみましょう', 'let\'s read', '読みましょう']], en: 'When you\'re free, let\'s read this book together.', orders: [swap(7, [2, 2], [3, 5])] },
  ]),
  {
    pattern: [{ jp: 'あげる', gloss: 'outward' }, { jp: 'くれる', gloss: 'to me / my side' }, { jp: 'もらう', gloss: 'receive' }, { jp: '〜とき', gloss: 'when' }],
    points: [
      'Gifts to Maria from her mother: {くれました|kuremashita|gave (me)}. Tanaka\'s gift to Maria, said by Tanaka: {あげます|agemasu|give}. The verb follows the arrow, not the gift.',
      'Maria asked about: {なにを もらいましたか|nani o moraimashita ka|what did you get?}. Favours stack on the て-form: {よんでくれました|yonde kuremashita|read to me}.',
      'That is Intermediate: plain forms, casual speech, rules, experiences, comparisons, reasons, ability, and now giving. Sensei has nothing sarcastic to say. Give it a moment.',
    ],
    dialogue: [['Tanaka', 's:i8-bday-1'], ['Tanaka', 's:i8-bday-2'], ['Maria', 's:i8-bday-3'], ['Tanaka', 's:i8-bday-4'], ['Maria', 's:i8-bday-5'], ['Tanaka', 's:i8-bday-6']],
  })

export const INTER8: Unit = {
  id: 'i8',
  level: 'intermediate',
  n: 8,
  title: 'Giving & receiving',
  canDo: 'give, receive and do favours with the right verb for the direction, say "when" with とき, and call yourself an Intermediate graduate',
  jp: 'やりもらい',
  romaji: 'yarimorai',
  meaning: 'giving and receiving',
  blurb: 'The last unit of Intermediate: あげる (give, outward), もらう (receive, from に / から), くれる (give to me and my side) and the direction rule, favours with 〜てあげる / 〜てもらう / 〜てくれる, lending and borrowing, 〜とき (when) after verbs, adjectives and nouns, a birthday dialogue, words for family (yours and other people\'s), husbands, wives and children, men and women, animals, meat, fruit, meals and drinks, the house, the kitchen and clothes, and 26 kanji: 手 紙 花 物 貸 借 家 族 親 兄 弟 姉 妹 私 女 男 犬 鳥 牛 魚 肉 茶 飯 味 服 台.',
  lessons: [gifts, ageru, morau, kureru, lend, teageru, tekureru, toki, kanjiLesson, famPolite, famMarried, people, animals, meat, meals, house, kitchen, clothes, kanjiFamily, kanjiPeople, kanjiFood, birthday],
  test: { size: 20, pass: 0.8 },
}
