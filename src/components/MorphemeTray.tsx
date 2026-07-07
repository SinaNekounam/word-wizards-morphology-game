import { AnimatePresence } from 'framer-motion'
import { MorphemeTile } from './MorphemeTile'
import type { Morpheme } from '../data/types'

interface MorphemeTrayProps {
  tiles: Morpheme[]
  hintedMorphemeId?: string | null
}

export function MorphemeTray({ tiles, hintedMorphemeId }: MorphemeTrayProps) {
  return (
    <div className="flex min-h-[5.5rem] flex-wrap items-center justify-center gap-3 rounded-2xl bg-white/60 p-4">
      <AnimatePresence>
        {tiles.map((tile) => (
          <MorphemeTile key={tile.id} morpheme={tile} isHinted={tile.id === hintedMorphemeId} />
        ))}
      </AnimatePresence>
    </div>
  )
}
