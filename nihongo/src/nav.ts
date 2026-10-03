export type Screen =
  | { name: 'home' }
  | { name: 'lesson'; rowId: string }
  | { name: 'review'; ids?: string[]; practice?: boolean; exam?: boolean }
  | { name: 'chart' }
  | { name: 'stats' }
  | { name: 'settings' }

export type Nav = (s: Screen) => void
