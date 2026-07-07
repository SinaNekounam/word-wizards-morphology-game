export interface GameProgress {
  version: 1
  completedLevelIds: string[]
  starsByLevelId: Record<string, 0 | 1 | 2 | 3>
  totalScore: number
  bestStreak: number
  currentCurrency: number
}

const STORAGE_KEY = 'wordwizards.progress.v1'

export const DEFAULT_PROGRESS: GameProgress = {
  version: 1,
  completedLevelIds: [],
  starsByLevelId: {},
  totalScore: 0,
  bestStreak: 0,
  currentCurrency: 0,
}

export function loadProgress(): GameProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { ...DEFAULT_PROGRESS }
    const parsed = JSON.parse(raw)
    if (parsed?.version !== 1) return { ...DEFAULT_PROGRESS }
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
    }
  } catch {
    return { ...DEFAULT_PROGRESS }
  }
}

export function saveProgress(progress: GameProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  } catch {
    // localStorage unavailable (private mode, quota, etc.) — progress just won't persist
  }
}
