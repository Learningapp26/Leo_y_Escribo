import ActivityFeedback from '../components/common/ActivityFeedback'
import BookLessonImage from '../components/lessons/BookLessonImage'
import { useState } from 'react'
import { ArrowRight, Check, RotateCcw } from 'lucide-react'

import Button from '../components/common/Button'
import Card from '../components/common/Card'
import LessonAudioButton from '../components/common/LessonAudioButton'
import BackButton from '../components/navigation/BackButton'
import ProgressBar from '../components/progress/ProgressBar'
import { getLessonThemeClass } from '../data/lessonColors'
import {
  asAudio,
  rDrawingInstructionAudio,
  rDrawingSyllables,
  rSyllableAudio,
  rSyllableOptions,
  rWordMatch,
  rWordMatchInstructionAudio,
} from '../data/rLessonData'
import { playAudio } from '../lib/audioPlayer'
import { registrarProgreso } from '../lib/progreso'
import '../styles/selection.css'
import '../styles/syllables.css'
import '../styles/completion.css'

// Página 33 del libro: elegir la sílaba de cada dibujo y unir dibujos con palabras.
const PHASES = ['dibujos', 'unir']

function playIfAvailable(audio) {
  if (audio) playAudio(audio)
}

function selectionClass(selected, result) {
  if (!selected) return ''
  if (result === 'correct') return 'selection-button--correct'
  if (result === 'retry') return 'selection-button--incorrect'
  return 'selection-button--selected'
}

function ActividadRCompletarPage() {
  const [phaseIndex, setPhaseIndex] = useState(0)
  const phase = PHASES[phaseIndex]
  const themeClass = getLessonThemeClass('r')

  // Fase 1: nombrar el dibujo y elegir su sílaba con r
  const [drawIndex, setDrawIndex] = useState(0)
  const [drawSelected, setDrawSelected] = useState('')
  const [drawResult, setDrawResult] = useState('')
  const drawing = rDrawingSyllables[drawIndex]
  const isLastDrawing = drawIndex === rDrawingSyllables.length - 1

  const checkDrawing = () => {
    if (!drawSelected || drawResult) return
    const isCorrect = drawSelected === drawing.answer
    setDrawResult(isCorrect ? 'correct' : 'retry')

    registrarProgreso({
      actividad: 'r-completar',
      correcto: isCorrect,
      detalle: { leccionId: 'r', fase: 'dibujos', ejercicioId: drawing.id },
    })
  }

  const resetDrawing = () => {
    setDrawSelected('')
    setDrawResult('')
  }

  const nextDrawing = () => {
    if (drawResult !== 'correct') return
    resetDrawing()
    if (isLastDrawing) {
      setPhaseIndex(1)
      return
    }
    setDrawIndex((current) => current + 1)
  }

  // Fase 2: unir cada dibujo con su palabra
  const [matchIndex, setMatchIndex] = useState(0)
  const [matchSelected, setMatchSelected] = useState('')
  const [matchResult, setMatchResult] = useState('')
  const matchItem = rWordMatch[matchIndex]
  const isLastMatch = matchIndex === rWordMatch.length - 1

  const checkMatch = () => {
    if (!matchSelected || matchResult) return
    const isCorrect = matchSelected === matchItem.answer
    setMatchResult(isCorrect ? 'correct' : 'retry')
    if (isCorrect) playIfAvailable(matchItem.wordAudio)

    registrarProgreso({
      actividad: 'r-completar',
      correcto: isCorrect,
      detalle: { leccionId: 'r', fase: 'unir', ejercicioId: matchItem.id },
    })
  }

  const resetMatch = () => {
    setMatchSelected('')
    setMatchResult('')
  }

  const nextMatch = () => {
    if (matchResult !== 'correct' || isLastMatch) return
    resetMatch()
    setMatchIndex((current) => current + 1)
  }

  return (
    <main className={`page selection-page ${themeClass}`} aria-labelledby="r-completar-title">
      <BackButton label="Volver a la lección" to="/lecciones/r" />

      <header className="text-center">
        <span className="text-ui-label">Actividad 3</span>
        <h1 id="r-completar-title">Completamos palabras con r</h1>
      </header>

      <ProgressBar value={phaseIndex + 1} max={PHASES.length} label={`Parte ${phaseIndex + 1} de ${PHASES.length}`} />

      {phase === 'dibujos' && (
        <Card className="selection-card">
          <div className="selection-instructions">
            <p className="text-instruction">
              Nombra el dibujo despacio. Escucha si la r suena fuerte o suave y
              toca la sílaba que corresponde.
            </p>
            <LessonAudioButton audio={asAudio(rDrawingInstructionAudio)}>
              Escuchar instrucción
            </LessonAudioButton>
          </div>

          <BookLessonImage key={drawing.image} featured src={drawing.image} alt={drawing.word} />

          <LessonAudioButton audio={asAudio(drawing.wordAudio)}>Escuchar palabra</LessonAudioButton>

          <div className="syllables-options">
            {rSyllableOptions.map((syllable) => {
              const selected = drawSelected === syllable
              const stateClass = !selected ? ''
                : drawResult === 'correct' ? 'syllable-button--correct'
                  : drawResult === 'retry' ? 'syllable-button--incorrect'
                    : 'syllable-button--selected'
              return (
                <button
                  className={['syllable-button', stateClass].filter(Boolean).join(' ')}
                  type="button"
                  key={syllable}
                  aria-pressed={selected}
                  disabled={Boolean(drawResult)}
                  onClick={() => {
                    if (drawResult) return
                    playIfAvailable(rSyllableAudio[syllable])
                    setDrawSelected(syllable)
                  }}
                >
                  {syllable}
                </button>
              )
            })}
          </div>

          {drawResult === 'correct' && (
            <ActivityFeedback correct message={<>¡Correcto! {drawing.word} lleva {drawing.answer}.</>} />
          )}
          {drawResult === 'retry' && (
            <ActivityFeedback correct={false} message={<>Esa no es la sílaba. Nombra el dibujo otra vez.</>} />
          )}

          {!drawResult && (
            <Button icon={Check} size="large" fullWidth disabled={!drawSelected} onClick={checkDrawing}>
              Comprobar
            </Button>
          )}
          {drawResult === 'retry' && (
            <Button variant="retry" icon={RotateCcw} size="large" fullWidth onClick={resetDrawing}>
              Volver a intentar
            </Button>
          )}
          {drawResult === 'correct' && (
            <Button icon={ArrowRight} iconPosition="right" size="large" fullWidth onClick={nextDrawing}>
              {isLastDrawing ? 'Siguiente parte' : 'Siguiente dibujo'}
            </Button>
          )}
        </Card>
      )}

      {phase === 'unir' && (
        <Card className="selection-card">
          <div className="selection-instructions">
            <p className="text-instruction">
              Mira el dibujo y toca la palabra que lo representa.
            </p>
            <LessonAudioButton audio={asAudio(rWordMatchInstructionAudio)}>
              Escuchar instrucción
            </LessonAudioButton>
          </div>

          <BookLessonImage key={matchItem.image} featured src={matchItem.image} alt={matchItem.alt} />

          <div className="selection-options">
            {matchItem.options.map((word) => {
              const selected = matchSelected === word
              return (
                <button
                  className={['selection-button', selectionClass(selected, matchResult)].filter(Boolean).join(' ')}
                  type="button"
                  key={word}
                  aria-pressed={selected}
                  disabled={Boolean(matchResult)}
                  onClick={() => {
                    if (matchResult) return
                    setMatchSelected(word)
                  }}
                >
                  <span className="text-word">{word}</span>
                </button>
              )
            })}
          </div>

          {matchResult === 'correct' && (
            <ActivityFeedback correct message={<>¡Muy bien! El dibujo es {matchItem.answer}.</>} />
          )}
          {matchResult === 'retry' && (
            <ActivityFeedback correct={false} message={<>Esa palabra no corresponde al dibujo. Lee otra vez.</>} />
          )}

          {!matchResult && (
            <Button icon={Check} size="large" fullWidth disabled={!matchSelected} onClick={checkMatch}>
              Comprobar
            </Button>
          )}
          {matchResult === 'retry' && (
            <Button variant="retry" icon={RotateCcw} size="large" fullWidth onClick={resetMatch}>
              Volver a intentar
            </Button>
          )}
          {matchResult === 'correct' && !isLastMatch && (
            <Button icon={ArrowRight} iconPosition="right" size="large" fullWidth onClick={nextMatch}>
              Siguiente dibujo
            </Button>
          )}
          {matchResult === 'correct' && isLastMatch && (
            <Button to="/actividad/r-final" icon={ArrowRight} iconPosition="right" size="large" fullWidth>
              Ir a la actividad final
            </Button>
          )}
        </Card>
      )}
    </main>
  )
}

export default ActividadRCompletarPage
