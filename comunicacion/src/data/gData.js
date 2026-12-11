// Data de la lección G (páginas 176 a 182 del libro).
// Solo usa imágenes y audios que ya existen en public/. Lo que todavía no
// tiene grabación va en null y su botón queda deshabilitado.

export const asAudio = (src) => ({ src, available: Boolean(src) })

// ============================================================
// PÁGINA DE LA LECCIÓN — cuento completo, como en el libro

export const gReading = {
  title: 'El gato goloso y el gato prudente',
  paragraphs: [
    'Dos gatos paseaban por los tejados de las casas cuando, de pronto, vieron una enorme bolsa. Curiosos, se acercaron para abrirla. Ambos deseaban que estuviera llena de comida, porque ya llevaban días sin comer.',
    'El gato que rasgó primero la bolsa era muy goloso, no pensaba más que en comer. Su amigo, aunque tenía hambre también, se caracterizaba por ser un gato muy prudente.',
    'Al abrir la bolsa notaron que había restos de comida de toda clase. El gato goloso no lo podía creer y se abalanzó sobre la comida. El gato prudente le dijo: —Come con calma, hay bastante. Deberíamos guardar un poco para mañana.',
    'El gato goloso no le puso atención y se comió toda su parte. El gato prudente comió y guardó un poco.',
    'Un día después, mientras que el gato prudente tenía comida, el gato goloso tenía ¡un fuerte dolor de estómago! Le dijo a su amigo: —¡Hoy sí aprendí la lección!',
  ],
  image: '/images/lecciones/g/gato-goloso-prudente.png',
  imageAlt: 'Un gato goloso y un gato prudente junto a una bolsa de comida',
  instructionAudio: '/audio/lecciones/g/instruccion-lectura.mp3',
  readingAudio: '/audio/lecciones/g/gato-goloso-prudente.mp3',
}

// Preguntas orales (G3 pendiente: decidir si llevan audio).
export const gComprehensionQuestions = [
  '¿Puedes explicar qué es ser goloso? ¿Conoces a alguien que sea goloso?',
  '¿En qué eran diferentes los gatos de esta fábula?',
  '¿Qué lección aprendió el gato goloso?',
  '¿Qué hubieras hecho al encontrar una bolsa llena de tu comida favorita?',
]

// ============================================================
// ACTIVIDAD 1 — SONIDOS (sin cambios)

export const gSoundIntro = {
  instructionAudio: '/audio/lecciones/g/instruccion-g.mp3',
  mainWord: {
    name: 'gato',
    image: '/images/lecciones/g/gato.png',
    audio: '/audio/lecciones/g/gato.mp3',
  },
  soundAudioG: '/audio/lecciones/g/sonido-g.mp3',
}

export const gSelectionInstructionAudio =
  '/audio/lecciones/g/instruccion-sonido-g.mp3'

export const gImagePool = [
  { id: 'gato', name: 'gato', image: '/images/lecciones/g/gato.png', audio: '/audio/lecciones/g/gato.mp3', startsWithG: true },
  { id: 'guante', name: 'guante', image: '/images/lecciones/g/guante.png', audio: '/audio/lecciones/g/guante.mp3', startsWithG: true },
  { id: 'gusano', name: 'gusano', image: '/images/lecciones/g/gusano.png', audio: '/audio/lecciones/g/gusano.mp3', startsWithG: true },
  { id: 'gallina', name: 'gallina', image: '/images/lecciones/g/gallina.png', audio: '/audio/lecciones/g/gallina.mp3', startsWithG: true },
  { id: 'gota', name: 'gota', image: '/images/lecciones/g/gota.png', audio: '/audio/lecciones/g/gota.mp3', startsWithG: true },
  { id: 'banco', name: 'banco', image: '/images/lecciones/g/banco.png', audio: '/audio/lecciones/g/banco.mp3', startsWithG: false },
]

export const gPairsInstructionAudio =
  '/audio/lecciones/g/instruccion-parejas-inicio-g.mp3'

export const gPairPool = [
  { id: 'garra', pairId: 'ga', name: 'garra', image: '/images/lecciones/g/garra.png', audio: '/audio/lecciones/g/garra.mp3' },
  { id: 'guitarra', pairId: 'gui', name: 'guitarra', image: '/images/lecciones/g/guitarra.png', audio: '/audio/lecciones/g/guitarra.mp3' },
  { id: 'galleta', pairId: 'ga', name: 'galleta', image: '/images/lecciones/g/galleta.png', audio: '/audio/lecciones/g/galleta.mp3' },
  { id: 'goma', pairId: 'go', name: 'goma', image: '/images/lecciones/g/goma.png', audio: '/audio/lecciones/g/goma.mp3' },
  { id: 'guinda', pairId: 'gui', name: 'guinda', image: '/images/lecciones/g/guinda.png', audio: '/audio/lecciones/g/guinda.mp3' },
  { id: 'gorro', pairId: 'go', name: 'gorro', image: '/images/lecciones/g/gorro.png', audio: '/audio/lecciones/g/gorro.mp3' },
  { id: 'gaviota', pairId: 'ga', name: 'gaviota', image: '/images/lecciones/g/gaviota.png', audio: '/audio/lecciones/g/gaviota.mp3' },
  { id: 'gallina', pairId: 'ga', name: 'gallina', image: '/images/lecciones/g/gallina.png', audio: '/audio/lecciones/g/gallina.mp3' },
]

export const gFinalInstructionAudio =
  '/audio/lecciones/g/instruccion-g-final.mp3'

export const gFinalSoundMatching = {
  instructionAudio: gFinalInstructionAudio,
  items: [
    { id: 'fuego', name: 'fuego', image: '/images/lecciones/g/fuego.png', audio: '/audio/lecciones/g/fuego.mp3', containsG: true },
    { id: 'mago', name: 'mago', image: '/images/lecciones/g/mago.png', audio: '/audio/lecciones/g/mago.mp3', containsG: true },
    { id: 'leon', name: 'león', image: '/images/lecciones/g/leon.png', audio: '/audio/lecciones/g/leon.mp3', containsG: false },
    { id: 'lechuga', name: 'lechuga', image: '/images/lecciones/g/lechuga.png', audio: '/audio/lecciones/g/lechuga.mp3', containsG: true },
    { id: 'tornillo', name: 'tornillo', image: '/images/lecciones/g/tornillo.png', audio: '/audio/lecciones/g/tornillo.mp3', containsG: false },
    { id: 'tortuga', name: 'tortuga', image: '/images/lecciones/g/tortuga.png', audio: '/audio/lecciones/g/tortuga.mp3', containsG: true },
  ],
}

// ============================================================
// ACTIVIDAD 2 — SÍLABAS (páginas 178 y 179)

// Parte 1: la letra G y sus combinaciones. gue y gui se presentan después
// porque la u se escribe pero no suena.
export const gLetterPresentation = {
  instructionAudio: '/audio/lecciones/g/instruccion-letra-g.mp3',
  soundAudio: '/audio/lecciones/g/sonido-g.mp3',
  combinations: [
    { syllable: 'ga', audio: '/audio/lecciones/g/silaba-ga.mp3' },
    { syllable: 'go', audio: '/audio/lecciones/g/silaba-go.mp3' },
    { syllable: 'gu', audio: '/audio/lecciones/g/silaba-gu.mp3' },
  ],
  specialCombinations: [
    { syllable: 'gue', audio: '/audio/lecciones/g/silaba-gue.mp3' },
    { syllable: 'gui', audio: '/audio/lecciones/g/silaba-gui.mp3' },
  ],
}

// Audio de cada sílaba (pu y pa todavía no tienen grabación)
export const gSyllableAudio = {
  ga: '/audio/lecciones/g/silaba-ga.mp3',
  go: '/audio/lecciones/g/silaba-go.mp3',
  gu: '/audio/lecciones/g/silaba-gu.mp3',
  gue: '/audio/lecciones/g/silaba-gue.mp3',
  gui: '/audio/lecciones/g/silaba-gui.mp3',
  que: '/audio/lecciones/g/silaba-que.mp3',
  po: '/audio/lecciones/g/silaba-po.mp3',
  pu: null,
  pa: null,
}

// Parte 2 (página 179): leer palabras con la sílaba resaltada
export const gReadWordsInstructionAudio = "/audio/lecciones/g/g-read-words-instruction-audio.mp3" // TODO

export const gReadWords = [
  { id: 'guitarra', word: 'guitarra', highlighted: 'gui', rest: 'tarra', image: '/images/lecciones/g/guitarra.png', syllableAudio: gSyllableAudio.gui, wordAudio: '/audio/lecciones/g/guitarra.mp3' },
  { id: 'gotero', word: 'gotero', highlighted: 'go', rest: 'tero', image: '/images/lecciones/g/gotero.png', syllableAudio: gSyllableAudio.go, wordAudio: '/audio/lecciones/g/gotero.mp3' },
  { id: 'gusano', word: 'gusano', highlighted: 'gu', rest: 'sano', image: '/images/lecciones/g/gusano.png', syllableAudio: gSyllableAudio.gu, wordAudio: '/audio/lecciones/g/gusano.mp3' },
  { id: 'guerrero', word: 'guerrero', highlighted: 'gue', rest: 'rrero', image: '/images/lecciones/g/guerrero.png', syllableAudio: gSyllableAudio.gue, wordAudio: '/audio/lecciones/g/guerrero.mp3' },
]

// Parte 3 (página 179): las burbujas. Se pide una sílaba a la vez y hay
// que tocar todas las burbujas que la tengan.
export const gPaintInstructionAudio = '/audio/lecciones/g/instruccion-buscar-silabas.mp3'

export const gPaintTargets = ['ga', 'go', 'gu', 'gue', 'gui']

export const gPaintBank = [
  'pu', 'gu', 'gu', 'gue', 'gui',
  'ga', 'que', 'ga', 'gui', 'go',
  'gui', 'pa', 'gue', 'gu', 'po',
]

// Parte 4: completar la palabra con la sílaba que falta
export const gSyllableOptions = ['ga', 'gue', 'gui', 'go', 'gu']

export const gCompletionInstructionAudio =
  '/audio/lecciones/g/instruccion-completar-g.mp3'

export const gWordCompletion = [
  { id: 'guitarra', word: 'guitarra', pattern: '___tarra', image: '/images/lecciones/g/guitarra.png', audio: '/audio/lecciones/g/guitarra.mp3', answer: 'gui' },
  { id: 'gotero', word: 'gotero', pattern: '__tero', image: '/images/lecciones/g/gotero.png', audio: '/audio/lecciones/g/gotero.mp3', answer: 'go' },
  { id: 'gusano', word: 'gusano', pattern: '__sano', image: '/images/lecciones/g/gusano.png', audio: '/audio/lecciones/g/gusano.mp3', answer: 'gu' },
  { id: 'guerrero', word: 'guerrero', pattern: '___rrero', image: '/images/lecciones/g/guerrero.png', audio: '/audio/lecciones/g/guerrero.mp3', answer: 'gue' },
]

// Parte 5 (página 179, colores por sílaba): escuchar el nombre y tocar la
// sílaba que suena. Reemplaza a las parejas, que repetían la Actividad 1.
export const gSyllableImagesInstructionAudio = null // TODO

export const gSyllableImages = [
  { id: 'garra', word: 'garra', image: '/images/lecciones/g/garra.png', audio: '/audio/lecciones/g/garra.mp3', answer: 'ga' },
  { id: 'gorro', word: 'gorro', image: '/images/lecciones/g/gorro.png', audio: '/audio/lecciones/g/gorro.mp3', answer: 'go' },
  { id: 'gusano', word: 'gusano', image: '/images/lecciones/g/gusano.png', audio: '/audio/lecciones/g/gusano.mp3', answer: 'gu' },
  { id: 'guitarra', word: 'guitarra', image: '/images/lecciones/g/guitarra.png', audio: '/audio/lecciones/g/guitarra.mp3', answer: 'gui' },
  { id: 'guerrero', word: 'guerrero', image: '/images/lecciones/g/guerrero.png', audio: '/audio/lecciones/g/guerrero.mp3', answer: 'gue' },
  { id: 'goma', word: 'goma', image: '/images/lecciones/g/goma.png', audio: '/audio/lecciones/g/goma.mp3', answer: 'go' },
  { id: 'gallina', word: 'gallina', image: '/images/lecciones/g/gallina.png', audio: '/audio/lecciones/g/gallina.mp3', answer: 'ga' },
  { id: 'guinda', word: 'guinda', image: '/images/lecciones/g/guinda.png', audio: '/audio/lecciones/g/guinda.mp3', answer: 'gui' },
]

// ============================================================
// ACTIVIDAD 3 — COMPLETAR (página 181, sin cambios)

export const gSyllableCompletion = [
  {
    id: 'garra', word: 'garra', pattern: '__rra',
    image: '/images/lecciones/g/garra.png', audio: '/audio/lecciones/g/garra.mp3',
    options: [
      { syllable: 'ga', audio: '/audio/lecciones/g/silaba-ga.mp3', isCorrect: true },
      { syllable: 'gui', audio: '/audio/lecciones/g/silaba-gui.mp3', isCorrect: false },
    ],
  },
  {
    id: 'mago', word: 'mago', pattern: 'ma__',
    image: '/images/lecciones/g/mago.png', audio: '/audio/lecciones/g/mago.mp3',
    options: [
      { syllable: 'go', audio: '/audio/lecciones/g/silaba-go.mp3', isCorrect: true },
      { syllable: 'gu', audio: '/audio/lecciones/g/silaba-gu.mp3', isCorrect: false },
    ],
  },
  {
    id: 'aguja', word: 'aguja', pattern: 'a__ja',
    image: '/images/lecciones/g/aguja.png', audio: '/audio/lecciones/g/aguja.mp3',
    options: [
      { syllable: 'ga', audio: '/audio/lecciones/g/silaba-ga.mp3', isCorrect: false },
      { syllable: 'gu', audio: '/audio/lecciones/g/silaba-gu.mp3', isCorrect: true },
    ],
  },
  {
    id: 'juguetes', word: 'juguetes', pattern: 'ju___tes',
    image: '/images/lecciones/g/juguetes.png', audio: '/audio/lecciones/g/juguetes.mp3',
    options: [
      { syllable: 'gue', audio: '/audio/lecciones/g/silaba-gue.mp3', isCorrect: true },
      { syllable: 'go', audio: '/audio/lecciones/g/silaba-go.mp3', isCorrect: false },
    ],
  },
  {
    id: 'aguila', word: 'águila', pattern: 'á___la',
    image: '/images/lecciones/g/aguila.png', audio: '/audio/lecciones/g/aguila.mp3',
    options: [
      { syllable: 'ga', audio: '/audio/lecciones/g/silaba-ga.mp3', isCorrect: false },
      { syllable: 'gui', audio: '/audio/lecciones/g/silaba-gui.mp3', isCorrect: true },
    ],
  },
  {
    id: 'gota', word: 'gota', pattern: '__ta',
    image: '/images/lecciones/g/gota.png', audio: '/audio/lecciones/g/gota.mp3',
    options: [
      { syllable: 'go', audio: '/audio/lecciones/g/silaba-go.mp3', isCorrect: true },
      { syllable: 'gu', audio: '/audio/lecciones/g/silaba-gu.mp3', isCorrect: false },
    ],
  },
]

export const gSentenceCompletionInstructionAudio =
  '/audio/lecciones/g/instruccion-oraciones-g.mp3'

export const gSentenceCompletion = [
  {
    id: 'oracion1g', sentence: 'El ___ se vende.',
    image: '/images/lecciones/g/aguacate.png', imageAlt: 'Un aguacate',
    options: [
      { name: 'aguacate', audio: '/audio/lecciones/g/aguacate.mp3', isCorrect: true },
      { name: 'garra', audio: '/audio/lecciones/g/garra.mp3', isCorrect: false },
    ],
  },
  {
    id: 'oracion2g', sentence: '___ es muy linda.',
    image: '/images/lecciones/g/guatemala.png', imageAlt: 'Mapa de Guatemala',
    options: [
      { name: 'aguacate', audio: '/audio/lecciones/g/aguacate.mp3', isCorrect: false },
      { name: 'Guatemala', audio: '/audio/lecciones/g/guatemala.mp3', isCorrect: true },
    ],
  },
  {
    id: 'oracion3g', sentence: 'La ___ es muy rica.',
    image: '/images/lecciones/g/guinda.png', imageAlt: 'Una guinda',
    options: [
      { name: 'gorra', audio: '/audio/lecciones/g/gorra.mp3', isCorrect: false },
      { name: 'guinda', audio: '/audio/lecciones/g/guinda.mp3', isCorrect: true },
    ],
  },
]

// ============================================================
// ACTIVIDAD FINAL (página 182)
// El recuadro del libro incluye también «gusta», que no se usa.

export const gFinalActivity = {
  congratulationsAudio: '/audio/lecciones/g/felicitacion-final.mp3',
  instructionAudio: '/audio/lecciones/g/instruccion-actividad-final-g.mp3',
  wordBank: [
    { id: 'gato-1', word: 'gato' },
    { id: 'lago-1', word: 'lago' },
    { id: 'agua-1', word: 'agua' },
    { id: 'lago-2', word: 'lago' },
    { id: 'gusta-1', word: 'gusta' },
    { id: 'gato-2', word: 'gato' },
    { id: 'largo-1', word: 'largo' },
    { id: 'Gabriel-1', word: 'Gabriel' },
    { id: 'gato-3', word: 'gato' },
    { id: 'aguacate-1', word: 'aguacate' },
    { id: 'golosinas-1', word: 'golosinas' },
  ],
  sentences: [
    { id: 'og1', sentence: 'El domingo salió Gabriel con su ___.', audio: "/audio/lecciones/g/g-final-activity-sentences-0-audio.mp3", acceptedAnswers: [['gato']] },
    { id: 'og2', sentence: 'Se fueron a pasear al ___.', audio: "/audio/lecciones/g/g-final-activity-sentences-1-audio.mp3", acceptedAnswers: [['lago']] },
    { id: 'og3', sentence: 'El gato tomó ___ en el ___.', audio: "/audio/lecciones/g/g-final-activity-sentences-2-audio.mp3", acceptedAnswers: [['agua', 'lago']] },
    { id: 'og4', sentence: 'Gabriel y su ___ jugaron ___ tiempo.', audio: "/audio/lecciones/g/g-final-activity-sentences-3-audio.mp3", acceptedAnswers: [['gato', 'largo']] },
    {
      id: 'og5',
      sentence: 'Al volver, ___ y su ___ comieron ___ y ___.',
      audio: "/audio/lecciones/g/g-final-activity-sentences-4-audio.mp3",
      acceptedAnswers: [
        ['Gabriel', 'gato', 'aguacate', 'golosinas'],
        ['Gabriel', 'gato', 'golosinas', 'aguacate'],
      ],
    },
  ],
}

export const gFinalReviewInstructionAudio = '/audio/lecciones/g/instruccion-repaso-final-g.mp3'
export const gFinalReviewWords = [...new Set(gFinalActivity.wordBank.map((item) => item.word))].map((text) => ({
  word: text,
  audio: `/audio/lecciones/g/${text.toLocaleLowerCase('es')}.mp3`,
}))
