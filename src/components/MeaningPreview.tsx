import { AnimatePresence, motion } from 'framer-motion'
import { getMorphemeById } from '../data/morphemes'
import type { MorphemeType } from '../data/types'

interface MeaningPreviewProps {
  requiredSlotTypes: MorphemeType[]
  slots: Partial<Record<MorphemeType, string | null>>
}

export function MeaningPreview({ requiredSlotTypes, slots }: MeaningPreviewProps) {
  const parts = requiredSlotTypes.map((t) => {
    const id = slots[t]
    const morpheme = id ? getMorphemeById(id) : undefined
    return morpheme ? morpheme.meaning : '___'
  })
  const text = parts.join('  +  ')

  return (
    <div className="flex min-h-[2.5rem] items-center justify-center rounded-xl bg-white/50 px-4 py-2 text-center">
      <AnimatePresence mode="wait">
        <motion.p
          key={text}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="text-sm font-semibold text-indigo-700 italic"
        >
          {text}
        </motion.p>
      </AnimatePresence>
    </div>
  )
}
