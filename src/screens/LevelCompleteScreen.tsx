import { useEffect } from 'react'
import { motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import type { LevelDef } from '../data/types'
import { getNextLevel } from '../data/levels'
import { StarRating } from '../components/StarRating'
import { pickMascotLine } from '../data/mascotLines'

interface LevelCompleteScreenProps {
  level: LevelDef
  stars: 0 | 1 | 2 | 3
  scoreEarned: number
  bestStreak: number
  onNextLevel: (levelId: string) => void
  onReplay: () => void
  onBackToMap: () => void
}

export function LevelCompleteScreen({ level, stars, scoreEarned, bestStreak, onNextLevel, onReplay, onBackToMap }: LevelCompleteScreenProps) {
  const nextLevel = getNextLevel(level.id)

  useEffect(() => {
    const particleCount = stars === 3 ? 150 : stars === 2 ? 90 : 50
    confetti({ particleCount, spread: 90, origin: { y: 0.5 } })
  }, [stars])

  const mascotLine =
    stars === 3
      ? pickMascotLine('onLevelComplete3Star')
      : stars === 2
        ? pickMascotLine('onLevelComplete2Star')
        : pickMascotLine('onLevelComplete1Star')

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-gradient-to-b from-indigo-100 to-white p-6 text-center">
      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="w-full max-w-sm rounded-3xl bg-white p-8 shadow-2xl"
      >
        <span className="text-5xl">🤖✨</span>
        <h1 className="mt-2 text-2xl font-extrabold text-indigo-600">{level.title} complete!</h1>
        <p className="mt-1 font-semibold text-slate-500">{mascotLine}</p>

        <div className="mt-4">
          <StarRating stars={stars} />
        </div>

        <div className="mt-4 space-y-1 text-slate-600">
          <p>
            Score: <span className="font-bold text-amber-500">+{scoreEarned}</span>
          </p>
          {bestStreak >= 3 && (
            <p>
              Best streak: <span className="font-bold text-orange-500">🔥 {bestStreak}</span>
            </p>
          )}
        </div>

        <div className="mt-6 flex flex-col gap-3">
          {nextLevel && (
            <button
              type="button"
              onClick={() => onNextLevel(nextLevel.id)}
              className="w-full rounded-full bg-indigo-500 py-3 font-bold text-white shadow-md transition hover:bg-indigo-600"
            >
              Next Level →
            </button>
          )}
          <button
            type="button"
            onClick={onReplay}
            className="w-full rounded-full bg-amber-400 py-3 font-bold text-white shadow-md transition hover:bg-amber-500"
          >
            Replay for More Stars
          </button>
          <button
            type="button"
            onClick={onBackToMap}
            className="w-full rounded-full bg-slate-100 py-3 font-bold text-slate-600 shadow-md transition hover:bg-slate-200"
          >
            Back to Map
          </button>
        </div>
      </motion.div>
    </div>
  )
}
