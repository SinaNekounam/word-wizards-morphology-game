import { useEffect, useState } from 'react'
import { DndContext, DragOverlay, PointerSensor, useSensor, useSensors, type DragStartEvent, type DragEndEvent } from '@dnd-kit/core'
import type { LevelDef } from '../data/types'
import { useLevelRound } from '../hooks/useLevelRound'
import { ScoreHUD } from '../components/ScoreHUD'
import { MascotBanner } from '../components/MascotBanner'
import { WordAssemblyArea } from '../components/WordAssemblyArea'
import { MorphemeTray } from '../components/MorphemeTray'
import { FeedbackBanner } from '../components/FeedbackBanner'
import { MeaningPreview } from '../components/MeaningPreview'
import { HintButton } from '../components/HintButton'
import { WordRevealModal } from '../components/WordRevealModal'
import { getMorphemeById } from '../data/morphemes'
import { pickMascotLine } from '../data/mascotLines'
import * as sound from '../utils/sound'

interface LevelScreenProps {
  level: LevelDef
  onLevelComplete: (stars: 0 | 1 | 2 | 3, score: number, bestStreak: number) => void
  onExit: () => void
}

export function LevelScreen({ level, onLevelComplete, onExit }: LevelScreenProps) {
  const round = useLevelRound(level)
  const [activeDragId, setActiveDragId] = useState<string | null>(null)
  const [mascotMessage, setMascotMessage] = useState(() => pickMascotLine('onLevelStart'))
  const [mascotMood, setMascotMood] = useState<'idle' | 'happy' | 'sad'>('idle')
  const [pointsForModal, setPointsForModal] = useState(0)

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 4 } }))

  useEffect(() => {
    if (!round.lastEvent) return
    switch (round.lastEvent.type) {
      case 'correct':
        sound.playCorrect()
        setMascotMessage(pickMascotLine('onCorrect'))
        setMascotMood('happy')
        setPointsForModal(round.lastEvent.pointsEarned)
        break
      case 'incorrect':
        sound.playIncorrect()
        setMascotMessage(pickMascotLine('onMistake'))
        setMascotMood('sad')
        break
      case 'hint':
        sound.playHint()
        setMascotMessage(pickMascotLine('onHintUsed'))
        break
      case 'streak':
        sound.playStreak()
        setMascotMessage(pickMascotLine('onStreak'))
        break
      case 'levelComplete':
        sound.playLevelComplete()
        onLevelComplete(round.lastEvent.stars, round.score, round.bestStreak)
        break
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [round.lastEvent])

  const handleDragStart = (_event: DragStartEvent) => {
    sound.playTilePickup()
    setActiveDragId(_event.active.id as string)
  }

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveDragId(null)
    if (event.over) sound.playTileSnap()
    round.handleDragEnd(event)
  }

  const handleDragCancel = () => {
    setActiveDragId(null)
  }

  if (!round.currentCombo) return null

  const activeMorpheme = activeDragId ? getMorphemeById(activeDragId) : null

  return (
    <div className="flex min-h-screen flex-col gap-6 bg-gradient-to-b from-indigo-100 to-white p-6">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onExit}
          className="rounded-full bg-white px-4 py-2 font-bold text-slate-500 shadow"
        >
          ← Map
        </button>
        <ScoreHUD score={round.score} streak={round.streak} wordIndex={round.wordIndex} totalWords={round.totalWords} />
      </div>

      <MascotBanner message={mascotMessage} mood={mascotMood} />

      <div className="flex min-h-[2.5rem] justify-center">
        <FeedbackBanner visible={round.feedback === 'incorrect'} message="Not quite — try again!" />
      </div>

      <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd} onDragCancel={handleDragCancel}>
        <WordAssemblyArea
          requiredSlotTypes={round.requiredSlotTypes}
          slots={round.slots}
          onRemoveSlot={round.removeFromSlot}
          shakeSlotType={round.shakeSlotType}
          hintSlotType={round.hintTarget?.slotType ?? null}
        />
        <MorphemeTray tiles={round.trayTiles} hintedMorphemeId={round.hintTarget?.morphemeId ?? null} />
        <DragOverlay>
          {activeMorpheme ? (
            <div
              className={`${activeMorpheme.color} scale-110 rounded-2xl px-4 py-3 text-lg font-extrabold text-white shadow-xl`}
            >
              <span className="mr-1">{activeMorpheme.emoji}</span>
              {activeMorpheme.text}
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>

      <MeaningPreview requiredSlotTypes={round.requiredSlotTypes} slots={round.slots} />

      <div className="flex justify-center">
        <HintButton onHint={round.useHint} disabled={round.feedback !== 'idle'} />
      </div>

      {round.feedback === 'correct' && round.lastCorrectCombo && (
        <WordRevealModal
          combo={round.lastCorrectCombo}
          pointsEarned={pointsForModal}
          isLastWord={round.wordIndex + 1 >= round.totalWords}
          onNext={round.advanceToNext}
        />
      )}
    </div>
  )
}
