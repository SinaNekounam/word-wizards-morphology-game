import { useCallback, useEffect, useMemo, useState } from 'react'
import type { DragEndEvent } from '@dnd-kit/core'
import type { LevelDef, Morpheme, MorphemeType, WordCombo } from '../data/types'
import { getWordComboById } from '../data/words'
import { MORPHEMES, getMorphemeById } from '../data/morphemes'
import { findComboByMorphemeSequence, getMorphemesByIds } from '../utils/morphology'

const BASE_POINTS = 100
const MISTAKE_PENALTY = 20
const HINT_PENALTY = 15
const MIN_POINTS = 20
const STREAK_THRESHOLD = 3
const STREAK_MULTIPLIER = 1.5

export type GameEvent =
  | { type: 'correct'; nonce: number; pointsEarned: number; streakBonus: boolean }
  | { type: 'incorrect'; nonce: number }
  | { type: 'hint'; nonce: number }
  | { type: 'streak'; nonce: number }
  | { type: 'levelComplete'; nonce: number; stars: 0 | 1 | 2 | 3 }
  | null

function shuffle<T>(items: T[]): T[] {
  const arr = [...items]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

function buildTrayForCombo(combo: WordCombo): Morpheme[] {
  const correctMorphemes = getMorphemesByIds(combo.morphemeIds)
  const requiredTypes = new Set(correctMorphemes.map((m) => m.type))
  const distractorPool = MORPHEMES.filter(
    (m) => !combo.morphemeIds.includes(m.id) && requiredTypes.has(m.type),
  )
  const distractorCount = Math.min(2, distractorPool.length)
  const distractors = shuffle(distractorPool).slice(0, distractorCount)
  return shuffle([...correctMorphemes, ...distractors])
}

function computeStars(effectivePenaltyCount: number, thresholds: LevelDef['starThresholds']): 0 | 1 | 2 | 3 {
  if (effectivePenaltyCount <= thresholds[3]) return 3
  if (effectivePenaltyCount <= thresholds[2]) return 2
  if (effectivePenaltyCount <= thresholds[1]) return 1
  return 0
}

export function useLevelRound(level: LevelDef) {
  const [wordIndex, setWordIndex] = useState(0)
  const [slots, setSlots] = useState<Partial<Record<MorphemeType, string | null>>>({})
  const [trayTiles, setTrayTiles] = useState<Morpheme[]>([])
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'incorrect'>('idle')
  const [shakeSlotType, setShakeSlotType] = useState<MorphemeType | null>(null)
  const [hintTarget, setHintTarget] = useState<{ morphemeId: string; slotType: MorphemeType } | null>(null)
  const [mistakesThisWord, setMistakesThisWord] = useState(0)
  const [hintUsedThisWord, setHintUsedThisWord] = useState(false)
  const [totalPenalty, setTotalPenalty] = useState(0)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [bestStreak, setBestStreak] = useState(0)
  const [levelComplete, setLevelComplete] = useState(false)
  const [finalStars, setFinalStars] = useState<0 | 1 | 2 | 3>(0)
  const [lastEvent, setLastEvent] = useState<GameEvent>(null)
  const [lastCorrectCombo, setLastCorrectCombo] = useState<WordCombo | null>(null)

  const currentCombo = useMemo(
    () => getWordComboById(level.targetComboIds[wordIndex]),
    [level, wordIndex],
  )

  const requiredSlotTypes = useMemo<MorphemeType[]>(() => {
    if (!currentCombo) return []
    return getMorphemesByIds(currentCombo.morphemeIds).map((m) => m.type)
  }, [currentCombo])

  const resetForWord = useCallback(() => {
    if (!currentCombo) return
    setSlots(Object.fromEntries(requiredSlotTypes.map((t) => [t, null])))
    setTrayTiles(buildTrayForCombo(currentCombo))
    setFeedback('idle')
    setShakeSlotType(null)
    setHintTarget(null)
    setMistakesThisWord(0)
    setHintUsedThisWord(false)
  }, [currentCombo, requiredSlotTypes])

  useEffect(() => {
    resetForWord()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wordIndex, level])

  const emitEvent = (event: GameEvent) => setLastEvent(event)

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event
      if (!over || feedback !== 'idle') return

      const draggedType = active.data.current?.morphemeType as MorphemeType | undefined
      const slotType = (over.id as string).replace('slot-', '') as MorphemeType
      if (!draggedType || !requiredSlotTypes.includes(slotType)) return
      if (draggedType !== slotType) {
        setShakeSlotType(slotType)
        setTimeout(() => setShakeSlotType(null), 400)
        return
      }

      const draggedId = active.id as string
      const draggedMorpheme = getMorphemeById(draggedId)
      if (!draggedMorpheme || !currentCombo) return

      // Compute next state synchronously from the current closure values (not via
      // functional setState updaters) — updater callbacks are double-invoked by
      // React StrictMode to check purity, which would duplicate the side effects
      // (scoring, sound/mascot events) triggered below.
      const previousOccupant = slots[slotType] ?? null
      const nextSlots = { ...slots, [slotType]: draggedId }

      const withoutDragged = trayTiles.filter((t) => t.id !== draggedId)
      const nextTray = previousOccupant
        ? [...withoutDragged, getMorphemeById(previousOccupant)].filter((m): m is Morpheme => m !== undefined)
        : withoutDragged

      setSlots(nextSlots)
      setTrayTiles(nextTray)

      const allFilled = requiredSlotTypes.every((t) => nextSlots[t])
      if (!allFilled) return

      const orderedIds = requiredSlotTypes.map((t) => nextSlots[t] as string)
      const match = findComboByMorphemeSequence(orderedIds)

      if (match && match.id === currentCombo.id) {
        const streakBonus = streak >= STREAK_THRESHOLD
        const rawPoints = BASE_POINTS - mistakesThisWord * MISTAKE_PENALTY - (hintUsedThisWord ? HINT_PENALTY : 0)
        const pointsEarned = Math.round(Math.max(MIN_POINTS, rawPoints) * (streakBonus ? STREAK_MULTIPLIER : 1))
        const wordPenalty = mistakesThisWord + (hintUsedThisWord ? 1 : 0)
        const nextStreak = wordPenalty === 0 ? streak + 1 : 0

        setTotalPenalty((p) => p + wordPenalty)
        setScore((s) => s + pointsEarned)
        setFeedback('correct')
        setLastCorrectCombo(currentCombo)
        setStreak(nextStreak)
        setBestStreak((best) => Math.max(best, nextStreak))

        if (nextStreak > 0 && nextStreak % STREAK_THRESHOLD === 0) {
          emitEvent({ type: 'streak', nonce: Date.now() })
        }
        emitEvent({ type: 'correct', nonce: Date.now(), pointsEarned, streakBonus })
      } else {
        setFeedback('incorrect')
        setStreak(0)
        emitEvent({ type: 'incorrect', nonce: Date.now() })
        setTimeout(() => {
          setSlots(Object.fromEntries(requiredSlotTypes.map((t) => [t, null])))
          setTrayTiles(buildTrayForCombo(currentCombo))
          setFeedback('idle')
          setMistakesThisWord((m) => m + 1)
        }, 700)
      }
    },
    [requiredSlotTypes, currentCombo, feedback, mistakesThisWord, hintUsedThisWord, streak, slots, trayTiles],
  )

  const useHint = useCallback(() => {
    if (hintUsedThisWord || !currentCombo || feedback !== 'idle') return
    const emptySlotType = requiredSlotTypes.find((t) => !slots[t])
    if (!emptySlotType) return
    const indexInCombo = requiredSlotTypes.indexOf(emptySlotType)
    const morphemeId = currentCombo.morphemeIds[indexInCombo]
    setHintTarget({ morphemeId, slotType: emptySlotType })
    setHintUsedThisWord(true)
    emitEvent({ type: 'hint', nonce: Date.now() })
    setTimeout(() => setHintTarget(null), 2000)
  }, [hintUsedThisWord, currentCombo, requiredSlotTypes, slots, feedback])

  const removeFromSlot = useCallback(
    (slotType: MorphemeType) => {
      if (feedback !== 'idle') return
      const morphemeId = slots[slotType]
      if (!morphemeId) return
      const morpheme = getMorphemeById(morphemeId)
      if (morpheme) setTrayTiles((tray) => [...tray, morpheme])
      setSlots({ ...slots, [slotType]: null })
    },
    [feedback, slots],
  )

  const advanceToNext = useCallback(() => {
    setFeedback('idle')
    setLastCorrectCombo(null)
    if (wordIndex + 1 >= level.targetComboIds.length) {
      const stars = computeStars(totalPenalty, level.starThresholds)
      setFinalStars(stars)
      setLevelComplete(true)
      emitEvent({ type: 'levelComplete', nonce: Date.now(), stars })
    } else {
      setWordIndex((i) => i + 1)
    }
  }, [wordIndex, level, totalPenalty])

  return {
    currentCombo,
    requiredSlotTypes,
    slots,
    trayTiles,
    feedback,
    shakeSlotType,
    hintTarget,
    score,
    streak,
    bestStreak,
    wordIndex,
    totalWords: level.targetComboIds.length,
    levelComplete,
    finalStars,
    lastEvent,
    lastCorrectCombo,
    handleDragEnd,
    useHint,
    advanceToNext,
    removeFromSlot,
  }
}
