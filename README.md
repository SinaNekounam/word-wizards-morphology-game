# Word Wizards 🤖✨

A visual, gamified morphology game that teaches kids (ages 7–11) how prefixes,
roots, and suffixes combine to build words — and change their meaning.

Drag prefix/root/suffix tiles onto **Blip the robot** to assemble real words.
Watch the meaning build up live as each piece snaps into place, earn stars and
streak bonuses, and unlock new levels across two worlds:

- **Prefix & Base Camp** — simple two-piece words (`re` + `play` = *replay*)
- **Triple Word Tower** — full prefix + root + suffix words (`un` + `happy` + `ness` = *unhappiness*)

## Play locally

```bash
npm install
npm run dev
```

Then open the printed local URL in your browser.

## Tech stack

- React 19 + TypeScript + Vite
- [`@dnd-kit`](https://dndkit.com/) for accessible drag-and-drop (mouse, touch, keyboard)
- [Framer Motion](https://www.framer.com/motion/) for animations
- [`canvas-confetti`](https://github.com/catdad/canvas-confetti) for celebrations
- Tailwind CSS v4
- Synthesized sound effects via the Web Audio API (no external audio assets)
- Progress saved locally via `localStorage` — no backend required

## Project structure

- `src/data/` — morphemes, word combos, levels/worlds, and mascot dialogue (all easy to extend)
- `src/hooks/useLevelRound.ts` — the core per-word game loop
- `src/components/` — drag-and-drop primitives, HUD, feedback, and modals
- `src/screens/` — level map, level play, and level-complete screens
- `src/context/GameProgressContext.tsx` — persisted player progress
