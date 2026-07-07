export type MascotEvent =
  | 'onCorrect'
  | 'onMistake'
  | 'onStreak'
  | 'onHintUsed'
  | 'onLevelComplete3Star'
  | 'onLevelComplete2Star'
  | 'onLevelComplete1Star'
  | 'onLevelStart'

export const MASCOT_LINES: Record<MascotEvent, string[]> = {
  onCorrect: [
    'Yes! You built it!',
    'Word power activated!',
    "That's exactly right!",
    'Nailed it!',
  ],
  onMistake: [
    "Almost! Let's try that again.",
    "Oops, not quite — you've got this!",
    'Close one! Try a different block.',
    'Hmm, those blocks want a different partner.',
  ],
  onStreak: [
    "You're on fire! Keep going!",
    'Streak power! Amazing work!',
    'Wow, three in a row!',
  ],
  onHintUsed: [
    'Here, let me light the way!',
    'Peek at this — it might help!',
  ],
  onLevelComplete3Star: [
    'Perfect score! You are a true Word Wizard!',
    'Three stars! Incredible work!',
  ],
  onLevelComplete2Star: [
    'Great job! So close to perfect!',
    'Two stars — nicely done!',
  ],
  onLevelComplete1Star: [
    'You did it! Practice makes perfect.',
    'Level complete! Let\'s try for more stars next time.',
  ],
  onLevelStart: [
    "Let's build some words!",
    'Ready to snap some blocks together?',
    'Pick a block to get started!',
  ],
}

export function pickMascotLine(event: MascotEvent): string {
  const lines = MASCOT_LINES[event]
  return lines[Math.floor(Math.random() * lines.length)]
}
