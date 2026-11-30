import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Check, RotateCcw } from 'lucide-react'
import ActivityFeedback from '../components/common/ActivityFeedback'
import Button from '../components/common/Button'
import Card from '../components/common/Card'
import LessonAudioButton from '../components/common/LessonAudioButton'
import BookLessonImage from '../components/lessons/BookLessonImage'
import LessonInstruction from '../components/lessons/LessonInstruction'
import BackButton from '../components/navigation/BackButton'
import ProgressBar from '../components/progress/ProgressBar'
import StarsCounter from '../components/progress/StarsCounter'
import { RewardBurst } from '../components/space/Reward'
import {
  asJAudio,
  jFinalCongratulationsAudio,
  jPracticeInstructionAudio,
  jPracticeWords,
  jProperNounReminderAudio,
  jSentenceCompletion,
  jWordCountingInstructionAudio,
  jWordImageMatch,
  jWordImageMatchInstructionAudio,
} from '../data/jActivities'
import { getLessonThemeClass } from '../data/lessonColors'
import { registrarLeccionCompletada, registrarProgreso } from '../lib/progreso'
import '../styles/selection.css'
import '../styles/completion.css'
import '../styles/sound-intro.css'

const PHASES = ['palabras', 'oraciones', 'relacionar']
const totalExercises = jSentenceCompletion.length + jWordImageMatch.length

function ActividadJFinalPage() {
  const [phaseIndex, setPhaseIndex] = useState(0)
  const [practiceIndex, setPracticeIndex] = useState(0)
  const [sentenceIndex, setSentenceIndex] = useState(0)
  const [selectedCount, setSelectedCount] = useState(null)
  const [matchIndex, setMatchIndex] = useState(0)
  const [selectedImage, setSelectedImage] = useState('')
  const [feedback, setFeedback] = useState('')
  const [stars, setStars] = useState(0)
  const [finished, setFinished] = useState(false)
  const answerLock = useRef(false)

  const phase = PHASES[phaseIndex]
  const themeClass = getLessonThemeClass('j')
  const practiceWord = jPracticeWords[practiceIndex]
  const sentence = jSentenceCompletion[sentenceIndex]
  const matchItem = jWordImageMatch[matchIndex]
  const countOptions = [sentence.wordCount - 1, sentence.wordCount, sentence.wordCount + 1]

  function checkAnswer() {
    if (answerLock.current || feedback) return
    if ((phase === 'oraciones' && selectedCount === null) || (phase === 'relacionar' && !selectedImage)) return
    answerLock.current = true
    const correct = phase === 'oraciones' ? selectedCount === sentence.wordCount : selectedImage === matchItem.answerImage
    setFeedback(correct ? 'correct' : 'retry')
    if (correct) setStars((current) => current + 1)
    registrarProgreso({
      actividad: 'j-final', correcto: correct,
      detalle: { leccionId: 'j', fase: phase === 'oraciones' ? 'contar-palabras' : 'relacionar', ejercicioId: phase === 'oraciones' ? sentence.answer : matchItem.word },
    })
  }

  function resetAnswer() {
    answerLock.current = false
    setSelectedCount(null)
    setSelectedImage('')
    setFeedback('')
  }

  function nextExercise() {
    if (feedback !== 'correct') return
    resetAnswer()
    if (phase === 'oraciones') {
      if (sentenceIndex === jSentenceCompletion.length - 1) setPhaseIndex(2)
      else setSentenceIndex((current) => current + 1)
    } else if (matchIndex === jWordImageMatch.length - 1) setFinished(true)
    else setMatchIndex((current) => current + 1)
  }

  useEffect(() => {
    if (finished) registrarLeccionCompletada('j')
  }, [finished])

  if (finished) return (
    <main className={`page ${themeClass}`}>
      <Card className="selection-card">
        <RewardBurst lessonId="j" />
        <h1>¡Terminaste la lección de la letra J!</h1>
        <p className="text-instruction">Leíste palabras con J, contaste las palabras de las oraciones y reconociste sus imágenes.</p>
        <StarsCounter current={stars} total={totalExercises} label="Estrellas" />
        <LessonAudioButton audio={asJAudio(jFinalCongratulationsAudio)} fullWidth>Escuchar felicitación</LessonAudioButton>
        <Button to="/lecciones/unidad/3" icon={ArrowRight} iconPosition="right" size="large" fullWidth>Volver a las lecciones</Button>
      </Card>
    </main>
  )

  const last = phase === 'oraciones' ? sentenceIndex === jSentenceCompletion.length - 1 : matchIndex === jWordImageMatch.length - 1

  const answerControls = <>
    {feedback && <ActivityFeedback correct={feedback === 'correct'} />}
    {!feedback && <Button icon={Check} size="large" fullWidth disabled={phase === 'oraciones' ? selectedCount === null : !selectedImage} onClick={checkAnswer}>Comprobar</Button>}
    {feedback === 'retry' && <Button variant="retry" icon={RotateCcw} size="large" fullWidth onClick={resetAnswer}>Intentar nuevamente</Button>}
    {feedback === 'correct' && <Button icon={ArrowRight} iconPosition="right" size="large" fullWidth onClick={nextExercise}>
      {phase === 'oraciones' ? last ? 'Siguiente parte' : 'Siguiente oración' : last ? 'Finalizar lección' : 'Siguiente palabra'}
    </Button>}
  </>

  return (
    <main className={`page ${themeClass}`} aria-labelledby="j-final-title">
      <BackButton label="Volver a la lección" to="/lecciones/j" />
      <header className="text-center">
        <span className="text-ui-label">Actividad final</span>
        <h1 id="j-final-title">Practica todo lo aprendido</h1>
      </header>
      <ProgressBar value={phaseIndex + 1} max={PHASES.length} label={`Parte ${phaseIndex + 1} de ${PHASES.length}`} />
      <StarsCounter current={stars} total={totalExercises} label="Estrellas" />

      {phase === 'palabras' && <Card className="selection-card">
        <LessonInstruction audio={jPracticeInstructionAudio}>Observa cada imagen, lee la palabra y repítela en voz alta.</LessonInstruction>
        {practiceWord.isProperNoun && <LessonInstruction audio={jProperNounReminderAudio} audioLabel="Escuchar recordatorio">
          Recuerda: los nombres propios se escriben con mayúscula.
        </LessonInstruction>}
        <img className="selection-image selection-image--featured" src={practiceWord.image} alt={practiceWord.word} />
        <span className="text-word">{practiceWord.word}</span>
        <LessonAudioButton audio={asJAudio(practiceWord.audio)}>Escuchar palabra</LessonAudioButton>
        <Button icon={ArrowRight} iconPosition="right" size="large" fullWidth onClick={() => {
          if (practiceIndex === jPracticeWords.length - 1) setPhaseIndex(1)
          else setPracticeIndex((current) => current + 1)
        }}>{practiceIndex === jPracticeWords.length - 1 ? 'Continuar' : 'Siguiente palabra'}</Button>
      </Card>}

      {phase === 'oraciones' && <Card className="selection-card">
        <LessonInstruction audio={jWordCountingInstructionAudio}>Lee y escucha la oración. Cuenta sus palabras y toca el número correcto.</LessonInstruction>
        <div className="sentence-audio">
          <LessonAudioButton audio={asJAudio(sentence.audio)} className="btn--audio-round sound-intro__audio" aria-label="Escuchar oración">Escuchar oración</LessonAudioButton>
          <p className="text-sentence completion-words-sentence">{sentence.completeSentence}</p>
        </div>
        <div className="completion-bank" role="group" aria-label="Cantidad de palabras">
          {countOptions.map((option) => {
            const selected = selectedCount === option
            const state = selected ? feedback === 'correct' ? 'completion-correct' : feedback === 'retry' ? 'completion-incorrect' : 'completion-active' : ''
            return <button key={option} type="button" className={['completion-chip', 'text-word', state].filter(Boolean).join(' ')}
              aria-pressed={selected} disabled={Boolean(feedback)} onClick={() => { if (!feedback) setSelectedCount(option) }}>{option}</button>
          })}
        </div>
        {answerControls}
      </Card>}

      {phase === 'relacionar' && <Card className="selection-card">
        <LessonInstruction audio={jWordImageMatchInstructionAudio}>Escucha la palabra y toca la imagen que corresponde.</LessonInstruction>
        <LessonAudioButton audio={asJAudio(matchItem.audio)}>Escuchar palabra</LessonAudioButton>
        <div className="selection-options">
          {matchItem.options.map((option) => {
            const selected = selectedImage === option.image
            const state = selected ? feedback === 'correct' ? 'selection-button--correct' : feedback === 'retry' ? 'selection-button--incorrect' : 'selection-button--selected' : ''
            return <button key={option.name} type="button" className={['selection-button', state].filter(Boolean).join(' ')}
              aria-label={option.name} aria-pressed={selected} disabled={Boolean(feedback)} onClick={() => { if (!feedback) setSelectedImage(option.image) }}>
              <BookLessonImage className="selection-image" src={option.image} alt={option.name} hideLabel />
            </button>
          })}
        </div>
        {answerControls}
      </Card>}


    </main>
  )
}

export default ActividadJFinalPage
