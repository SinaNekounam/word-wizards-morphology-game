import { motion } from 'framer-motion'
import type { LevelDef } from '../data/types'

interface LevelNodeProps {
  level: LevelDef
  stars: 0 | 1 | 2 | 3
  locked: boolean
  onClick: () => void
}

export function LevelNode({ level, stars, locked, onClick }: LevelNodeProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={locked}
      whileHover={locked ? undefined : { scale: 1.05 }}
      whileTap={locked ? undefined : { scale: 0.95 }}
      className={[
        'flex w-36 flex-col items-center gap-2 rounded-2xl p-4 shadow-md transition-colors',
        locked ? 'cursor-not-allowed bg-slate-200 opacity-60' : 'bg-white hover:shadow-lg',
      ].join(' ')}
    >
      <span className="text-3xl">{locked ? '🔒' : '🤖'}</span>
      <span className="text-center text-sm font-bold text-slate-700">{level.title}</span>
      {!locked && (
        <span className="text-lg">
          {[1, 2, 3].map((p) => (p <= stars ? '⭐' : '☆')).join('')}
        </span>
      )}
    </motion.button>
  )
}
