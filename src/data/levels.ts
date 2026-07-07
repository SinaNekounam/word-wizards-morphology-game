import type { LevelDef, WorldDef, StarThresholds } from './types'

const STANDARD_THRESHOLDS: StarThresholds = { 3: 0, 2: 2, 1: 4 }

export const LEVELS: LevelDef[] = [
  // World 1 — Prefix & Base Camp
  { id: 'w1-l1', worldId: 'world-1', title: 'Meet the Blocks', targetComboIds: ['replay', 'player', 'kindness', 'helper'], starThresholds: STANDARD_THRESHOLDS },
  { id: 'w1-l2', worldId: 'world-1', title: 'Undo It!', targetComboIds: ['unhappy', 'unfair', 'dislike', 'unlock'], starThresholds: STANDARD_THRESHOLDS, unlockRequires: 'w1-l1' },
  { id: 'w1-l3', worldId: 'world-1', title: 'Full of It', targetComboIds: ['playful', 'helpful', 'happiness', 'useless'], starThresholds: STANDARD_THRESHOLDS, unlockRequires: 'w1-l2' },
  { id: 'w1-l4', worldId: 'world-1', title: 'Read It Again', targetComboIds: ['reread', 'reader', 'rewash', 'unlock'], starThresholds: STANDARD_THRESHOLDS, unlockRequires: 'w1-l3' },
  { id: 'w1-l5', worldId: 'world-1', title: 'Camp Challenge', targetComboIds: ['replay', 'unhappy', 'helpful', 'kindness', 'useless'], starThresholds: STANDARD_THRESHOLDS, unlockRequires: 'w1-l4' },

  // World 2 — Triple Word Tower
  { id: 'w2-l1', worldId: 'world-2', title: 'Sneak Peek', targetComboIds: ['preview', 'disagree', 'uncover'], starThresholds: STANDARD_THRESHOLDS, unlockRequires: 'w1-l5' },
  { id: 'w2-l2', worldId: 'world-2', title: 'Rebuild & Reuse', targetComboIds: ['rebuild', 'misuse', 'nonstop', 'agreement'], starThresholds: STANDARD_THRESHOLDS, unlockRequires: 'w2-l1' },
  { id: 'w2-l3', worldId: 'world-2', title: 'Triple Trouble', targetComboIds: ['unhappiness', 'unreadable'], starThresholds: STANDARD_THRESHOLDS, unlockRequires: 'w2-l2' },
  { id: 'w2-l4', worldId: 'world-2', title: 'Triple Trouble II', targetComboIds: ['unhelpful', 'unplayable', 'unkindness'], starThresholds: STANDARD_THRESHOLDS, unlockRequires: 'w2-l3' },
  { id: 'w2-l5', worldId: 'world-2', title: 'Word Tower Finale', targetComboIds: ['disagreement', 'unhappiness', 'unreadable', 'unhelpful'], starThresholds: STANDARD_THRESHOLDS, unlockRequires: 'w2-l4' },
]

export const WORLDS: WorldDef[] = [
  { id: 'world-1', title: 'Prefix & Base Camp', theme: 'Build simple word-bots in the workshop', levelIds: ['w1-l1', 'w1-l2', 'w1-l3', 'w1-l4', 'w1-l5'] },
  { id: 'world-2', title: 'Triple Word Tower', theme: 'Stack three blocks to build mega word-bots', levelIds: ['w2-l1', 'w2-l2', 'w2-l3', 'w2-l4', 'w2-l5'] },
]

export function getLevelById(id: string): LevelDef | undefined {
  return LEVELS.find((l) => l.id === id)
}

export function getWorldById(id: string): WorldDef | undefined {
  return WORLDS.find((w) => w.id === id)
}

export function getNextLevel(levelId: string): LevelDef | undefined {
  const index = LEVELS.findIndex((l) => l.id === levelId)
  if (index === -1 || index === LEVELS.length - 1) return undefined
  return LEVELS[index + 1]
}
