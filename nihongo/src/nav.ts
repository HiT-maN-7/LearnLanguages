export type Screen =
  | { name: 'home' }
  /** A kana row ("k") or a Basic lesson ("u1-hello"). */
  | { name: 'lesson'; rowId: string }
  /** rowId: the quiz right after a lesson; its score becomes the lesson's result. unit: that unit's test. */
  | { name: 'review'; ids?: string[]; practice?: boolean; exam?: boolean; unit?: string; rowId?: string }
  | { name: 'chart' }
  | { name: 'stats' }
  | { name: 'guide'; section?: string }
  | { name: 'settings' }

export type Nav = (s: Screen) => void
