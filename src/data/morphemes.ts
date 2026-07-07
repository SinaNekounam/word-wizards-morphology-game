import type { Morpheme } from './types'

const PREFIX_COLOR = 'bg-sky-400'
const ROOT_COLOR = 'bg-amber-300'
const SUFFIX_COLOR = 'bg-emerald-400'

export const MORPHEMES: Morpheme[] = [
  // prefixes
  { id: 'un', text: 'un', type: 'prefix', meaning: 'not / opposite of', color: PREFIX_COLOR, emoji: '🚫' },
  { id: 're', text: 're', type: 'prefix', meaning: 'again', color: PREFIX_COLOR, emoji: '🔁' },
  { id: 'pre', text: 'pre', type: 'prefix', meaning: 'before', color: PREFIX_COLOR, emoji: '⏪' },
  { id: 'dis', text: 'dis', type: 'prefix', meaning: 'not / away', color: PREFIX_COLOR, emoji: '❌' },
  { id: 'mis', text: 'mis', type: 'prefix', meaning: 'wrongly', color: PREFIX_COLOR, emoji: '⚠️' },
  { id: 'non', text: 'non', type: 'prefix', meaning: 'not', color: PREFIX_COLOR, emoji: '🛑' },

  // roots / bases
  { id: 'play', text: 'play', type: 'root', meaning: 'to have fun', color: ROOT_COLOR, emoji: '🎮' },
  { id: 'happy', text: 'happy', type: 'root', meaning: 'feeling good', color: ROOT_COLOR, emoji: '😊' },
  { id: 'kind', text: 'kind', type: 'root', meaning: 'nice to others', color: ROOT_COLOR, emoji: '💛' },
  { id: 'read', text: 'read', type: 'root', meaning: 'look at words', color: ROOT_COLOR, emoji: '📖' },
  { id: 'fair', text: 'fair', type: 'root', meaning: 'equal and right', color: ROOT_COLOR, emoji: '⚖️' },
  { id: 'like', text: 'like', type: 'root', meaning: 'to enjoy something', color: ROOT_COLOR, emoji: '👍' },
  { id: 'help', text: 'help', type: 'root', meaning: 'to lend a hand', color: ROOT_COLOR, emoji: '🤝' },
  { id: 'lock', text: 'lock', type: 'root', meaning: 'to keep something shut', color: ROOT_COLOR, emoji: '🔒' },
  { id: 'wash', text: 'wash', type: 'root', meaning: 'to clean with water', color: ROOT_COLOR, emoji: '🧼' },
  { id: 'use', text: 'use', type: 'root', meaning: 'to make something do a job', color: ROOT_COLOR, emoji: '🔧' },
  { id: 'view', text: 'view', type: 'root', meaning: 'to look at', color: ROOT_COLOR, emoji: '👀' },
  { id: 'agree', text: 'agree', type: 'root', meaning: 'to think the same way', color: ROOT_COLOR, emoji: '🤗' },
  { id: 'build', text: 'build', type: 'root', meaning: 'to make something', color: ROOT_COLOR, emoji: '🏗️' },
  { id: 'cover', text: 'cover', type: 'root', meaning: 'to put something on top', color: ROOT_COLOR, emoji: '📦' },
  { id: 'stop', text: 'stop', type: 'root', meaning: 'to not move anymore', color: ROOT_COLOR, emoji: '🖐️' },

  // suffixes
  { id: 'er', text: 'er', type: 'suffix', meaning: 'a person who does it', color: SUFFIX_COLOR, emoji: '🧑' },
  { id: 'ness', text: 'ness', type: 'suffix', meaning: 'the state of being', color: SUFFIX_COLOR, emoji: '✨' },
  { id: 'ful', text: 'ful', type: 'suffix', meaning: 'full of', color: SUFFIX_COLOR, emoji: '💫' },
  { id: 'less', text: 'less', type: 'suffix', meaning: 'without', color: SUFFIX_COLOR, emoji: '🕳️' },
  { id: 'able', text: 'able', type: 'suffix', meaning: 'can be done', color: SUFFIX_COLOR, emoji: '✅' },
  { id: 'ment', text: 'ment', type: 'suffix', meaning: 'the act or result of', color: SUFFIX_COLOR, emoji: '📋' },
]

export function getMorphemeById(id: string): Morpheme | undefined {
  return MORPHEMES.find((m) => m.id === id)
}
