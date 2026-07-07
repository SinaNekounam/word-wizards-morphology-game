import { useState } from 'react'
import { GameProgressProvider, useGameProgress } from './context/GameProgressContext'
import { LevelMapScreen } from './screens/LevelMapScreen'
import { LevelScreen } from './screens/LevelScreen'
import { LevelCompleteScreen } from './screens/LevelCompleteScreen'
import { AudioSettings } from './components/AudioSettings'
import { getLevelById } from './data/levels'

type Screen = { name: 'map' } | { name: 'level'; levelId: string } | { name: 'complete'; levelId: string; stars: 0 | 1 | 2 | 3; score: number; bestStreak: number }

function GameShell() {
  const { completeLevel } = useGameProgress()
  const [screen, setScreen] = useState<Screen>({ name: 'map' })
  const [attemptKey, setAttemptKey] = useState(0)

  const goToLevel = (levelId: string) => {
    setAttemptKey((k) => k + 1)
    setScreen({ name: 'level', levelId })
  }

  if (screen.name === 'map') {
    return <LevelMapScreen onSelectLevel={goToLevel} />
  }

  if (screen.name === 'level') {
    const level = getLevelById(screen.levelId)
    if (!level) return <LevelMapScreen onSelectLevel={goToLevel} />
    return (
      <LevelScreen
        key={attemptKey}
        level={level}
        onLevelComplete={(stars, score, bestStreak) => {
          completeLevel(level.id, stars, score, bestStreak)
          setScreen({ name: 'complete', levelId: level.id, stars, score, bestStreak })
        }}
        onExit={() => setScreen({ name: 'map' })}
      />
    )
  }

  const level = getLevelById(screen.levelId)
  if (!level) return <LevelMapScreen onSelectLevel={goToLevel} />

  return (
    <LevelCompleteScreen
      level={level}
      stars={screen.stars}
      scoreEarned={screen.score}
      bestStreak={screen.bestStreak}
      onNextLevel={goToLevel}
      onReplay={() => goToLevel(level.id)}
      onBackToMap={() => setScreen({ name: 'map' })}
    />
  )
}

function App() {
  return (
    <GameProgressProvider>
      <AudioSettings />
      <GameShell />
    </GameProgressProvider>
  )
}

export default App
