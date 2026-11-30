import { createBookContent } from './bookLessonHelpers.js'

const { audio, word, syllable, instruction, select, present, order } = createBookContent('f')
const words = (values, illustrated = false) => values.map((value) => word(value, illustrated))
const paragraphs = [
  'Me llamo Felipe y tengo diez años. Vivo en un pueblo pequeño. Mi familia celebró una fiesta por el aniversario de bodas de mis abuelos. A la fiesta llegaron todos mis familiares. ¡Yo estaba feliz!',
  'Como íbamos a estar todos juntos, mi papá contrató a un fotógrafo para que tomara una foto de la familia. Así, tendríamos un bonito recuerdo de ese día especial.',
  'El fotógrafo colocó atrás a las personas más altas, y a todos los niños, adelante. Mis abuelos quedaron en el centro. Mi abuela quería que la foto se hiciera debajo del primer árbol que ellos plantaron después de casarse.',
  'En la foto familiar aparecen mis tíos, tías, primas, primos, la abuela, el abuelo, mi papá, mi mamá, mi hermana y, por supuesto, yo, Felipe. Soy el que tiene el dedo pulgar hacia arriba. ¿Quieres verla? ¡Quedó hermosa!',
]
const questions = [
  '¿Te has tomado alguna foto familiar? ¿Cuándo? Comparte.',
  'Se le llama narrador a quien cuenta una historia. ¿Quién narra la historia? ¿El narrador es parte de la historia?',
  '¿Por qué se reunió la familia de Felipe?',
  '¿Dónde fue tomada la foto de la familia? ¿Por qué la abuela escogió ese lugar?',
  '¿Qué opinas de cómo colocó el fotógrafo a la familia?',
]

export const fLesson = {
  id: 'f', letter: 'F', unitId: 4, pages: '139–146',
  showOptionAudioIcon: false,
  reading: {
    title: 'La foto familiar', paragraphs,
    instruction: instruction('lectura', 'Ahora aprenderás la letra efe. Escucha la siguiente historia.'),
    audio: audio('la-foto-familiar', `La foto familiar\n\n${paragraphs.join('\n\n')}`, 'Historia'),
    image: '/images/lecciones/f/lectura-f.png',
    imageAlt: 'Felipe y su familia reunidos debajo del árbol para la foto familiar.',
    questions: questions.map((text) => ({ text })),
  },
  feedback: {
    correct: audio('respuesta-correcta', '¡Correcto! Puedes continuar.'),
    retry: audio('intenta-otra-vez', 'Escucha de nuevo e inténtalo otra vez.'),
    completed: audio('felicitacion-final', '¡Terminaste la lección de la letra F! Vuelve a las lecciones de la Unidad 4.'),
  },
  activities: [
    { id: 'sonidos', title: 'Reconozcamos el sonido de F', exercises: [
      present('sonido-f', 140, 'Escucha el sonido de la letra F. Pronúncialo y repite las palabras.',
        words(['Felipe', 'fila', 'feliz', 'fácil']),
        { prompt: word('familia', true), sound: audio('sonido-f', '/f/ (sonido sostenido, sin decir «efe»)', 'Sonidos') }),
      select('sonido-inicial', 140, 'Escucha los nombres. Selecciona los dibujos que empiezan con el mismo sonido que familia.',
        words(['falda', 'fuego', 'pie', 'flecha', 'mochila', 'flor'], true), ['falda', 'fuego', 'flecha', 'flor'], { multiple: true, showOptionLabels: true }),
      select('juego-sonidos', 140, 'Escucha las palabras. Selecciona todas las que tienen el sonido de la letra F.',
        words(['feo', 'Fabiola', 'Luna', 'finca', 'famoso', 'pelo', 'chorizo', 'forma', 'fuerte', 'fino', 'jarra', 'faja', 'fútbol']),
        words(['feo', 'Fabiola', 'finca', 'famoso', 'forma', 'fuerte', 'fino', 'faja', 'fútbol']).map((item) => item.id), { multiple: true }),
      ...[['foca', 'foto'], ['faro', 'fantasma'], ['fideos', 'fila']].map(([source, answer]) => select(
        `pareja-${source}`, 140, 'Escucha los nombres y elige el dibujo que comienza con los mismos dos sonidos.',
        words(['fantasma', 'fila', 'foto'], true), [answer], { prompt: { ...word(source, true), listenLabel: 'palabra' }, hideWord: true })),
      select('sonido-ultima-silaba', 141, 'Selecciona los dibujos cuyos nombres tienen el sonido de F en la última sílaba.',
        words(['jirafa', 'estufa', 'delfín', 'corona', 'café', 'plancha'], true), ['jirafa', 'estufa', 'delfin', 'cafe'], { multiple: true, showOptionLabels: true }),
      ...['perfume', 'flauta', 'elefante', 'fiebre', 'fogata'].map((text) => select(
        `clasificar-${text}`, 141, 'Escucha la palabra. ¿El sonido de F está al inicio o en medio?',
        words(['inicio', 'medio']), [text.startsWith('f') ? 'inicio' : 'medio'], { prompt: { ...word(text, true), listenLabel: 'palabra' } })),
      { id: 'casillas-f', page: 142, type: 'boxes',
        instruction: instruction('casillas-f', 'Escucha y pronuncia despacio cada palabra. Cada casilla representa el sonido de una sola letra. Toca la casilla donde escuchas el sonido de la letra f.'),
        items: ['foco', 'sofá', 'café', 'faro'].map((text) => ({
          ...word(text, true), listenLabel: 'palabra', boxes: text.length, answer: text.indexOf('f'),
        })),
      },
      select('tres-objetos', 142, 'Selecciona tres objetos que tengan el sonido de F en su nombre.',
        words(['foco', 'mochila', 'flauta', 'flor', 'pie'], true), ['foco', 'flauta', 'flor'], { multiple: true }),
    ] },
    { id: 'silabas', title: 'La letra F y sus sílabas', exercises: [
      present('letra-f', 143, 'Esta es la F mayúscula y la f minúscula. Observa sus formas. Escucha y repite las combinaciones de f con las vocales.',
        ['fa', 'fe', 'fi', 'fo', 'fu'].map(syllable), { letter: 'F f', letterAudio: audio('sonido-f', '/f/ (sonido sostenido, sin decir «efe»)', 'Sonidos') }),
      select('reconocer-mayuscula', 144, 'Selecciona la F mayúscula.', [{ id: 'mayuscula', label: 'F' }, { id: 'minuscula', label: 'f' }], ['mayuscula'], { optionTextClass: 'text-letter' }),
      select('reconocer-minuscula', 144, 'Selecciona la f minúscula.', [{ id: 'mayuscula', label: 'F' }, { id: 'minuscula', label: 'f' }], ['minuscula'], { optionTextClass: 'text-letter' }),
      ...[['farol', 'fa'], ['feria', 'fe'], ['firma', 'fi'], ['fuente', 'fu']].map(([text, answer]) => select(
        `silaba-${text}`, 143, 'Lee y escucha la palabra. Selecciona la combinación de F con una vocal que encuentres.',
        ['fa', 'fe', 'fi', 'fo', 'fu'].map(syllable), [answer], { prompt: word(text, true) })),
      ...[['jefa', 'fa'], ['futuro', 'fu'], ['fino', 'fi'], ['profe', 'fe'], ['foco', 'fo'], ['feo', 'fe'], ['fama', 'fa'], ['fósforo', 'fo'], ['fibra', 'fi'], ['fuerte', 'fu']].map(([text, answer]) => select(
        `reconocer-${text}`, 143, 'Lee y escucha la palabra. Selecciona la combinación de F con una vocal que encuentres.',
        ['fa', 'fe', 'fi', 'fo', 'fu'].map(syllable), [answer], { prompt: word(text) })),
    ] },
    { id: 'completar', title: 'Formemos palabras con F', exercises: [
      ...Object.entries({ foca: ['c', 'f', 'a', 'o'], faro: ['a', 'o', 'f', 'r'], fiesta: ['s', 'f', 'a', 'e', 't', 'i'], fuente: ['e', 't', 'f', 'e', 'u', 'n'] }).map(([text, letters]) => ({
        ...order(`letras-${text}`, 145, letters, text),
        instruction: instruction('formar-letras', 'Escucha el nombre del dibujo. Selecciona las letras en orden para formar su nombre.'),
        options: letters.map((label) => ({ label, id: label })), compactOptions: true, prompt: { ...word(text, true), listenLabel: 'palabra' }, hideWord: true,
      })),
      ...[['foco', ['co', 'fo']], ['filo', ['lo', 'fi']], ['perfume', ['me', 'per', 'fu']], ['enfermo', ['mo', 'en', 'fer']], ['famosa', ['mo', 'sa', 'fa']]].map(([answer, pieces]) => order(`formar-${answer}`, 145, pieces, answer)),
    ] },
    { id: 'final', title: 'Palabras y oraciones con F', exercises: [
      ...['faro', 'fila', 'Fabi', 'Felipe', 'foca', 'firma'].map((text) => select(
        `nombre-${text.toLowerCase()}`, 146, 'Escucha los nombres y selecciona la palabra que corresponde al dibujo.',
        words(['Felipe', 'firma', 'fila', 'Fabi', 'foca', 'faro']), [word(text).id], { prompt: { ...word(text, true), listenLabel: 'palabra' }, hideWord: true })),
      ...['familia', 'jirafa', 'feria'].map((text) => ({
        id: `oracion-${text}`, page: 146, type: 'oral', prompt: word(text, true),
        record: true, recordLabel: 'Grabar mi oración', hideWord: true, hidePromptAudio: true,
        instruction: instruction('oracion-general', 'Observa el dibujo. Inventa y di una oración sobre él. Puedes grabarla o decirla con tu maestra. Recuerda que al escribir una oración se empieza con mayúscula y se termina con punto.'),
      })),
    ] },
  ],
}

// A part can contain several words without becoming a new activity each time.
const part = (title, exercises) => ({ title, exerciseIds: exercises.map((exercise) => exercise.id) })
const [sounds, syllables, completion, final] = fLesson.activities
sounds.parts = [
  part('El sonido de F', sounds.exercises.slice(0, 1)),
  part('Palabras que empiezan con F', sounds.exercises.slice(1, 2)),
  part('Encuentra el sonido de F', sounds.exercises.slice(2, 3)),
  part('Palabras que comienzan igual', sounds.exercises.filter((item) => item.id.startsWith('pareja-'))),
  part('F en la última sílaba', sounds.exercises.filter((item) => item.id === 'sonido-ultima-silaba')),
  part('F al inicio o en medio', sounds.exercises.filter((item) => item.id.startsWith('clasificar-'))),
  part('Una casilla por cada sonido', sounds.exercises.filter((item) => item.id === 'casillas-f')),
  part('Objetos con F', sounds.exercises.filter((item) => item.id === 'tres-objetos')),
]
syllables.parts = [
  part('Escucha las sílabas', syllables.exercises.slice(0, 1)),
  part('F mayúscula y f minúscula', syllables.exercises.slice(1, 3)),
  part('Sílabas en dibujos', syllables.exercises.filter((item) => item.id.startsWith('silaba-'))),
  part('Sílabas en palabras', syllables.exercises.slice(7)),
]
completion.parts = [
  part('Forma palabras con letras', completion.exercises.slice(0, 4)),
  part('Forma palabras con sílabas', completion.exercises.slice(4)),
]
final.parts = [
  part('Relaciona palabras y dibujos', final.exercises.slice(0, 6)),
  part('Inventa una oración', final.exercises.slice(6)),
]
