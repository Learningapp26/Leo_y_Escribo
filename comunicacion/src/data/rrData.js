import { createBookContent } from './bookLessonHelpers.js'

const { audio, word, syllable, instruction, select, present, order } = createBookContent('rr')

// Solo se reutilizan ilustraciones locales que representan exactamente la palabra.
const illustratedWord = (text, image) => ({ ...word(text), image })
const rrSyllables = ['rra', 'rre', 'rri', 'rro', 'rru'].map(syllable)

const paragraphs = [
  'Ricardo regresó a la casa donde vivió de niño, después de muchos años. Su mamá lo recibió como siempre, con un fuerte abrazo.',
  'Cuando llegó a su cuarto, del ropero sacó una caja. Adentro había un carro de madera. Se sentó y recordó el día que se lo dio su papá, envuelto en papel de regalo. Su papá era carpintero y se lo había tallado con sus propias manos.',
  'Su hermana Rosita llegó a saludarlo. Al verlo con el carro en la mano le dijo:',
  '—Me acuerdo cuando jugábamos con ese carrito. Lo dejábamos caer desde un volcán de tierra.',
  '—Sí, Rosita. ¿Te acordás cuando se me rompió la llanta?',
  '—¡Sí, no parabas de llorar!, pero papá pronto te lo arregló. Quedó como nuevo.',
  '—Me acuerdo. ¡Este ha sido el regalo más querido!',
  'Ricardo sacudió el carro y lo volvió a guardar en su caja.',
]

export const rrLesson = {
  id: 'rr', letter: 'rr', unitId: 4, pages: '153–158',
  reading: {
    title: 'El regalo más querido',
    paragraphs,
    instruction: instruction('lectura', 'Ahora es el turno de conocer la doble erre. Presta atención al siguiente relato.'),
    audio: audio('el-regalo-mas-querido', `El regalo más querido\n\n${paragraphs.join('\n\n')}`, 'Historia'),
    image: '/images/lecciones/rr/lectura-rr.png',
    imageAlt: 'Ricardo sostiene su carro de madera mientras Rosita lo acompaña en su antiguo cuarto.',
    questions: [
      '¿Por qué Ricardo regresó a su casa?',
      '¿Por qué su papá le habrá regalado un carro?',
      '¿Por qué el carro de madera es el regalo más querido de Ricardo?',
      '¿Qué regalo te ha gustado más? ¿Por qué?',
      'Piensa en otro final y cuéntaselo a un compañero.',
    ].map((text) => ({ text })),
  },
  feedback: {
    correct: audio('respuesta-correcta', '¡Correcto! Puedes continuar.'),
    retry: audio('intenta-otra-vez', 'Escucha de nuevo e inténtalo otra vez.'),
    completed: audio('felicitacion-final', '¡Terminaste la lección de la doble erre! Vuelve a las lecciones de la Unidad 4.'),
  },
  activities: [
    {
      id: 'sonidos', title: 'Reconozcamos el sonido de rr', exercises: [
        present('sonido-rr', 154, 'Di despacio carro. El sonido que escuchas en la segunda sílaba es /rr/ fuerte. Escucha y repite las palabras.',
          [
            word('carro'),
            word('zorrillo'), word('carretera'), word('terreno'),
          ], {
            prompt: illustratedWord('carro', '/images/lecciones/c/carro.png'),
            listeningInstructionAudio: instruction('escuchar-palabras-rr', 'Ahora escucha estas palabras con la letra rr.'),
            sound: audio('sonido-rr', '/rr/ fuerte (sin decir «erre»)', 'Sonidos'),
          }),
        select('sonido-rr-fuerte', 154, 'Toca los dibujos cuyos nombres tienen el sonido /rr/ fuerte.',
          [
            illustratedWord('burro', '/images/lecciones/b/burro.png'),
            illustratedWord('carro', '/images/lecciones/c/carro.png'),
            illustratedWord('perro', '/images/lecciones/q/perro.png'),
            illustratedWord('pera', '/images/lecciones/m/pera.png'),
            illustratedWord('carreta', '/images/lecciones/bl/carreta.png'),
          ], ['burro', 'carro', 'perro', 'carreta'], { multiple: true, showOptionLabels: true }),
        select('rr-o-r-suave', 154, 'Escucha cada palabra. Selecciona las palabras que se escriben con doble rr.',
          [word('burro'), word('aro'), word('grifo'), word('faro'), word('borrador'), word('gorra'), word('pera'), word('cometa'), word('araña'), word('garra')],
          ['burro', 'borrador', 'gorra', 'garra'], { multiple: true }),
      ],
    },
    {
      id: 'silabas', title: 'La doble rr y sus sílabas', exercises: [
        present('presentar-rr', 155, 'La doble rr se escribe entre vocales. Toca cada sílaba para escucharla.',
          rrSyllables, { letter: 'rr', letterForms: 'rr', letterAudio: audio('sonido-rr', '/rr/ fuerte (sin decir «erre»)', 'Sonidos'),
            teacherPrompt: 'La r suena igual que la rr cuando está al inicio de una palabra; la rr siempre va entre dos vocales.' }),
        present('palabras-rr', 155, 'Observa, escucha y lee las palabras. Busca la sílaba con rr en cada una.',
          [
            illustratedWord('tierra', '/images/lecciones/rr/tierra.svg'),
            illustratedWord('torre', '/images/lecciones/rr/torre.svg'),
            illustratedWord('churro', '/images/lecciones/ch/churro.png'),
            illustratedWord('carrusel', '/images/lecciones/memoria_juego/carrusel.png'),
          ]),
        ...[
          ['barro', 'rro'], ['jarra', 'rra'], ['barrido', 'rri'], ['corre', 'rre'], ['serrucho', 'rru'],
          ['furrito', 'rri'], ['sorre', 'rre'], ['lerro', 'rro'], ['darra', 'rra'], ['burru', 'rru'],
        ].map(([text, answer]) => select(`silaba-${text}`, 155,
          'Lee la palabra. Selecciona la sílaba con rr que aparece en ella.', rrSyllables, [syllable(answer).id], { prompt: word(text) })),
      ],
    },
    {
      id: 'completar', title: 'Completemos palabras con rr', exercises: [
        ...[
          ['carreta', 'ca___ta', 'rre', '/images/lecciones/bl/carreta.png'],
          ['perrita', 'pe___ta', 'rri', '/images/lecciones/q/perro.png'],
          ['burro', 'bu___', 'rro', '/images/lecciones/b/burro.png'],
          ['carro', 'ca___', 'rro', '/images/lecciones/c/carro.png'],
          ['jarra', 'ja___', 'rra', '/images/lecciones/j/jarra.png'],
        ].map(([text, pattern, answer, image]) => select(`completar-${text}`, 157,
          'Nombra el dibujo lentamente. Identifica la sílaba con rr y selecciona la que falta para completar la palabra.',
          rrSyllables, [syllable(answer).id], {
            prompt: { ...(image ? illustratedWord(text, image) : word(text)), listenLabel: 'palabra' }, hideWord: true, pattern,
          })),
        select('sopa-de-letras', 157, 'Escucha y selecciona las seis palabras con rr para practicar su lectura.',
          [word('forro'), word('barra'), word('perro'), word('barril'), word('correr'), word('turrón')],
          ['forro', 'barra', 'perro', 'barril', 'correr', 'turron'], { multiple: true }),
      ],
    },
    {
      id: 'final', title: 'Palabras y oraciones con rr', exercises: [
        ...[
          ['carro', '/images/lecciones/c/carro.png'],
          ['chorro', '/images/lecciones/ch/chorro.png'],
          ['barrer', '/images/lecciones/b/escoba.png'],
          ['carreta', '/images/lecciones/bl/carreta.png'],
        ].map(([text, image]) => select(`nombre-${text}`, 158,
          'Observa el dibujo y selecciona la palabra que le corresponde.',
          [word('carro'), word('chorro'), word('barrer'), word('carreta')], [word(text).id], {
            prompt: { ...illustratedWord(text, image), listenLabel: 'palabra' }, hideWord: true,
          })),
        order('rene-torre', 158, ['la', 'René', 'torre.', 'sube', 'a'], 'René sube a la torre.', true),
        { ...order('oracion-paisaje', 158, ['el', 'Él', 'foto', 'mira', 'paisaje.', 'una', 'y', 'toma'], 'Él toma una foto y mira el paisaje.', true),
          resultAudio: audio('oracion-paisaje', 'Él toma una foto y mira el paisaje.', 'Oraciones'),
        },
      ],
    },
  ],
}

const part = (title, exercises) => ({ title, exerciseIds: exercises.map((exercise) => exercise.id) })
const [, syllables, completion, final] = rrLesson.activities
syllables.parts = [
  part('Escucha las sílabas con rr', syllables.exercises.slice(0, 1)),
  part('Palabras con rr', syllables.exercises.slice(1, 2)),
  part('Encuentra la sílaba', syllables.exercises.slice(2)),
]
completion.parts = [
  part('Completa las palabras', completion.exercises.slice(0, 6)),
  part('Lee y selecciona palabras con rr', completion.exercises.slice(6)),
]
final.parts = [
  part('Relaciona palabras y dibujos', final.exercises.slice(0, 4)),
  part('Ordena las oraciones', final.exercises.slice(4)),
]
