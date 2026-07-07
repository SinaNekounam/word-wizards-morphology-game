import { motion } from 'framer-motion'

interface ScoreHUDProps {
  score: number
  streak: number
  wordIndex?: number
  totalWords?: number
}

export function ScoreHUD({ score, streak, wordIndex, totalWords }: ScoreHUDProps) {
  return (
    <div className="flex items-center gap-4 rounded-full bg-white/80 px-4 py-2 shadow">
      <span className="font-extrabold text-indigo-600">⭐ {score}</span>
      {streak >= 3 && (
        <motion.span
          initial={{ scale: 0.6 }}
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 1 }}
          className="font-extrabold text-orange-500"
        >
          🔥 {streak}
        </motion.span>
      )}
      {typeof wordIndex === 'number' && typeof totalWords === 'number' && (
        <span className="text-sm font-semibold text-slate-500">
          Word {wordIndex + 1}/{totalWords}
        </span>
      )}
    </div>
  )
}
