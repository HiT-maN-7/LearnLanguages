export type Screen =
  | { name: 'home' }
  | { name: 'lesson'; rowId: string }
  /** rowId: the quiz right after a lesson; its score becomes the lesson's result. */
  | { name: 'review'; ids?: string[]; practice?: boolean; exam?: boolean; rowId?: string }
  | { name: 'chart' }
  | { name: 'stats' }
  | { name: 'guide'; section?: string }
  | { name: 'settings' }

export type Nav = (s: Screen) => void
