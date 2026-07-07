import { useDraggable } from '@dnd-kit/core'
import { CSS } from '@dnd-kit/utilities'
import { motion } from 'framer-motion'
import type { Morpheme } from '../data/types'

interface MorphemeTileProps {
  morpheme: Morpheme
  disabled?: boolean
  isHinted?: boolean
}

export function MorphemeTile({ morpheme, disabled, isHinted }: MorphemeTileProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: morpheme.id,
    data: { morphemeId: morpheme.id, morphemeType: morpheme.type },
    disabled,
  })

  const style = transform
    ? { transform: CSS.Translate.toString(transform) }
    : undefined

  return (
    <motion.button
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      layout
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: isDragging ? 0.3 : 1 }}
      exit={{ scale: 0, opacity: 0 }}
      whileHover={disabled ? undefined : { scale: 1.06 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      type="button"
      className={[
        morpheme.color,
        'touch-none select-none rounded-2xl px-4 py-3 text-lg font-extrabold text-white shadow-md border-2 cursor-grab active:cursor-grabbing',
        isHinted ? 'border-yellow-300 ring-4 ring-yellow-300 animate-pulse' : 'border-black/10',
      ].join(' ')}
    >
      <span className="mr-1">{morpheme.emoji}</span>
      {morpheme.text}
    </motion.button>
  )
}
