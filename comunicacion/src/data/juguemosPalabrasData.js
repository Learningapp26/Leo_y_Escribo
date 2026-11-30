import { mImagePool } from './mData.js'
import { lImagePool } from './lImagenes.js'
import { sSoundStartChoices } from './sData.js'
import { rSoundExercises } from './rLessonData.js'
import { pImagePool } from './pData.js'
import { tImagePool } from './tData.js'
import { nInitialPairMatching, nSoundIntro } from './nData.js'

export const JUGUEMOS_PALABRAS_ID = 'juguemos-palabras'
export const JUGUEMOS_INSTRUCTION = 'Primero escucha y elige la imagen. Después, escucha y elige la palabra escrita. Puedes volver a escuchar cuando lo necesites.'

// El repaso utiliza las mismas palabras e ilustraciones de las lecciones de U1.
// Se evitan nombres propios: una imagen de una persona no permite identificar su nombre.
const REVIEW_WORD_IDS = new Set([
  'mama', 'mano', 'miel', 'mariposa', 'luna', 'lana', 'sapo', 'silla',
  'rosa', 'rama', 'risa', 'toro', 'puma', 'pala', 'pie', 'tamal', 'tela',
  'mono', 'pino', 'nena', 'nene', 'naranja', 'nariz', 'nube',
])
const lessonWords = [
  ...mImagePool,
  ...lImagePool,
  ...sSoundStartChoices,
  ...rSoundExercises,
  ...pImagePool,
  ...tImagePool,
  ...nInitialPairMatching.items,
  ...nSoundIntro.exampleWords,
]

export const JUGUEMOS_PICTURE_WORDS = [...new Map(lessonWords
  .filter((item) => REVIEW_WORD_IDS.has(item.id))
  .map((item) => [item.id, {
    id: item.id,
    word: item.word ?? item.name,
    image: item.image,
    imageAlt: item.word ?? item.name,
  }])).values()]

// Ambas etapas repasan el mismo vocabulario conocido.
export const JUGUEMOS_READING_WORDS = JUGUEMOS_PICTURE_WORDS.map((item) => item.word)

export function shuffleJuguemosItems(items) {
  const shuffled = [...items]

  for (
    let index = shuffled.length - 1;
    index > 0;
    index -= 1
  ) {
    const randomIndex =
      Math.floor(Math.random() * (index + 1))

    ;[shuffled[index], shuffled[randomIndex]] = [
      shuffled[randomIndex],
      shuffled[index],
    ]
  }

  return shuffled
}

export function createJuguemosRounds(
  items,
  roundCount = 5,
  optionCount = 6,
) {
  return shuffleJuguemosItems(items)
    .slice(0, roundCount)
    .map((target) => {
      const targetId =
        typeof target === 'string'
          ? target
          : target.id

      const distractors = shuffleJuguemosItems(
        items.filter((item) => {
          const itemId =
            typeof item === 'string'
              ? item
              : item.id

          return itemId !== targetId
        }),
      ).slice(0, optionCount - 1)

      return {
        target,
        options: shuffleJuguemosItems([
          target,
          ...distractors,
        ]),
      }
    })
}