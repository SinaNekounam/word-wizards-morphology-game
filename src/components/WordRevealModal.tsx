import { useEffect } from 'react'
import { motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import type { WordCombo } from '../data/types'

interface WordRevealModalProps {
  combo: WordCombo
  pointsEarned: number
  isLastWord: boolean
  onNext: () => void
}

export function WordRevealModal({ combo, pointsEarned, isLastWord, onNext }: WordRevealModalProps) {
  useEffect(() => {
    confetti({ particleCount: 60, spread: 65, origin: { y: 0.6 } })
  }, [])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 22 }}
        className="w-full max-w-sm rounded-3xl bg-white p-6 text-center shadow-2xl"
      >
        <div className="text-5xl">{combo.emoji}</div>
        <motion.h2
          initial={{ letterSpacing: '0.4em', opacity: 0 }}
          animate={{ letterSpacing: '0em', opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mt-2 text-3xl font-extrabold text-emerald-600"
        >
          {combo.resultWord}
        </motion.h2>
        <p className="mt-2 text-slate-600">{combo.kidDefinition}</p>
        <p className="mt-2 text-sm italic text-slate-400">&ldquo;{combo.exampleSentence}&rdquo;</p>
        <p className="mt-3 font-bold text-amber-500">+{pointsEarned} points</p>
        <button
          type="button"
          onClick={onNext}
          className="mt-4 w-full rounded-full bg-indigo-500 py-3 font-bold text-white shadow-md transition hover:bg-indigo-600"
        >
          {isLastWord ? 'See Results' : 'Next Word'}
        </button>
      </motion.div>
    </div>
  )
}
