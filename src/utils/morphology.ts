import { MORPHEMES } from '../data/morphemes'
import { WORD_COMBOS } from '../data/words'
import type { Morpheme, WordCombo } from '../data/types'

export function findComboByMorphemeSequence(orderedMorphemeIds: string[]): WordCombo | undefined {
  return WORD_COMBOS.find(
    (combo) =>
      combo.morphemeIds.length === orderedMorphemeIds.length &&
      combo.morphemeIds.every((id, i) => id === orderedMorphemeIds[i]),
  )
}

export function getMorphemesByIds(ids: string[]): Morpheme[] {
  return ids
    .map((id) => MORPHEMES.find((m) => m.id === id))
    .filter((m): m is Morpheme => m !== undefined)
}
