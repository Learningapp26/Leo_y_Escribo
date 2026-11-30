import { createBookContent } from './bookLessonHelpers.js'

const { audio, word, syllable, instruction, select, present, order } = createBookContent('h')
const words = (values) => values.map((value) => word(value))
// Reuse matching illustrations; the remaining paths are ready for the book images.
const hImages = {
  hormiga: '/images/lecciones/abecedario/hormiga.png',
  hamaca: '/images/lecciones/c/hamaca.png',
  huevo: '/images/lecciones/cl/huevo.png',
}
const picture = (text) => {
  const item = word(text, true)
  return { ...item, image: hImages[item.id] ?? item.image }
}

const paragraphs = [
  'Cierta vez, una hormiga andaba buscando alimento y llegó hasta la orilla de un pantano. Quería atravesar el pantano porque del otro lado había visto una canasta con comida.',
  'La hormiga comenzó a cruzar el pantano montada en una hoja. Cuando iba por la mitad del recorrido, sintió que algo la levantó. ¡La hormiga no se había dado cuenta que viajaba sobre el lomo de un hipopótamo!',
  'El hipopótamo se levantó para llegar a la orilla y comer unas hojas. Mientras él comía, la hormiga bajó y llegó a la canasta. Reunió toda la comida que podía cargar. Esperó a que el hipopótamo terminara de comer y volvió al agua con él.',
  'La hormiga quedó muy agradecida por el favor, aunque el hipopótamo no se enteró. Por eso, cada vez que podía, le acercaba algunas hojas que al hipopótamo le gustaba comer.',
  'El hipopótamo pronto notó los regalos de la hormiga. Cuando supo quién se las dejaba, le agradeció. La hormiga le contó la historia del día en que quería cruzar el río y se hicieron muy buenos amigos.',
]

const hSyllables = ['ha', 'he', 'hi', 'ho', 'hu'].map(syllable)

export const hLesson = {
  id: 'h', letter: 'H', unitId: 5, pages: '183–188',
  reading: {
    title: 'La hormiga y el hipopótamo',
    paragraphs,
    instruction: instruction('lectura', 'Hoy aprenderás la letra hache. Escucha el cuento que sigue.'),
    audio: audio('la-hormiga-y-el-hipopotamo', `La hormiga y el hipopótamo\n\n${paragraphs.join('\n\n')}`, 'Historia'),
    image: '/images/lecciones/h/lectura-h.png',
    imageAlt: 'Una hormiga lleva una hoja junto a un hipopótamo amistoso en la orilla de un pantano.',
    questions: [
      '¿En qué lugar o parte del mundo pudo haber ocurrido este cuento?',
      '¿Por qué el hipopótamo no sintió que llevaba una hormiga encima?',
      '¿Qué crees que hubiera hecho el hipopótamo de saber que transportaba a la hormiga?',
      '¿Cuál fue la parte del cuento que más te gustó? ¿Por qué?',
    ].map((text) => ({ text })),
  },
  feedback: {
    correct: audio('respuesta-correcta', '¡Correcto! Puedes continuar.'),
    retry: audio('intenta-otra-vez', 'Escucha de nuevo e inténtalo otra vez.'),
    completed: audio('felicitacion-final', '¡Terminaste la lección de la letra H! Vuelve a las lecciones de la Unidad 5.'),
  },
  activities: [
    {
      id: 'reconocimiento', title: 'Conozcamos la letra H', exercises: [
        present('letra-h', 184, 'Esta es la H mayúscula y la h minúscula. La h es una letra muda: no tiene sonido propio. Al leer una palabra con h, escuchamos el sonido de la vocal que la sigue.',
          words(['helado', 'hoja', 'hilo', 'humo']), {
            letter: 'H h', silentLetter: true, listeningWords: true, prompt: picture('hormiga'),
          }),
        select('reconocer-h', 184, 'Selecciona todas las palabras que contienen la letra h.',
          words(['hormiga', 'hoja', 'hacha', 'huevo', 'mesa', 'luna']), ['hormiga', 'hoja', 'hacha', 'huevo'], { multiple: true }),
        present('combinaciones-h', 184, 'La h es muda. Ha, he, hi, ho y hu suenan como las vocales. Toca cada sílaba para escucharla.',
          hSyllables, { letter: 'H h', silentLetter: true }),
        ...[
          ['búho', 'ho'], ['hacha', 'ha'], ['hamaca', 'ha'], ['cohete', 'he'],
        ].map(([text, answer]) => select(`silaba-${text}`, 184,
          'Lee la palabra y selecciona la sílaba que contiene la letra h.', hSyllables, [syllable(answer).id], { prompt: picture(text) })),
      ],
    },
    {
      id: 'silabas', title: 'Separemos palabras en sílabas', exercises: [
        present('silabas-h', 186, 'Escucha y lee estas palabras. Da una palmada por cada sílaba. Después tocarás las sílabas en orden para formar cada palabra.',
          words(['hola', 'hormiga', 'hermano', 'hijastro', 'harina', 'hada'])),
        ...[
          ['hola', ['la', 'ho']],
          ['hormiga', ['mi', 'hor', 'ga']],
          ['hermano', ['no', 'her', 'ma']],
          ['hijastro', ['jas', 'hi', 'tro']],
          ['harina', ['na', 'ha', 'ri']],
          ['hada', ['da', 'ha']],
        ].map(([answer, pieces]) => order(`formar-${answer}`, 186, pieces, answer)),
        ...['hielo', 'higo', 'huevo', 'hospital'].map((target) => select(`imagen-${target}`, 186,
          'Observa la imagen y selecciona la palabra que le corresponde.',
          words(['higo', 'hija', 'huevo', 'hospital', 'hule', 'hielo']), [target], {
            prompt: picture(target), hideWord: true,
          })),
      ],
    },
    {
      id: 'oraciones', title: 'Palabras y oraciones con H', exercises: [
        ...['hermanos', 'hormiga', 'Homero', 'habas'].map((target) => select(`palabra-${word(target).id}`, 187,
          'Observa el dibujo. Selecciona la palabra que lo nombra.',
          words(['hormiga', 'Homero', 'hermanos', 'habas']), [word(target).id], {
            prompt: picture(target), hideWord: true,
          })),
        order('hugo-habas', 187, ['habas.', 'Mi', 'y', 'Hugo', 'hermana', 'comen'], 'Mi hermana y Hugo comen habas.', true),
        order('hector-hotel', 187, ['hotel.', 'Hilda', 'Héctor', 'trabajan', 'en', 'el', 'y'], 'Hilda y Héctor trabajan en el hotel.', true),
        order('humo-hormigas', 187, ['hormigas.', 'El', 'a', 'humo', 'las', 'espantó'], 'El humo espantó a las hormigas.', true),
      ],
    },
    {
      id: 'practica', title: 'Leamos palabras con H', exercises: [
        present('leer-palabras-h', 188, 'Escucha y lee estas palabras. La h puede estar al inicio o en medio de una palabra, pero no tiene sonido propio.',
          words(['hambre', 'harina', 'herido', 'hormiga', 'hipopótamo', 'hielo', 'búho', 'moho', 'ahijado', 'hueso'])),
        select('h-inicial', 188, 'Selecciona las palabras que empiezan con h.',
          words(['hambre', 'hielo', 'búho', 'moho', 'hueso', 'ahijado']), ['hambre', 'hielo', 'hueso'], { multiple: true }),
        select('h-en-medio', 188, 'Selecciona las palabras que tienen la letra h en medio.',
          words(['ahijado', 'búho', 'moho', 'harina', 'hormiga']), ['ahijado', 'buho', 'moho'], { multiple: true }),
      ],
    },
  ],
}

const part = (title, exercises) => ({ title, exerciseIds: exercises.map((exercise) => exercise.id) })
const [recognition, syllables, sentences, practice] = hLesson.activities
recognition.parts = [
  part('La h es muda', recognition.exercises.slice(0, 1)),
  part('Palabras que tienen h', recognition.exercises.slice(1, 2)),
  part('Ha, he, hi, ho y hu', recognition.exercises.slice(2, 3)),
  part('Encuentra la sílaba con h', recognition.exercises.slice(3)),
]
syllables.parts = [
  part('Escucha y ordena las sílabas', syllables.exercises.slice(0, 7)),
  part('Relaciona palabras y dibujos', syllables.exercises.slice(7)),
]
sentences.parts = [
  part('Elige el nombre de cada dibujo', sentences.exercises.slice(0, 4)),
  part('Ordena las oraciones', sentences.exercises.slice(4)),
]
practice.parts = [
  part('Lee palabras con h', practice.exercises.slice(0, 1)),
  part('La h al inicio o en medio', practice.exercises.slice(1)),
]
