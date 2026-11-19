export type RoastLevel = 1 | 2 | 3
export type Mood = 'smug' | 'proud' | 'disappointed' | 'shocked' | 'bored' | 'neutral'

export const ROAST_LABELS: Record<RoastLevel, string> = {
  1: 'Polite Sensei',
  2: 'Sarcastic Sensei',
  3: 'Unhinged Sensei',
}

export const FACES: Record<Mood, string> = {
  smug: '(￣ー￣)',
  proud: '(｀・ω・´)',
  disappointed: '(－_－;)',
  shocked: '(ﾟДﾟ;)',
  bored: '(￣ρ￣)..zzZ',
  neutral: '(・_・)',
}

type Lines = Record<RoastLevel, string[]>

const LINES = {
  correct: {
    1: ['Correct! Nicely done.', 'Yes! That\'s right.', 'Good job. Keep going.', 'Exactly right.'],
    2: ['Correct. Don\'t let it go to your head.', 'Look at you, reading like a 5-year-old. Progress.', 'Right. I\'m mildly impressed. Mildly.', 'Correct. Even a broken clock, etc.', 'Yes. Write that down somewhere. Oh wait, you can\'t yet.'],
    3: ['Correct?! Who are you and what did you do with my student?', 'RIGHT. I\'m going to tell my mother about this.', 'Correct. Statistically you were due one.', 'Fine. FINE. You got it. Happy?', 'Correct. The bar was on the floor and you cleared it. Congratulations.'],
  },
  fast: {
    1: ['Quick and correct. Excellent!', 'Fast! That one\'s sticking.'],
    2: ['That was fast. Suspiciously fast.', 'Instant. Are you cheating? I\'m watching.'],
    3: ['Speedrun any%. Who hurt you?', 'Too fast. I don\'t trust it. I don\'t trust you.'],
  },
  wrong: {
    1: ['Not quite. The answer is {answer}.', 'Close! It\'s {answer}. You\'ll get it next time.', 'That\'s okay, it\'s {answer}. Mistakes are how we learn.'],
    2: ['No. It\'s {answer}. Shocking, I know.', 'It\'s {answer}. You were so confident, too.', 'Wrong. {answer}. I\'ll pretend I didn\'t see that.', '{answer}. Write it 10 times. I\'ll wait. (I won\'t.)', 'Nope. {answer}. Japanese children know this. Small ones.'],
    3: ['WRONG. It\'s {answer}. My ancestors are weeping.', '{answer}. I\'ve seen houseplants with better recall.', 'It\'s {answer}. I\'m putting this in your permanent record.', 'No. {answer}. I need a minute. Actually, I need a vacation.', 'That answer was a choice. A wrong one. It\'s {answer}.'],
  },
  confused: {
    1: ['That\'s {given}, a common mix-up! You wanted {answer}.', 'Easy to confuse: that\'s {given}. The answer is {answer}.'],
    2: ['That\'s {given}. You wanted {answer}. They\'re not even that similar. (They are. Still.)', '{given}? Classic. Everyone mixes them up. It\'s {answer}.', 'You picked {given}, the evil twin. It\'s {answer}.'],
    3: ['{given}?! {given} and {answer} are DIFFERENT CHARACTERS. Look at them. LOOK.', 'You confused {answer} with {given}. Those two are getting a restraining order against you.', '{given}. Of course. Why read the character when you can vibe it. It\'s {answer}.'],
  },
  sessionPerfect: {
    1: ['A perfect session! Wonderful work.'],
    2: ['Perfect score. I\'ll allow you one (1) smug moment.'],
    3: ['Perfect?! I had a whole speech prepared. Wasted. Thanks a lot.'],
  },
  sessionGood: {
    1: ['Solid session. A few slips, but you\'re improving.'],
    2: ['Not bad. Not good either, but not bad.'],
    3: ['Passable. Like a 3-star review: "it was fine I guess".'],
  },
  sessionBad: {
    1: ['Tough session, but showing up is what counts. Those cards will come back soon.'],
    2: ['Well. That happened. The cards you missed will be back soon. Like a bad sequel.'],
    3: ['That was a crime scene. I\'m calling it in. Those cards are coming back, and so am I.'],
  },
  noReviews: {
    1: ['Nothing due right now. Learn something new, or take a well-earned break.'],
    2: ['Nothing to review. Either you\'re caught up, or you\'ve learned nothing. Let\'s assume the first one.'],
    3: ['No reviews due. The algorithm says you\'re fine. The algorithm is very generous.'],
  },
  lessonDone: {
    1: ['New characters learned! Let\'s quiz them so they stick.'],
    2: ['You\'ve "learned" them. Let\'s see if any of it actually stayed in there.'],
    3: ['Lesson over. Now let\'s find out how much fell straight out of your head.'],
  },
  examIntro: {
    1: ['30 questions from both scripts. Score 85% or more to complete Beginner. No pressure, you\'re ready.'],
    2: ['The graduation exam. 30 questions, both scripts, 85% to pass. No hints, no retries, no crying.'],
    3: ['Final exam. 30 questions. 85% or you stay a toddler forever. I\'ve cleared my schedule to watch.'],
  },
  examPass: {
    1: ['You passed! Beginner complete. You can now read both hiragana and katakana. That\'s a real milestone.'],
    2: ['Passed. You can read two whole alphabets now. Kanji is next, and it has two thousand of them. Enjoy this moment.'],
    3: ['You PASSED?! I had a "see you next week" card ready. Fine. Beginner complete. Don\'t make it weird.'],
  },
  examFail: {
    1: ['Not quite 85% this time. Review the ones you missed and try again soon. You\'re close.'],
    2: ['Not a pass. Your reviews will drill the weak spots. Come back when they stop being weak.'],
    3: ['Fail. Spectacular, even. Go do your reviews and return when you\'re less of a disaster.'],
  },
  lessonCap: {
    1: ['That\'s plenty of new characters for today. Reviews tomorrow will lock them in, so maybe stop here.'],
    2: ['Two lessons today already. Your brain is not a hard drive. Come back tomorrow.'],
    3: ['ANOTHER lesson? You\'ll forget all of it by Thursday. Sleep. Memory happens in sleep. Go.'],
  },
  katakanaUnlocked: {
    1: ['All 46 basic hiragana done! Katakana is unlocked: same sounds, new shapes.'],
    2: ['Basic hiragana: done. Katakana unlocked. Same sounds, pointier letters. You\'ll be fine. Probably.'],
    3: ['Katakana unlocked. It\'s hiragana that went to the gym and got angry. Same sounds. More corners.'],
  },
  wrongSee: {
    1: ['Not quite. The right version is below. Have a good look at it.', 'Close, but no. Check the breakdown below.'],
    2: ['No. The correct one is below. Stare at it until it apologizes.', 'Wrong. Read the breakdown. Slowly. With your eyes open.', 'Nope. The right answer is below, looking smug.'],
    3: ['WRONG. The correct sentence is below. Frame it. Hang it on your wall.', "No. The answer is below. I'd read it out to you but I'm too disappointed.", 'That sentence would get you deported. The real one is below.'],
  },
  basicUnlocked: {
    1: ['Welcome to Basic! Now we use the kana you learned to build real words and sentences.'],
    2: ['Basic level. You can read now, so I can finally teach you actual Japanese. Brace yourself.'],
    3: ['Basic. The kana were the warm-up. This is where words start hurting.'],
  },
  unitTestIntro: {
    1: ['The unit test: words, sentences and kanji from the whole unit. 80% to pass. You know this.'],
    2: ["Unit test. Everything from this unit, no hints, no retries. 80% to pass. I'll be grading with a red pen."],
    3: ['Unit test. 80% or I make you redo the greetings. All eight. Bowing included.'],
  },
  unitPass: {
    1: ["Unit passed! That's a real step forward. On to the next one."],
    2: ['Passed. Your Japanese is now slightly less embarrassing. Slightly.', 'Passed. I checked twice. Still passed. Annoying.'],
    3: ['PASSED?! Fine. FINE. I apologize in advance to every Japanese person you will now talk to.'],
  },
  basicComplete: {
    1: ['Basic complete! Every N5 unit passed. Intermediate (chūkyū) is unlocked: plain forms come next.'],
    2: ['Basic: done. All eight units. Intermediate is open now, where Japanese stops being polite to you. Literally: plain forms.'],
    3: ['BASIC COMPLETE. I owe someone money; I bet against you. Intermediate is unlocked. The training wheels come off next.'],
  },
  intermediateUnlocked: {
    1: ['Welcome to Intermediate! Sentences are now written with kanji, with the reading on top, and romaji is hidden until you tap it. You can change both in Settings → Reading. First up: plain forms.'],
    2: ['Intermediate. From here, sentences come in real kanji (readings on top, relax) and romaji waits behind a tap. You can read kana. Prove it. Settings → Reading if you must.'],
    3: ['Intermediate. Romaji is now behind a tap and the kanji are out. Readings are on top, so stop panicking. Settings → Reading has the training wheels, if you want them back.'],
  },
  intermediateComplete: {
    1: ['Intermediate complete! That is roughly JLPT N4. Truly impressive work.'],
    2: ['Intermediate complete. N4, more or less. I would say I am proud, but I have a reputation.'],
    3: ['ALL of Intermediate?! N4?! I am retiring. Find a new Sensei. (I am not retiring. Do your reviews.)'],
  },
  unitFail: {
    1: ["Not quite there. Keep up your reviews and try again soon. You're close."],
    2: ['Not a pass. Your reviews will drill the weak spots. Come back when they stop being weak.'],
    3: ['Fail. Go back to your reviews. Bow to them. Apologize. Then retake this.'],
  },
} satisfies Record<string, Lines>

export type LineKind = keyof typeof LINES

export function say(kind: LineKind, level: RoastLevel, vars: Record<string, string> = {}): string {
  const pool = LINES[kind][level]
  const line = pool[Math.floor(Math.random() * pool.length)]
  return line.replace(/\{(\w+)\}/g, (_, k: string) => vars[k] ?? `{${k}}`)
}

export function greeting(level: RoastLevel, opts: { due: number; streak: number; learned: number; hour: number }): { line: string; mood: Mood } {
  const { due, streak, learned, hour } = opts
  if (learned === 0) {
    return {
      mood: 'smug',
      line: [
        'Welcome! Let\'s start with the very first characters.',
        'Ah, a fresh student. Zero kana. Infinite potential. Mostly zero, though.',
        'A blank slate. Fully, completely blank. Let\'s fix that before I lose hope.',
      ][level - 1],
    }
  }
  if (hour >= 0 && hour < 5) {
    return {
      mood: 'shocked',
      line: [
        'Studying late! Don\'t forget to sleep.',
        `It's ${hour} AM. Your dedication is admirable and also concerning.`,
        `${hour} AM. Go to bed. Japanese will still be hard tomorrow.`,
      ][level - 1],
    }
  }
  if (due > 30) {
    return {
      mood: 'disappointed',
      line: [
        `${due} reviews are waiting. Let's chip away at them.`,
        `${due} reviews piled up. They didn't do that by themselves. Well, they did, because you weren't here.`,
        `${due} REVIEWS. Your backlog has a backlog. Where WERE you?`,
      ][level - 1],
    }
  }
  if (streak >= 7) {
    return {
      mood: 'proud',
      line: [
        `${streak}-day streak! Fantastic consistency.`,
        `${streak} days in a row. Fine, I respect it. Don't tell anyone I said that.`,
        `${streak} days straight?! Do you have... a life? Good. Don't get one.`,
      ][level - 1],
    }
  }
  if (due > 0) {
    return {
      mood: 'neutral',
      line: [
        `${due} reviews are due. Ready when you are.`,
        `${due} reviews are due. They won't do themselves. I've asked.`,
        `${due} reviews. Get in there. Chop chop. Hayaku.`,
      ][level - 1],
    }
  }
  return {
    mood: 'bored',
    line: [
      'All caught up! Time for a new lesson?',
      'All caught up. Learn something new, or stare at me. Your call.',
      'Nothing due. I\'m so bored I could learn English. Do a lesson.',
    ][level - 1],
  }
}
