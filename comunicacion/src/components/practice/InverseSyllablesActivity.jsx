import { Fragment, useEffect, useRef, useState } from 'react'
import { ArrowRight, Check, RotateCcw } from 'lucide-react'
import ActivityFeedback from '../common/ActivityFeedback'
import Button from '../common/Button'
import Card from '../common/Card'
import LessonAudioButton from '../common/LessonAudioButton'
import BookLessonImage from '../lessons/BookLessonImage'
import LessonInstruction from '../lessons/LessonInstruction'
import ListeningWords from '../lessons/ListeningWords'
import SyllableCards from '../lessons/SyllableCards'
import StoryCard from '../lessons/StoryCard'
import BackButton from '../navigation/BackButton'
import ProgressBar from '../progress/ProgressBar'
import { RewardBurst } from '../space/Reward'
import { getLessonThemeClass } from '../../data/lessonColors'
import { siCongratulationsAudio } from '../../data/silabasInversasData'
import useSyllablePractice from '../../hooks/useSyllablePractice'
import { playAudio } from '../../lib/audioPlayer'
import { allInversePartsCompleted, getCompletedInverseParts, nextInversePart } from '../../lib/inverseSyllables'
import { obtenerProgreso, registrarLeccionCompletada, registrarProgreso } from '../../lib/progreso'
import '../../styles/selection.css'
import '../../styles/syllables.css'
import '../../styles/completion.css'
import '../../styles/reading.css'
import '../../styles/sound-intro.css'
import '../../styles/inverse-syllables.css'

const LESSON_ID = 'silabas-inversas'
const LESSON_ROUTE = '/lecciones/silabas-inversas'
const audio = (src) => ({ src, available: Boolean(src) })
const sameSelection = (selected, expected) => selected.length === expected.length && expected.every((item) => selected.includes(item))

function InverseSyllablesActivity({ config }) {
  const { part } = config
  const [review, setReview] = useState(0)
  const syllables = useSyllablePractice(config.combinations, review)
  const [phaseIndex, setPhaseIndex] = useState(0)
  const [soundSelected, setSoundSelected] = useState([])
  const [readingSelected, setReadingSelected] = useState([])
  const [traceIndex, setTraceIndex] = useState(0)
  const [sentenceIndex, setSentenceIndex] = useState(0)
  const [filledBlanks, setFilledBlanks] = useState([])
  const [selectedOption, setSelectedOption] = useState('')
  const [pictureIndex, setPictureIndex] = useState(0)
  const [feedback, setFeedback] = useState('')
  const [completedParts, setCompletedParts] = useState([])
  const [finished, setFinished] = useState(false)
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState('')
  const answerLock = useRef(false)
  const saveLock = useRef(false)

  const phases = ['letra', 'sonidos', 'lectura', 'trazar', 'oraciones', ...(config.naming ? ['nombrar'] : [])]
  const phase = phases[phaseIndex]
  const combinationText = config.combinations.map((item) => item.syllable).join(', ')
  const themeClass = getLessonThemeClass(LESSON_ID)
  const traceWord = config.traceWords[traceIndex]
  const sentence = config.sentences[sentenceIndex]
  const picture = config.naming?.[pictureIndex]
  const allCompleted = allInversePartsCompleted(completedParts)
  const nextPart = nextInversePart(part, completedParts)

  useEffect(() => {
    let active = true
    obtenerProgreso().then((records) => {
      if (active) setCompletedParts((current) => [...new Set([...current, ...getCompletedInverseParts(records)])])
    }).catch(() => {})
    return () => { active = false }
  }, [part])

  function clearFeedback() {
    answerLock.current = false
    setFeedback('')
    setSaveError('')
  }

  function retry() {
    clearFeedback()
    if (phase === 'sonidos') setSoundSelected([])
    if (phase === 'lectura') setReadingSelected([])
    if (phase === 'oraciones' || phase === 'nombrar') {
      setFilledBlanks([])
      setSelectedOption('')
    }
  }

  function toggleSound(item) {
    if (feedback || answerLock.current) return
    if (item.audio) playAudio(item.audio)
    setSoundSelected((current) => current.includes(item.id) ? current.filter((id) => id !== item.id) : [...current, item.id])
  }

  function toggleReading(word) {
    if (feedback || answerLock.current) return
    setReadingSelected((current) => current.includes(word) ? current.filter((item) => item !== word) : [...current, word])
  }

  function checkAnswer() {
    if (feedback || answerLock.current) return
    let correct
    let exerciseId = phase
    if (phase === 'sonidos') {
      if (!soundSelected.length) return
      correct = sameSelection(soundSelected, config.soundImages.filter((item) => item.hasSound).map((item) => item.id))
    } else if (phase === 'lectura') {
      if (!readingSelected.length) return
      correct = sameSelection(readingSelected, config.readingWords.filter((item) => item.hasSound).map((item) => item.word))
    } else if (phase === 'oraciones') {
      exerciseId = sentence.id
      if (config.sentenceType === 'blanks') {
        if (filledBlanks.length !== sentence.blanks.length) return
        correct = filledBlanks.every((word, index) => word === sentence.blanks[index])
      } else {
        if (!selectedOption) return
        correct = config.sentenceType === 'images'
          ? Boolean(sentence.options.find((item) => item.id === selectedOption)?.isCorrect)
          : selectedOption === sentence.answer
      }
    } else if (phase === 'nombrar') {
      if (!selectedOption) return
      exerciseId = picture.id
      correct = selectedOption === picture.answer
    } else return

    answerLock.current = true
    setFeedback(correct ? 'correct' : 'retry')
    if (!correct || !completedParts.includes(part)) registrarProgreso({
      actividad: `silabas-inversas-${part}`,
      correcto: correct,
      detalle: { leccionId: LESSON_ID, parte: part, fase: phase, ejercicioId: exerciseId },
    })
  }

  async function finishActivity() {
    if (saveLock.current) return
    saveLock.current = true
    setSaving(true)
    setSaveError('')
    try {
      if (!completedParts.includes(part)) {
        const result = await registrarLeccionCompletada(LESSON_ID, part)
        if (result.error || result.skipped) {
          setSaveError(result.skipped ? 'Inicia sesión para guardar la actividad.' : 'No se pudo guardar. Intenta nuevamente.')
          return
        }
      }
      const records = await obtenerProgreso()
      setCompletedParts((current) => [...new Set([...current, ...getCompletedInverseParts(records), part])])
      setFinished(true)
    } catch {
      setSaveError('No se pudo guardar. Intenta nuevamente.')
    } finally {
      saveLock.current = false
      setSaving(false)
    }
  }

  function advance() {
    if (phase === 'letra') {
      if (!syllables.allTouched) return
    } else if (phase !== 'trazar' && feedback !== 'correct') return

    if (phase === 'trazar' && traceIndex < config.traceWords.length - 1) {
      setTraceIndex((current) => current + 1)
    } else if (phase === 'oraciones' && sentenceIndex < config.sentences.length - 1) {
      setSentenceIndex((current) => current + 1)
      setFilledBlanks([])
      setSelectedOption('')
    } else if (phase === 'nombrar' && pictureIndex < config.naming.length - 1) {
      setPictureIndex((current) => current + 1)
      setSelectedOption('')
    } else if (phaseIndex === phases.length - 1) {
      finishActivity()
      return
    } else {
      setPhaseIndex((current) => current + 1)
      setSelectedOption('')
    }
    clearFeedback()
  }

  function restart() {
    setReview((current) => current + 1)
    setPhaseIndex(0)
    setSoundSelected([])
    setReadingSelected([])
    setTraceIndex(0)
    setSentenceIndex(0)
    setPictureIndex(0)
    setFilledBlanks([])
    setSelectedOption('')
    setFinished(false)
    clearFeedback()
  }

  const selectionClass = (selected) => ['selection-button', selected
    ? feedback === 'correct' ? 'selection-button--correct'
      : feedback === 'retry' ? 'selection-button--incorrect' : 'selection-button--selected' : ''].filter(Boolean).join(' ')
  const hasSelection = phase === 'sonidos' ? soundSelected.length > 0
    : phase === 'lectura' ? readingSelected.length > 0
      : phase === 'oraciones' && config.sentenceType === 'blanks'
        ? filledBlanks.length === sentence.blanks.length : Boolean(selectedOption)
  const isLastSentence = sentenceIndex === config.sentences.length - 1
  const isLastPicture = config.naming && pictureIndex === config.naming.length - 1
  const nextLabel = phase === 'trazar' ? traceIndex === config.traceWords.length - 1 ? 'Siguiente parte' : 'Siguiente palabra'
    : phase === 'oraciones' ? !isLastSentence ? 'Siguiente oración' : config.naming ? 'Siguiente parte' : 'Terminar actividad'
      : phase === 'nombrar' ? isLastPicture ? 'Terminar actividad' : 'Siguiente dibujo'
        : 'Siguiente parte'

  function answerControls() {
    return <>
      {feedback && <ActivityFeedback correct={feedback === 'correct'} />}
      {!feedback && <Button icon={Check} size="large" fullWidth disabled={!hasSelection} onClick={checkAnswer}>Comprobar</Button>}
      {feedback === 'retry' && <Button variant="retry" icon={RotateCcw} size="large" fullWidth onClick={retry}>Intentar nuevamente</Button>}
      {saveError && <p className="inverse-syllables-error" role="alert">{saveError}</p>}
      {feedback === 'correct' && <Button icon={ArrowRight} iconPosition="right" size="large" fullWidth disabled={saving} onClick={advance}>
        {saving ? 'Guardando…' : saveError ? 'Guardar y continuar' : nextLabel}
      </Button>}
    </>
  }

  if (finished) return (
    <main className={`page selection-page inverse-syllables-page ${themeClass}`} aria-labelledby={`si-${part}-finished-title`}>
      <Card className="selection-card">
        <h1 id={`si-${part}-finished-title`}>{allCompleted ? '¡Terminaste las sílabas inversas!' : `¡Completaste la actividad con ${part}!`}</h1>
        <RewardBurst lessonId={allCompleted ? LESSON_ID : undefined} awardShiny={false}
          title={allCompleted ? '¡Ganaste tu sello!' : '¡Muy bien!'} />
        <LessonAudioButton audio={audio(allCompleted ? siCongratulationsAudio : config.completionAudio)}>Escuchar felicitación</LessonAudioButton>
        {nextPart && <Button to={`/actividad/silabas-inversas-${nextPart}`} icon={ArrowRight} iconPosition="right" size="large" fullWidth>
          Continuar con {nextPart}
        </Button>}
        <Button variant="secondary" icon={RotateCcw} size="large" fullWidth onClick={restart}>Volver a repasar</Button>
        <Button to={LESSON_ROUTE} variant="secondary" size="large" fullWidth>Ver las actividades</Button>
        {allCompleted && <Button to="/lecciones/unidad/2" icon={ArrowRight} iconPosition="right" size="large" fullWidth>Volver a la Unidad 2</Button>}
      </Card>
    </main>
  )

  return (
    <main className={`page selection-page inverse-syllables-page ${themeClass}`} aria-labelledby={`si-${part}-title`}>
      <BackButton label="Volver a la lección" to={LESSON_ROUTE} />
      <header className="text-center">
        <span className="text-ui-label">Sílabas inversas con {part}</span>
        <h1 id={`si-${part}-title`}>{combinationText}</h1>
      </header>
      <ProgressBar value={phaseIndex + 1} max={phases.length} label={`Parte ${phaseIndex + 1} de ${phases.length}`} />

      {phase === 'letra' && <Card className="syllables-card">
        <LessonInstruction audio={config.instructionAudio}>
          Escucha y repite las sílabas. La vocal va antes de la letra <strong>{part}</strong>.
        </LessonInstruction>
        <SyllableCards items={config.combinations} {...syllables} />
        <ListeningWords items={config.examples} instruction={`Ahora escucha estas palabras con ${combinationText}.`} instructionAudio={config.exampleInstructionAudio} />
        <Button icon={ArrowRight} iconPosition="right" size="large" fullWidth disabled={!syllables.allTouched} onClick={advance}>Continuar</Button>
      </Card>}

      {phase === 'sonidos' && <Card className="selection-card">
        <LessonInstruction audio={config.soundInstructionAudio}>Escucha los nombres y toca los dibujos que tienen sonido {combinationText}.</LessonInstruction>
        <div className="selection-options">
          {config.soundImages.map((item) => <button key={item.id} type="button" className={selectionClass(soundSelected.includes(item.id))}
            aria-pressed={soundSelected.includes(item.id)} disabled={Boolean(feedback)} onClick={() => toggleSound(item)}>
            <BookLessonImage key={item.image} src={item.image} alt={item.word} />
            <span className="selection-word">{item.word}</span>
          </button>)}
        </div>
        {answerControls()}
      </Card>}

      {phase === 'lectura' && <>
        <LessonInstruction audio={config.reading.instructionAudio}>Escucha la historia y sigue la lectura.</LessonInstruction>
        <StoryCard
          key={part}
          lessonId={LESSON_ID}
          title={config.reading.title ?? 'Leamos la historia'}
          paragraphs={config.reading.paragraphs}
          image={config.reading.image}
          imageAlt={config.reading.imageAlt}
          audio={config.reading.audio}
        />
        <Card className="selection-card">
          <LessonInstruction audio={config.reading.selectionInstructionAudio}>Toca todas las palabras del cuento que tienen sonido {combinationText}.</LessonInstruction>
          <div className="selection-options">
            {config.readingWords.map((item) => <button key={item.word} type="button" className={selectionClass(readingSelected.includes(item.word))}
              aria-pressed={readingSelected.includes(item.word)} disabled={Boolean(feedback)} onClick={() => toggleReading(item.word)}>
              <span className="selection-word">{item.word}</span>
            </button>)}
          </div>
          {answerControls()}
        </Card>
      </>}

      {phase === 'trazar' && <Card className="selection-card">
        <LessonInstruction audio={config.traceInstructionAudio}>Lee la palabra, escúchala y repítela en voz alta.</LessonInstruction>
        {traceWord.isProperNoun && <LessonInstruction audio={config.reminderAudio} audioLabel="Escuchar recordatorio">
          Recuerda: los nombres propios se escriben con mayúscula.
        </LessonInstruction>}
        <BookLessonImage key={traceWord.image} featured src={traceWord.image} alt={traceWord.word} />
        <span className="text-word">{traceWord.word}</span>
        <LessonAudioButton audio={audio(traceWord.audio)}>Escuchar palabra</LessonAudioButton>
        <Button icon={ArrowRight} iconPosition="right" size="large" fullWidth onClick={advance}>{nextLabel}</Button>
      </Card>}

      {phase === 'oraciones' && <Card className="selection-card">
        <LessonInstruction audio={config.sentenceInstructionAudio}>
          {config.sentenceType === 'blanks' ? 'Escucha la oración y elige las palabras que faltan.'
            : config.sentenceType === 'images' ? 'Lee y escucha la oración. Elige la imagen que corresponde.'
              : 'Escucha la oración y elige la palabra que la completa.'}
        </LessonInstruction>
        {sentence.image && <BookLessonImage key={sentence.image} featured src={sentence.image} alt="Imagen de la oración" />}
        <div className="sentence-audio">
          <LessonAudioButton audio={audio(sentence.audio)} className="btn--audio-round sound-intro__audio" aria-label="Escuchar oración">Escuchar oración</LessonAudioButton>
          <p className="text-sentence completion-words-sentence" aria-live="polite">
            {config.sentenceType === 'blanks' ? sentence.template.split('___').map((text, index) => <Fragment key={index}>
              {index > 0 && <span className={`completion-word-slot${filledBlanks[index - 1] ? ' filled' : ''}`}>{filledBlanks[index - 1] || '____'}</span>}{text}
            </Fragment>) : config.sentenceType === 'images' ? sentence.sentence : sentence.template.replace('___', selectedOption || '________')}
          </p>
        </div>
        <div className="selection-options">
          {config.sentenceType === 'blanks' ? config.wordOptions.map((word) => <button key={word} type="button"
            className={selectionClass(filledBlanks.includes(word))} aria-pressed={filledBlanks.includes(word)}
            disabled={Boolean(feedback) || filledBlanks.length >= sentence.blanks.length}
            onClick={() => { if (!feedback) setFilledBlanks((current) => current.length < sentence.blanks.length ? [...current, word] : current) }}>
            <span className="selection-word">{word}</span>
          </button>) : sentence.options.map((option) => {
            const id = config.sentenceType === 'images' ? option.id : option.name
            return <button key={id} type="button" className={selectionClass(selectedOption === id)} aria-pressed={selectedOption === id}
              disabled={Boolean(feedback)} aria-label={option.label ?? option.name}
              onClick={() => { if (!feedback) setSelectedOption(id) }}>
              <BookLessonImage key={option.image} src={option.image} alt={option.label ?? option.name} hideLabel />
              {config.sentenceType === 'choices' && <span className="selection-word">{option.name}</span>}
            </button>
          })}
        </div>
        {config.sentenceType === 'blanks' && !feedback && <Button variant="secondary" icon={RotateCcw} className="inverse-syllables-clear"
          disabled={!filledBlanks.length} onClick={() => setFilledBlanks((current) => current.slice(0, -1))}>Quitar</Button>}
        {answerControls()}
      </Card>}

      {phase === 'nombrar' && <Card className="selection-card">
        <LessonInstruction audio={config.namingInstructionAudio}>Observa el dibujo y elige la palabra que lo nombra.</LessonInstruction>
        <BookLessonImage key={picture.image} featured src={picture.image} alt="Dibujo para adivinar y nombrar" />
        <LessonAudioButton audio={audio(picture.audio)}>Escuchar pista</LessonAudioButton>
        <div className="selection-options">
          {picture.options.map((word) => <button key={word} type="button" className={selectionClass(selectedOption === word)}
            aria-pressed={selectedOption === word} disabled={Boolean(feedback)} onClick={() => { if (!feedback) setSelectedOption(word) }}>
            <span className="selection-word">{word}</span>
          </button>)}
        </div>
        {answerControls()}
      </Card>}
    </main>
  )
}

export default InverseSyllablesActivity
