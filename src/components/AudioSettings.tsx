import { useState } from 'react'
import { isMuted, setMuted, playClick } from '../utils/sound'

export function AudioSettings() {
  const [muted, setMutedState] = useState(() => isMuted())

  const toggle = () => {
    const next = !muted
    setMuted(next)
    setMutedState(next)
    if (!next) playClick()
  }

  return (
    <button
      type="button"
      onClick={toggle}
      title={muted ? 'Unmute sound' : 'Mute sound'}
      className="fixed right-4 top-4 z-40 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-xl shadow-md"
    >
      {muted ? '🔇' : '🔊'}
    </button>
  )
}
