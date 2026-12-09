// Data unificada de la lección R

const rImage = (name) => `/images/lecciones/r/${name}.png`
const rAudio = (name) => `/audio/lecciones/r/${name}.mp3`

// Convierte una ruta (o null) en el objeto que espera LessonAudioButton.
export const asAudio = (src) => ({ src, available: Boolean(src) })

// ============================================================
// PÁGINA DE LA LECCIÓN 

export const rReading = {
  title: 'El misterio de las rosas',
  paragraphs: [
    'En el patio de una familia había un lindo jardín de rosas. Estaba lleno de rosas blancas, rojas, amarillas y rosadas. Un día, la mamá salió a cortar unas rosas. ¡Oh sorpresa! Los rosales no tenían ni una sola rosa.',
    'Preocupada, miró alrededor, solamente estaba el caballo de la familia. Pensaron que alguien se las había robado, pero no había huella de alguna persona. Nadie se explicaba qué había ocurrido.',
    'El tiempo pasó y los rosales volvieron a tener rosas. Un día, cuando la mamá iba a regar sus rosas, vio al mismo caballo. Tenía en la boca unos pétalos de colores. Ese día, se resolvió el misterio de las rosas.',
  ],
  image: rImage('misterio-rosas'),
  imageAlt: 'Una mamá cuidando un jardín de rosas mientras un caballo observa cerca',
  instructionAudio: rAudio('instruccion-lectura'),
  readingAudio: rAudio('cuento-misterio-rosas'),
}

// Preguntas orales
export const rReadingQuestions = [
  '¿Dónde ocurrió la historia?',
  '¿Qué sucedió con las rosas?',
  '¿Quién estaba comiendo las rosas?',
  '¿Te gustó la historia? ¿Por qué?',
]

// ============================================================
// ACTIVIDAD 1 — SONIDOS 

// Parte 1: el sonido /rr/ y la palabra rosa
export const rSoundIntro = {
  instructionAudio: null, // TODO
  soundAudio: rAudio('sonido-r'),
  mainWord: { name: 'rosa', image: rImage('rosa'), audio: rAudio('rosa') },
  exampleWords: [
    { id: 'rama', name: 'rama', image: rImage('rama'), audio: rAudio('rama') },
    { id: 'risa', name: 'risa', image: rImage('risa'), audio: rAudio('risa') },
    { id: 'rulo', name: 'rulo', image: rImage('rulo'), audio: rAudio('rulo') },
  ],
}

// Parte 2: marcar los dibujos que empiezan con el sonido de rosa
export const rInitialSelection = {
  instructionAudio: null, // TODO
  items: [
    { id: 'rama', name: 'rama', image: rImage('rama'), audio: rAudio('rama'), startsWithR: true },
    { id: 'loro', name: 'loro', image: rImage('loro'), audio: '/audio/lecciones/l/loro.mp3', startsWithR: false },
    { id: 'risa', name: 'risa', image: rImage('risa'), audio: rAudio('risa'), startsWithR: true },
    { id: 'toro', name: 'toro', image: rImage('toro'), audio: rAudio('toro'), startsWithR: false },
    { id: 'rulo', name: 'rulo', image: rImage('rulo'), audio: rAudio('rulo'), startsWithR: true },
    { id: 'pera', name: 'pera', image: rImage('pera'), audio: '/audio/lecciones/l/pera.mp3', startsWithR: false },
    { id: 'repisa', name: 'repisa', image: rImage('repisa'), audio: rAudio('repisa'), startsWithR: true },
    { id: 'mariposa', name: 'mariposa', image: rImage('mariposa'), audio: rAudio('mariposa'), startsWithR: false },
  ],
}

// Parte 3: trabalenguas 
export const rTongueTwisters = {
  instructionAudio: null, // TODO
  items: [
    {
      id: 'raton',
      lines: [
        'Rápido pasó un ratón',
        'con un ramo de rosas rojas.',
        'El rabo se le enredó',
        'y rodó y rodó con las rosas.',
      ],
      image: rImage('trabalenguas-raton'),
      imageAlt: 'Un ratón con un ramo de rosas',
      audio: null, // TODO
    },
    {
      id: 'rina',
      lines: [
        'Rema, rema por el río,',
        'Rina, rema, rema sin parar,',
        'rápido va el río,',
        'Rina no para de remar.',
      ],
      image: rImage('trabalenguas-rina'),
      imageAlt: 'Rina rema en una canoa por el río',
      audio: null, // TODO
    },
  ],
}

// Parte 4 (página 32): ¿la r suena fuerte o suave? Ocho dibujos, sin repetir.
export const rStrengthInstructionAudio = rAudio('instruccion-sonido-fuerte-suave')
export const rStrengthFeedbackAudio = {
  fuerte: rAudio('respuesta-r-fuerte'),
  suave: rAudio('respuesta-r-suave'),
}

export const rSoundExercises = [
  { id: 'rosa', word: 'rosa', image: rImage('rosa'), answer: 'fuerte', audio: rAudio('rosa') },
  { id: 'loro', word: 'loro', image: rImage('loro'), answer: 'suave', audio: '/audio/lecciones/l/loro.mp3' },
  { id: 'rama', word: 'rama', image: rImage('rama'), answer: 'fuerte', audio: rAudio('rama') },
  { id: 'toro', word: 'toro', image: rImage('toro'), answer: 'suave', audio: rAudio('toro') },
  { id: 'risa', word: 'risa', image: rImage('risa'), answer: 'fuerte', audio: rAudio('risa') },
  { id: 'pera', word: 'pera', image: rImage('pera'), answer: 'suave', audio: '/audio/lecciones/l/pera.mp3' },
  { id: 'raton', word: 'ratón', image: rImage('raton'), answer: 'fuerte', audio: "/audio/lecciones/r/r-sound-exercises-6-audio.mp3" },
  { id: 'mariposa', word: 'mariposa', image: rImage('mariposa'), answer: 'suave', audio: rAudio('mariposa') },
]

// ============================================================
// ACTIVIDAD 2 — SÍLABAS (página 31)

export const rSyllables = ['ra', 're', 'ri', 'ro', 'ru'].map((syllable) => ({
  syllable,
  audio: rAudio(syllable),
}))

export const rSyllableAudio = Object.fromEntries(
  rSyllables.map((item) => [item.syllable, item.audio]),
)

// Parte 1: conocer la R y tocar cada combinación
export const rLetterPresentation = {
  instructionAudio: null, // TODO
  soundAudio: rAudio('sonido-r'),
  combinations: rSyllables,
}

// Parte 2: leer palabras con la sílaba resaltada
export const rReadWordsInstructionAudio = null // TODO

export const rReadWords = [
  { id: 'rama', word: 'rama', highlighted: 'ra', rest: 'ma', image: rImage('rama'), syllableAudio: rAudio('ra'), wordAudio: rAudio('rama') },
  { id: 'repisa', word: 'repisa', highlighted: 're', rest: 'pisa', image: rImage('repisa'), syllableAudio: rAudio('re'), wordAudio: rAudio('repisa') },
  { id: 'risa', word: 'risa', highlighted: 'ri', rest: 'sa', image: rImage('risa'), syllableAudio: rAudio('ri'), wordAudio: rAudio('risa') },
  { id: 'rosa', word: 'rosa', highlighted: 'ro', rest: 'sa', image: rImage('rosa'), syllableAudio: rAudio('ro'), wordAudio: rAudio('rosa') },
  { id: 'rulo', word: 'rulo', highlighted: 'ru', rest: 'lo', image: rImage('rulo'), syllableAudio: rAudio('ru'), wordAudio: rAudio('rulo') },
]

// Parte 3: elegir la sílaba con la que empieza el dibujo
export const rStartSyllableInstructionAudio = rAudio('instruccion-silabas')

export const rStartSyllable = rReadWords.map((item) => ({
  id: item.id,
  word: item.word,
  image: item.image,
  wordAudio: item.wordAudio,
  answer: item.highlighted,
}))

// ============================================================
// ACTIVIDAD 3 — COMPLETAR (páginas 33)

// Parte 1: nombrar el dibujo y elegir la sílaba con r (fuerte o suave)
export const rDrawingInstructionAudio = null // TODO

export const rDrawingSyllables = [
  { id: 'reloj', word: 'reloj', image: rImage('reloj'), wordAudio: "/audio/lecciones/r/reloj.mp3", answer: 're' },
  { id: 'radio', word: 'radio', image: rImage('radio'), wordAudio: "/audio/lecciones/r/radio.mp3", answer: 'ra' },
  { id: 'toro', word: 'toro', image: rImage('toro'), wordAudio: rAudio('toro'), answer: 'ro' },
  { id: 'risa', word: 'risa', image: rImage('risa'), wordAudio: null, answer: 'ri' },
  { id: 'regla', word: 'regla', image: rImage('regla'), wordAudio: null, answer: 're' },
]

// Parte 2: unir cada dibujo con su palabra
export const rWordMatchInstructionAudio = null // TODO

export const rWordMatch = [
  { id: 'loro', image: rImage('loro'), alt: 'Un loro', answer: 'loro', wordAudio: '/audio/lecciones/l/loro.mp3', options: ['mar', 'rama', 'loro'] },
  { id: 'mar', image: rImage('mar'), alt: 'El mar y una playa', answer: 'mar', wordAudio: "/audio/lecciones/r/r-word-match-1-word-audio.mp3", options: ['loro', 'mar', 'rama'] },
  { id: 'rama', image: rImage('rama'), alt: 'Una rama', answer: 'rama', wordAudio: rAudio('rama'), options: ['rama', 'loro', 'mar'] },
]

// ============================================================
// ACTIVIDAD FINAL (página 34)

export const rCompletionInstructionAudio = rAudio('instruccion-completar-r')
export const rSyllableOptions = ['ra', 're', 'ri', 'ro', 'ru']

// Parte 1: completar la palabra con la sílaba que falta
// (si no hay audio de la palabra, grabarlo con el mismo nombre)
export const rCompletionExercises = [
  { id: 'rosa', word: 'rosa', pattern: '__sa', image: rImage('rosa'), answer: 'ro', audio: rAudio('rosa') },
  { id: 'risa', word: 'risa', pattern: '__sa', image: rImage('risa'), answer: 'ri', audio: rAudio('risa') },
  { id: 'mora', word: 'mora', pattern: 'mo__', image: rImage('mora'), answer: 'ra', audio: rAudio('mora') },
  { id: 'rulo', word: 'rulo', pattern: '__lo', image: rImage('rulo'), answer: 'ru', audio: rAudio('rulo') },
  { id: 'pera', word: 'pera', pattern: 'pe__', image: rImage('pera'), answer: 'ra', audio: '/audio/lecciones/l/pera.mp3' },
  { id: 'mariposa', word: 'mariposa', pattern: 'ma__posa', image: rImage('mariposa'), answer: 'ri', audio: rAudio('mariposa') },
  { id: 'repisa', word: 'repisa', pattern: '__pisa', image: rImage('repisa'), answer: 're', audio: rAudio('repisa') },
]

// Parte 2: completar las tres oraciones con la palabra del recuadro
// (en el libro: Rosi – lora – rosa; cada una se usa una sola vez).
// OJO: «sentenceAudio» es la oración con el espacio; «completedAudio»
// suena solo después de acertar.
export const rSentenceExercises = [
  {
    id: 'sara-rosa',
    sentence: 'Sara mira la ___.',
    answer: 'rosa',
    options: ['rosa', 'Rosi', 'rema'],
    sentenceAudio: rAudio('oracion-sara-mira'),
    completedAudio: rAudio('sara-mira-la-rosa'),
  },
  {
    id: 'rosi-rema',
    sentence: '___ rema sola.',
    answer: 'Rosi',
    options: ['Rosi', 'rama', 'rulo'],
    sentenceAudio: rAudio('oracion-rema-sola'), // nuevo: grabar
    completedAudio: rAudio('rosi-rema-sola'), // nuevo: grabar
  },
  {
    id: 'mari-lora',
    sentence: 'Mari ama a la ___ y a Lisa.',
    answer: 'lora',
    options: ['lora', 'rema', 'Rosi'],
    sentenceAudio: rAudio('oracion-mari-ama'),
    completedAudio: rAudio('mari-ama-a-la-lora'), // nuevo: grabar
  },
]

export const rFinalCongratulationsAudio = rAudio('felicitacion-final')

export const rReadingQuestionAudios = ['pregunta-donde-ocurrio', 'pregunta-que-paso-rosas', 'pregunta-quien-comia-rosas'].map(rAudio)
