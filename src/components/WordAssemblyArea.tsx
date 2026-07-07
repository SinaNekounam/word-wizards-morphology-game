import { DropZone } from './DropZone'
import { getMorphemeById } from '../data/morphemes'
import type { MorphemeType } from '../data/types'

const SLOT_META: Record<MorphemeType, { label: string; icon: string }> = {
  prefix: { label: 'Arm', icon: '💪' },
  root: { label: 'Body', icon: '🤖' },
  suffix: { label: 'Leg', icon: '🦿' },
}

interface WordAssemblyAreaProps {
  requiredSlotTypes: MorphemeType[]
  slots: Partial<Record<MorphemeType, string | null>>
  onRemoveSlot: (slotType: MorphemeType) => void
  shakeSlotType: MorphemeType | null
  hintSlotType?: MorphemeType | null
}

export function WordAssemblyArea({ requiredSlotTypes, slots, onRemoveSlot, shakeSlotType, hintSlotType }: WordAssemblyAreaProps) {
  return (
    <div className="flex items-end justify-center gap-4 rounded-3xl bg-indigo-50 p-6">
      {requiredSlotTypes.map((slotType) => {
        const filledId = slots[slotType] ?? null
        const filledMorpheme = filledId ? getMorphemeById(filledId) ?? null : null
        const meta = SLOT_META[slotType]
        return (
          <DropZone
            key={slotType}
            slotType={slotType}
            filledMorpheme={filledMorpheme}
            onRemove={() => onRemoveSlot(slotType)}
            shake={shakeSlotType === slotType}
            isHintTarget={hintSlotType === slotType}
            robotPartLabel={meta.label}
            robotPartIcon={meta.icon}
          />
        )
      })}
    </div>
  )
}
