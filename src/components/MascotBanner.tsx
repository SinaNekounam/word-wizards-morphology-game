import { motion, AnimatePresence } from 'framer-motion'

interface MascotBannerProps {
  message: string
  mood?: 'idle' | 'happy' | 'sad'
}

const MOOD_EMOJI: Record<NonNullable<MascotBannerProps['mood']>, string> = {
  idle: '🤖',
  happy: '🤖✨',
  sad: '🤖💭',
}

export function MascotBanner({ message, mood = 'idle' }: MascotBannerProps) {
  return (
    <div className="flex items-center gap-3">
      <motion.span
        key={mood}
        animate={mood === 'happy' ? { y: [0, -10, 0] } : {}}
        transition={{ duration: 0.5 }}
        className="text-4xl"
      >
        {MOOD_EMOJI[mood]}
      </motion.span>
      <div className="relative rounded-2xl rounded-bl-none bg-white px-4 py-2 shadow-md">
        <AnimatePresence mode="wait">
          <motion.p
            key={message}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 8 }}
            transition={{ duration: 0.2 }}
            className="text-sm font-bold text-slate-700"
          >
            {message}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  )
}
