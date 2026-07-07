// Synthesized sound effects via the Web Audio API — keeps the game fully
// self-contained with no external audio asset files to source or license.

const MUTED_STORAGE_KEY = 'wordwizards.audioMuted'

let audioCtx: AudioContext | null = null
let muted = localStorage.getItem(MUTED_STORAGE_KEY) === 'true'

function getContext(): AudioContext | null {
  if (muted) return null
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AudioContextClass) return null
    audioCtx = new AudioContextClass()
  }
  if (audioCtx.state === 'suspended') void audioCtx.resume()
  return audioCtx
}

export function setMuted(value: boolean): void {
  muted = value
  localStorage.setItem(MUTED_STORAGE_KEY, String(value))
}

export function isMuted(): boolean {
  return muted
}

function tone(freq: number, startOffset: number, duration: number, ctx: AudioContext, type: OscillatorType = 'sine', gainPeak = 0.15) {
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = type
  osc.frequency.value = freq
  const start = ctx.currentTime + startOffset
  gain.gain.setValueAtTime(0, start)
  gain.gain.linearRampToValueAtTime(gainPeak, start + 0.02)
  gain.gain.exponentialRampToValueAtTime(0.001, start + duration)
  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.start(start)
  osc.stop(start + duration + 0.02)
}

export function playTilePickup(): void {
  const ctx = getContext()
  if (!ctx) return
  tone(500, 0, 0.08, ctx, 'triangle', 0.08)
}

export function playTileSnap(): void {
  const ctx = getContext()
  if (!ctx) return
  tone(700, 0, 0.1, ctx, 'square', 0.1)
}

export function playCorrect(): void {
  const ctx = getContext()
  if (!ctx) return
  tone(523.25, 0, 0.15, ctx)
  tone(659.25, 0.1, 0.15, ctx)
  tone(783.99, 0.2, 0.25, ctx)
}

export function playIncorrect(): void {
  const ctx = getContext()
  if (!ctx) return
  tone(220, 0, 0.25, ctx, 'sawtooth', 0.08)
}

export function playHint(): void {
  const ctx = getContext()
  if (!ctx) return
  tone(880, 0, 0.12, ctx, 'sine', 0.08)
  tone(1046.5, 0.08, 0.12, ctx, 'sine', 0.08)
}

export function playStreak(): void {
  const ctx = getContext()
  if (!ctx) return
  tone(659.25, 0, 0.1, ctx)
  tone(880, 0.08, 0.1, ctx)
  tone(1174.66, 0.16, 0.2, ctx)
}

export function playLevelComplete(): void {
  const ctx = getContext()
  if (!ctx) return
  ;[523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => tone(freq, i * 0.12, 0.3, ctx))
}

export function playClick(): void {
  const ctx = getContext()
  if (!ctx) return
  tone(400, 0, 0.06, ctx, 'triangle', 0.06)
}
