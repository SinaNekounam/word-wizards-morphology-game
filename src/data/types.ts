export type MorphemeType = 'prefix' | 'root' | 'suffix'

export interface Morpheme {
  id: string
  text: string
  type: MorphemeType
  meaning: string
  color: string
  emoji: string
}

export interface WordCombo {
  id: string
  morphemeIds: string[]
  resultWord: string
  kidDefinition: string
  emoji: string
  exampleSentence: string
  difficulty: 1 | 2 | 3
}

export interface StarThresholds {
  3: number
  2: number
  1: number
}

export interface LevelDef {
  id: string
  worldId: string
  title: string
  targetComboIds: string[]
  starThresholds: StarThresholds
  unlockRequires?: string
}

export interface WorldDef {
  id: string
  title: string
  theme: string
  levelIds: string[]
}
