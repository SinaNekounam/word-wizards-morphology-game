import type { WordCombo } from './types'

export const WORD_COMBOS: WordCombo[] = [
  // difficulty 1 — simple 2-piece words
  { id: 'replay', morphemeIds: ['re', 'play'], resultWord: 'replay', kidDefinition: 'to play again', emoji: '🔁🎮', exampleSentence: "Let's replay that level!", difficulty: 1 },
  { id: 'player', morphemeIds: ['play', 'er'], resultWord: 'player', kidDefinition: 'someone who plays', emoji: '🎮🧑', exampleSentence: 'She is a great player.', difficulty: 1 },
  { id: 'unhappy', morphemeIds: ['un', 'happy'], resultWord: 'unhappy', kidDefinition: 'feeling sad, not happy', emoji: '😢', exampleSentence: 'He felt unhappy in the rain.', difficulty: 1 },
  { id: 'kindness', morphemeIds: ['kind', 'ness'], resultWord: 'kindness', kidDefinition: 'being kind to others', emoji: '💛✨', exampleSentence: 'Her kindness made everyone smile.', difficulty: 1 },
  { id: 'happiness', morphemeIds: ['happy', 'ness'], resultWord: 'happiness', kidDefinition: 'the feeling of joy', emoji: '😄✨', exampleSentence: 'Puppies bring me happiness.', difficulty: 1 },
  { id: 'playful', morphemeIds: ['play', 'ful'], resultWord: 'playful', kidDefinition: 'full of fun and play', emoji: '🎈', exampleSentence: 'The playful puppy chased its tail.', difficulty: 1 },
  { id: 'reread', morphemeIds: ['re', 'read'], resultWord: 'reread', kidDefinition: 'to read again', emoji: '🔁📖', exampleSentence: 'I want to reread my favorite book.', difficulty: 1 },
  { id: 'reader', morphemeIds: ['read', 'er'], resultWord: 'reader', kidDefinition: 'someone who reads', emoji: '📖🧑', exampleSentence: 'My sister is a fast reader.', difficulty: 1 },
  { id: 'unfair', morphemeIds: ['un', 'fair'], resultWord: 'unfair', kidDefinition: 'not fair or right', emoji: '⚖️🚫', exampleSentence: "It's unfair to skip the line.", difficulty: 1 },
  { id: 'dislike', morphemeIds: ['dis', 'like'], resultWord: 'dislike', kidDefinition: 'to not like something', emoji: '👎', exampleSentence: 'I dislike getting up early.', difficulty: 1 },
  { id: 'helper', morphemeIds: ['help', 'er'], resultWord: 'helper', kidDefinition: 'someone who helps', emoji: '🤝🧑', exampleSentence: 'He is my best helper.', difficulty: 1 },
  { id: 'helpful', morphemeIds: ['help', 'ful'], resultWord: 'helpful', kidDefinition: 'full of help', emoji: '🤗💫', exampleSentence: 'Thanks for being so helpful!', difficulty: 1 },
  { id: 'unlock', morphemeIds: ['un', 'lock'], resultWord: 'unlock', kidDefinition: 'to open something locked', emoji: '🔓', exampleSentence: 'Use the key to unlock the door.', difficulty: 1 },
  { id: 'rewash', morphemeIds: ['re', 'wash'], resultWord: 'rewash', kidDefinition: 'to wash again', emoji: '🔁🧼', exampleSentence: 'The shirt was still dirty, so I had to rewash it.', difficulty: 1 },
  { id: 'useless', morphemeIds: ['use', 'less'], resultWord: 'useless', kidDefinition: 'not useful at all', emoji: '🔧🕳️', exampleSentence: 'A broken pencil is useless.', difficulty: 1 },

  // difficulty 2 — trickier 2-piece words
  { id: 'preview', morphemeIds: ['pre', 'view'], resultWord: 'preview', kidDefinition: 'to look at something before it happens', emoji: '⏪👀', exampleSentence: 'We watched a preview of the movie.', difficulty: 2 },
  { id: 'disagree', morphemeIds: ['dis', 'agree'], resultWord: 'disagree', kidDefinition: 'to not agree', emoji: '🙅', exampleSentence: 'We disagree about the best pizza topping.', difficulty: 2 },
  { id: 'rebuild', morphemeIds: ['re', 'build'], resultWord: 'rebuild', kidDefinition: 'to build again', emoji: '🔁🏗️', exampleSentence: 'They will rebuild the sandcastle.', difficulty: 2 },
  { id: 'misuse', morphemeIds: ['mis', 'use'], resultWord: 'misuse', kidDefinition: 'to use something the wrong way', emoji: '⚠️🔧', exampleSentence: "Don't misuse the scissors.", difficulty: 2 },
  { id: 'uncover', morphemeIds: ['un', 'cover'], resultWord: 'uncover', kidDefinition: 'to remove what is covering something', emoji: '🚫📦', exampleSentence: 'She began to uncover the hidden box.', difficulty: 2 },
  { id: 'nonstop', morphemeIds: ['non', 'stop'], resultWord: 'nonstop', kidDefinition: 'never stopping', emoji: '🛑🖐️', exampleSentence: 'The music played nonstop all day.', difficulty: 2 },
  { id: 'agreement', morphemeIds: ['agree', 'ment'], resultWord: 'agreement', kidDefinition: 'when people agree on something', emoji: '🤗📋', exampleSentence: 'We made an agreement to share the toys.', difficulty: 2 },

  // difficulty 3 — full prefix + root + suffix words
  { id: 'unhappiness', morphemeIds: ['un', 'happy', 'ness'], resultWord: 'unhappiness', kidDefinition: 'the feeling of not being happy', emoji: '😢✨', exampleSentence: 'The rain caused some unhappiness.', difficulty: 3 },
  { id: 'unreadable', morphemeIds: ['un', 'read', 'able'], resultWord: 'unreadable', kidDefinition: 'cannot be read', emoji: '🚫📖', exampleSentence: 'His messy writing was unreadable.', difficulty: 3 },
  { id: 'unhelpful', morphemeIds: ['un', 'help', 'ful'], resultWord: 'unhelpful', kidDefinition: 'not helpful at all', emoji: '🚫🤗', exampleSentence: 'That answer was unhelpful.', difficulty: 3 },
  { id: 'unplayable', morphemeIds: ['un', 'play', 'able'], resultWord: 'unplayable', kidDefinition: 'cannot be played', emoji: '🚫🎮', exampleSentence: 'The muddy field was unplayable.', difficulty: 3 },
  { id: 'unkindness', morphemeIds: ['un', 'kind', 'ness'], resultWord: 'unkindness', kidDefinition: 'the state of not being kind', emoji: '🚫💛', exampleSentence: 'Unkindness has no place at our school.', difficulty: 3 },
  { id: 'disagreement', morphemeIds: ['dis', 'agree', 'ment'], resultWord: 'disagreement', kidDefinition: 'when people do not agree', emoji: '🙅📋', exampleSentence: 'They had a small disagreement about the game.', difficulty: 3 },
]

export function getWordComboById(id: string): WordCombo | undefined {
  return WORD_COMBOS.find((w) => w.id === id)
}
