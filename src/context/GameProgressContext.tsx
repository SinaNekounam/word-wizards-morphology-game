import { createContext, useContext, useEffect, useReducer, type ReactNode } from 'react'
import { loadProgress, saveProgress, type GameProgress } from '../utils/progressStorage'
import { getLevelById } from '../data/levels'

type Action =
  | { type: 'COMPLETE_LEVEL'; levelId: string; stars: 0 | 1 | 2 | 3; scoreEarned: number; streak: number }
  | { type: 'RESET_PROGRESS' }

function reducer(state: GameProgress, action: Action): GameProgress {
  switch (action.type) {
    case 'COMPLETE_LEVEL': {
      const { levelId, stars, scoreEarned, streak } = action
      const previousStars = state.starsByLevelId[levelId] ?? 0
      const isFirstClear = !state.completedLevelIds.includes(levelId)
      return {
        ...state,
        completedLevelIds: isFirstClear ? [...state.completedLevelIds, levelId] : state.completedLevelIds,
        starsByLevelId: { ...state.starsByLevelId, [levelId]: Math.max(previousStars, stars) as 0 | 1 | 2 | 3 },
        totalScore: state.totalScore + scoreEarned,
        bestStreak: Math.max(state.bestStreak, streak),
        currentCurrency: state.currentCurrency + Math.max(0, stars - previousStars),
      }
    }
    case 'RESET_PROGRESS':
      return {
        version: 1,
        completedLevelIds: [],
        starsByLevelId: {},
        totalScore: 0,
        bestStreak: 0,
        currentCurrency: 0,
      }
    default:
      return state
  }
}

interface GameProgressContextValue {
  progress: GameProgress
  completeLevel: (levelId: string, stars: 0 | 1 | 2 | 3, scoreEarned: number, streak: number) => void
  resetProgress: () => void
  isLevelUnlocked: (levelId: string) => boolean
}

const GameProgressContext = createContext<GameProgressContextValue | undefined>(undefined)

export function GameProgressProvider({ children }: { children: ReactNode }) {
  const [progress, dispatch] = useReducer(reducer, undefined, loadProgress)

  useEffect(() => {
    saveProgress(progress)
  }, [progress])

  const completeLevel = (levelId: string, stars: 0 | 1 | 2 | 3, scoreEarned: number, streak: number) => {
    dispatch({ type: 'COMPLETE_LEVEL', levelId, stars, scoreEarned, streak })
  }

  const resetProgress = () => dispatch({ type: 'RESET_PROGRESS' })

  const isLevelUnlocked = (levelId: string): boolean => {
    const level = getLevelById(levelId)
    if (!level) return false
    if (!level.unlockRequires) return true
    return progress.completedLevelIds.includes(level.unlockRequires)
  }

  return (
    <GameProgressContext.Provider value={{ progress, completeLevel, resetProgress, isLevelUnlocked }}>
      {children}
    </GameProgressContext.Provider>
  )
}

export function useGameProgress(): GameProgressContextValue {
  const ctx = useContext(GameProgressContext)
  if (!ctx) throw new Error('useGameProgress must be used within a GameProgressProvider')
  return ctx
}
