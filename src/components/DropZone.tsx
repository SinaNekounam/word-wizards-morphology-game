import { useDroppable } from '@dnd-kit/core'
import { motion, AnimatePresence } from 'framer-motion'
import type { Morpheme, MorphemeType } from '../data/types'

interface DropZoneProps {
  slotType: MorphemeType
  filledMorpheme: Morpheme | null
  onRemove: () => void
  shake: boolean
  isHintTarget: boolean
  robotPartLabel: string
  robotPartIcon: string
}

export function DropZone({ slotType, filledMorpheme, onRemove, shake, isHintTarget, robotPartLabel, robotPartIcon }: DropZoneProps) {
  const { setNodeRef, isOver, active } = useDroppable({
    id: `slot-${slotType}`,
    data: { accepts: slotType },
  })

  const draggedType = active?.data.current?.morphemeType as MorphemeType | undefined
  const wouldAccept = draggedType === slotType
  const wouldReject = draggedType !== undefined && draggedType !== slotType

  return (
    <div className="flex flex-col items-center gap-1">
      <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">
        {robotPartIcon} {robotPartLabel}
      </span>
      <motion.div
        ref={setNodeRef}
        animate={shake ? { x: [0, -8, 8, -8, 8, 0] } : {}}
        transition={{ duration: 0.4 }}
        className={[
          'flex h-20 w-28 items-center justify-center rounded-2xl border-4 border-dashed transition-colors',
          isOver && wouldAccept ? 'border-emerald-500 bg-emerald-100' : '',
          isOver && wouldReject ? 'border-red-500 bg-red-100' : '',
          !isOver && filledMorpheme ? 'border-transparent' : '',
          !isOver && !filledMorpheme && !isHintTarget ? 'border-slate-300 bg-slate-50' : '',
          !isOver && !filledMorpheme && isHintTarget ? 'border-yellow-400 bg-yellow-50 ring-4 ring-yellow-300 animate-pulse' : '',
        ].join(' ')}
      >
        <AnimatePresence mode="wait">
          {filledMorpheme ? (
            <motion.button
              key={filledMorpheme.id}
              type="button"
              onClick={onRemove}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              className={`${filledMorpheme.color} touch-none select-none rounded-2xl px-4 py-3 text-lg font-extrabold text-white shadow-md border-2 border-black/10`}
              title="Tap to remove"
            >
              <span className="mr-1">{filledMorpheme.emoji}</span>
              {filledMorpheme.text}
            </motion.button>
          ) : (
            <span className="text-3xl text-slate-300">+</span>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
