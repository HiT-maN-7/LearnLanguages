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
  blurb: 'The last unit of Intermediate: あげる (give, outward), もらう (receive, from に / から), くれる (give to me and my side) and the direction rule, favours with 〜てあげる / 〜てもらう / 〜てくれる, lending and borrowing, 〜とき (when) after verbs, adjectives and nouns, a birthday dialogue, and six kanji: 手 紙 花 物 貸 借.',
  lessons: [gifts, ageru, morau, kureru, lend, teageru, tekureru, toki, kanjiLesson, birthday],
  test: { size: 20, pass: 0.8 },
}
