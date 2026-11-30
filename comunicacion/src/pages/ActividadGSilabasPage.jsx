import { useState } from 'react'
import { ArrowRight, Check, RotateCcw } from 'lucide-react'
import ActivityFeedback from '../components/common/ActivityFeedback'
import Button from '../components/common/Button'
import Card from '../components/common/Card'
import LessonAudioButton from '../components/common/LessonAudioButton'
import BackButton from '../components/navigation/BackButton'
import ProgressBar from '../components/progress/ProgressBar'
import BookLessonImage from '../components/lessons/BookLessonImage'
import HighlightedWordReading from '../components/lessons/HighlightedWordReading'
import LessonInstruction from '../components/lessons/LessonInstruction'
import SyllableCards from '../components/lessons/SyllableCards'
import { LetterSound, WordSound } from '../components/lessons/SoundIntroduction'
import useSyllablePractice from '../hooks/useSyllablePractice'
import { formatLetterGroup } from '../data/lessonLabels'
import { getLessonThemeClass } from '../data/lessonColors'
import {
  asAudio, gCompletionInstructionAudio, gLetterPresentation, gPaintBank,
  gPaintInstructionAudio, gPaintTargets, gReadWords, gReadWordsInstructionAudio,
  gSyllableAudio, gSyllableImages, gSyllableImagesInstructionAudio,
  gSyllableOptions, gWordCompletion,
} from '../data/gData'
import { playAudio } from '../lib/audioPlayer'
import { fillBlank } from '../lib/fillBlank'
import { registrarProgreso } from '../lib/progreso'
import '../styles/selection.css'
import '../styles/syllables.css'
import '../styles/completion.css'

const PHASES = ['letra', 'lectura', 'buscar', 'completar', 'reconocer']

function stateClass(selected, feedback, prefix = 'syllable-button') {
  if (!selected) return ''
  if (prefix === 'completion') return feedback === 'correct' ? 'completion-correct' : feedback === 'retry' ? 'completion-incorrect' : 'completion-active'
  return `${prefix}--${feedback === 'correct' ? 'correct' : feedback === 'retry' ? 'incorrect' : 'selected'}`
}

function ActividadGSilabasPage() {
  const [phaseIndex, setPhaseIndex] = useState(0)
  const [showSpecial, setShowSpecial] = useState(false)
  const combinations = showSpecial ? gLetterPresentation.specialCombinations : gLetterPresentation.combinations
  const syllablePractice = useSyllablePractice(combinations)
  const [readIndex, setReadIndex] = useState(0)
  const [targetIndex, setTargetIndex] = useState(0)
  const [painted, setPainted] = useState([])
  const [paintFeedback, setPaintFeedback] = useState('')
  const [choiceIndex, setChoiceIndex] = useState(0)
  const [choice, setChoice] = useState('')
  const [choiceFeedback, setChoiceFeedback] = useState('')
  const phase = PHASES[phaseIndex]
  const target = gPaintTargets[targetIndex]
  const readItem = gReadWords[readIndex]
  const choices = phase === 'reconocer' ? gSyllableImages : gWordCompletion
  const choiceItem = choices[choiceIndex]
  const lastChoice = choiceIndex === choices.length - 1
  const nextPhase = () => setPhaseIndex((current) => current + 1)

  const checkPaint = () => {
    if (paintFeedback || !painted.length) return
    const correctIndices = gPaintBank.flatMap((syllable, index) => syllable === target ? [index] : [])
    const correct = painted.length === correctIndices.length && painted.every((index) => correctIndices.includes(index))
    setPaintFeedback(correct ? 'correct' : 'retry')
    registrarProgreso({ actividad: 'g-silabas', correcto: correct,
      detalle: { leccionId: 'g', fase: 'buscar', ejercicioId: target, respuestas: painted } })
  }

  const nextPaint = () => {
    setPainted([])
    setPaintFeedback('')
    if (targetIndex === gPaintTargets.length - 1) nextPhase()
    else setTargetIndex((current) => current + 1)
  }

  const checkChoice = () => {
    if (choiceFeedback || !choice) return
    const correct = choice === choiceItem.answer
    setChoiceFeedback(correct ? 'correct' : 'retry')
    registrarProgreso({ actividad: 'g-silabas', correcto: correct,
      detalle: { leccionId: 'g', fase: phase, ejercicioId: choiceItem.id } })
  }

  const nextChoice = () => {
    setChoice('')
    setChoiceFeedback('')
    if (lastChoice) {
      setChoiceIndex(0)
      nextPhase()
    } else setChoiceIndex((current) => current + 1)
  }

  return (
    <main className={`page syllables-page ${getLessonThemeClass('g')}`} aria-labelledby="g-silabas-title">
      <BackButton label="Volver a la lección" to="/lecciones/g" />
      <header className="text-center">
        <span className="text-ui-label">Actividad 2</span>
        <h1 id="g-silabas-title">Sílabas con G</h1>
      </header>
      <ProgressBar value={phaseIndex + 1} max={PHASES.length} label={`Parte ${phaseIndex + 1} de ${PHASES.length}`} />

      {phase === 'letra' && <Card className="syllables-card">
        <LessonInstruction audio={gLetterPresentation.instructionAudio}>
          {showSpecial ? 'Ahora conoce gue y gui. En estas sílabas, la u se escribe pero no suena.' : 'Conoce la letra G y sus sílabas ga, go y gu. Toca cada una para escucharla.'}
        </LessonInstruction>
        <LetterSound letter="g" audioSrc={gLetterPresentation.soundAudio}>{formatLetterGroup('g')}</LetterSound>
        <SyllableCards items={combinations} {...syllablePractice} />
        <Button icon={ArrowRight} iconPosition="right" size="large" fullWidth disabled={!syllablePractice.allTouched}
          onClick={() => {
            if (!syllablePractice.allTouched) return
            if (showSpecial) nextPhase()
            else setShowSpecial(true)
          }}>
          {showSpecial ? 'Continuar' : 'Ver gue y gui'}
        </Button>
      </Card>}

      {phase === 'lectura' && <Card className="syllables-card">
        <LessonInstruction audio={gReadWordsInstructionAudio}>Observa la imagen. Escucha la palabra completa y la sílaba resaltada.</LessonInstruction>
        <BookLessonImage key={readItem.image} featured src={readItem.image} alt={readItem.word} />
        <HighlightedWordReading {...readItem} />
        <Button icon={ArrowRight} iconPosition="right" size="large" fullWidth onClick={() => {
          if (readIndex === gReadWords.length - 1) nextPhase()
          else setReadIndex((current) => current + 1)
        }}>{readIndex === gReadWords.length - 1 ? 'Siguiente parte' : 'Siguiente palabra'}</Button>
      </Card>}

      {phase === 'buscar' && <Card className="syllables-card">
        <LessonInstruction audio={gPaintInstructionAudio}>Escucha la sílaba y toca todas las tarjetas que sean iguales.</LessonInstruction>
        <WordSound word={target} audioSrc={gSyllableAudio[target]} />
        <div className="syllables-options syllables-options--pairs">
          {gPaintBank.map((syllable, index) => <button key={index} type="button"
            className={`syllable-button ${stateClass(painted.includes(index), paintFeedback)}`.trim()}
            aria-pressed={painted.includes(index)} disabled={Boolean(paintFeedback)} onClick={() => {
              if (paintFeedback) return
              if (gSyllableAudio[syllable]) playAudio(gSyllableAudio[syllable])
              setPainted((current) => current.includes(index) ? current.filter((item) => item !== index) : [...current, index])
            }}>{syllable}</button>)}
        </div>
        {paintFeedback && <ActivityFeedback correct={paintFeedback === 'correct'} message={paintFeedback === 'correct' ? '¡Muy bien! Encontraste todas.' : 'Revisa las sílabas e inténtalo de nuevo.'} />}
        {!paintFeedback && <Button icon={Check} size="large" fullWidth disabled={!painted.length} onClick={checkPaint}>Comprobar selección</Button>}
        {paintFeedback === 'retry' && <Button variant="retry" icon={RotateCcw} size="large" fullWidth onClick={() => { setPainted([]); setPaintFeedback('') }}>Intentar nuevamente</Button>}
        {paintFeedback === 'correct' && <Button icon={ArrowRight} iconPosition="right" size="large" fullWidth onClick={nextPaint}>
          {targetIndex === gPaintTargets.length - 1 ? 'Siguiente parte' : 'Siguiente sílaba'}
        </Button>}
      </Card>}

      {(phase === 'completar' || phase === 'reconocer') && <Card className={phase === 'completar' ? 'completion-card' : 'selection-card'}>
        <LessonInstruction audio={phase === 'completar' ? gCompletionInstructionAudio : gSyllableImagesInstructionAudio}>
          {phase === 'completar' ? 'Escucha la palabra y elige la sílaba que falta.' : 'Observa la imagen, escucha la palabra y toca la sílaba con la que comienza.'}
        </LessonInstruction>
        <BookLessonImage key={choiceItem.image} featured src={choiceItem.image} alt={choiceItem.word} />
        <LessonAudioButton audio={asAudio(choiceItem.audio)}>Escuchar palabra</LessonAudioButton>
        {phase === 'completar' && <p className="completion-word-pattern" aria-live="polite">{fillBlank(choiceItem.pattern, choice)}</p>}
        <div className={phase === 'completar' ? 'completion-bank' : 'syllables-options'}>
          {gSyllableOptions.map((syllable) => <button key={syllable} type="button"
            className={`${phase === 'completar' ? 'completion-chip text-syllable' : 'syllable-button'} ${stateClass(choice === syllable, choiceFeedback, phase === 'completar' ? 'completion' : 'syllable-button')}`.trim()}
            aria-pressed={choice === syllable} disabled={Boolean(choiceFeedback)} onClick={() => {
              if (choiceFeedback) return
              setChoice(syllable)
              if (gSyllableAudio[syllable]) playAudio(gSyllableAudio[syllable])
            }}>{syllable}</button>)}
        </div>
        {choiceFeedback && <ActivityFeedback correct={choiceFeedback === 'correct'} message={choiceFeedback === 'correct' ? '¡Correcto!' : 'Escucha otra vez e inténtalo de nuevo.'} />}
        {!choiceFeedback && <Button icon={Check} size="large" fullWidth disabled={!choice} onClick={checkChoice}>Comprobar</Button>}
        {choiceFeedback === 'retry' && <Button variant="retry" icon={RotateCcw} size="large" fullWidth onClick={() => { setChoice(''); setChoiceFeedback('') }}>Intentar nuevamente</Button>}
        {choiceFeedback === 'correct' && (phase === 'reconocer' && lastChoice
          ? <Button to="/actividad/g-completar" icon={ArrowRight} iconPosition="right" size="large" fullWidth>Ir a la siguiente actividad</Button>
          : <Button icon={ArrowRight} iconPosition="right" size="large" fullWidth onClick={nextChoice}>{lastChoice ? 'Siguiente parte' : 'Siguiente palabra'}</Button>)}
      </Card>}
    </main>
  )
}

export default ActividadGSilabasPage
