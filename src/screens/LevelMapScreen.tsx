import { WORLDS, getLevelById } from '../data/levels'
import { useGameProgress } from '../context/GameProgressContext'
import { LevelNode } from '../components/LevelNode'

interface LevelMapScreenProps {
  onSelectLevel: (levelId: string) => void
}

export function LevelMapScreen({ onSelectLevel }: LevelMapScreenProps) {
  const { progress, isLevelUnlocked } = useGameProgress()

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-100 to-white p-6">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 flex items-center justify-between rounded-full bg-white/80 px-6 py-3 shadow">
          <h1 className="text-2xl font-extrabold text-indigo-600">🤖 Word Wizards</h1>
          <div className="flex items-center gap-4 font-bold text-slate-600">
            <span>⭐ {progress.totalScore}</span>
            <span>✨ {progress.currentCurrency}</span>
          </div>
        </div>

        {WORLDS.map((world) => (
          <div key={world.id} className="mb-8">
            <h2 className="mb-1 text-xl font-extrabold text-slate-700">{world.title}</h2>
            <p className="mb-4 text-sm text-slate-500">{world.theme}</p>
            <div className="flex flex-wrap gap-4">
              {world.levelIds.map((levelId) => {
                const level = getLevelById(levelId)
                if (!level) return null
                return (
                  <LevelNode
                    key={level.id}
                    level={level}
                    stars={progress.starsByLevelId[level.id] ?? 0}
                    locked={!isLevelUnlocked(level.id)}
                    onClick={() => onSelectLevel(level.id)}
                  />
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
