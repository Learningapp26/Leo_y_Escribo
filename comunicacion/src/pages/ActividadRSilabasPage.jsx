import SyllableCards from '../components/lessons/SyllableCards'
import BookLessonImage from '../components/lessons/BookLessonImage'
import useSyllablePractice from '../hooks/useSyllablePractice'
import ActivityFeedback from '../components/common/ActivityFeedback'
import { LetterSound } from '../components/lessons/SoundIntroduction'
import { formatLetterGroup } from '../data/lessonLabels'
import { useState } from 'react'
import { ArrowLeft, ArrowRight, Check, RotateCcw } from 'lucide-react'

import Button from '../components/common/Button'
import Card from '../components/common/Card'
import LessonAudioButton from '../components/common/LessonAudioButton'
import BackButton from '../components/navigation/BackButton'
import ProgressBar from '../components/progress/ProgressBar'
import { getLessonThemeClass } from '../data/lessonColors'
import {
  asAudio,
  rLetterPresentation,
  rReadWords,
  rReadWordsInstructionAudio,
  rStartSyllable,
  rStartSyllableInstructionAudio,
  rSyllables,
} from '../data/rLessonData'
import { playAudio } from '../lib/audioPlayer'
import { registrarProgreso } from '../lib/progreso'
import '../styles/selection.css'
import '../styles/syllables.css'
import '../styles/completion.css'

// Página 31 del libro: la letra y sus sílabas, leer palabras
// y elegir con cuál empieza cada dibujo.
const PHASES = ['letra', 'leer', 'inicio']

function playIfAvailable(audio) {
  if (audio) playAudio(audio)
}

function syllableClass(selected, result) {
  if (!selected) return ''
  if (result === 'correct') return 'syllable-button--correct'
  if (result === 'retry') return 'syllable-button--incorrect'
  return 'syllable-button--selected'
}

function ActividadRSilabasPage() {
  const syllablePractice = useSyllablePractice(rLetterPresentation.combinations)
  const [phaseIndex, setPhaseIndex] = useState(0)
  const phase = PHASES[phaseIndex]
  const themeClass = getLessonThemeClass('r')

  const goToNextPhase = () => setPhaseIndex((current) => current + 1)

  // Fase 2: leer palabras con la sílaba resaltada
  const [wordIndex, setWordIndex] = useState(0)
  const wordItem = rReadWords[wordIndex]
  const isFirstWord = wordIndex === 0
  const isLastWord = wordIndex === rReadWords.length - 1

  // Fase 3: sílaba con la que empieza el dibujo
  const [startIndex, setStartIndex] = useState(0)
  const [startSelected, setStartSelected] = useState('')
  const [startResult, setStartResult] = useState('')
  const startItem = rStartSyllable[startIndex]
  const isLastStart = startIndex === rStartSyllable.length - 1

  const checkStart = () => {
    if (!startSelected) return
    const isCorrect = startSelected === startItem.answer
    setStartResult(isCorrect ? 'correct' : 'retry')

    registrarProgreso({
      actividad: 'r-silabas',
      correcto: isCorrect,
      detalle: { leccionId: 'r', fase: 'inicio', ejercicioId: startItem.id },
    })
  }

  const resetStart = () => {
    setStartSelected('')
    setStartResult('')
  }

  const nextStart = () => {
    resetStart()
    setStartIndex((current) => current + 1)
  }

  return (
    <main className={`page selection-page ${themeClass}`} aria-labelledby="r-silabas-title">
      <BackButton label="Volver a la lección" to="/lecciones/r" />

      <header className="text-center">
        <span className="text-ui-label">Actividad 2</span>
        <h1 id="r-silabas-title">Sílabas con la letra R</h1>
      </header>

      <ProgressBar value={phaseIndex + 1} max={PHASES.length} label={`Parte ${phaseIndex + 1} de ${PHASES.length}`} />

      {phase === 'letra' && (
        <Card className="syllables-card">
          <div className="syllables-instructions">
            <p className="text-instruction">
              Fíjate en la R mayúscula y la r minúscula. Toca cada combinación
              para escucharla: ra, re, ri, ro y ru.
            </p>
            <LessonAudioButton audio={asAudio(rLetterPresentation.instructionAudio)}>
              Escuchar instrucción
            </LessonAudioButton>
          </div>

          <LetterSound letter="r" audioSrc={rLetterPresentation.soundAudio}>
            {formatLetterGroup('r')}
          </LetterSound>

          <SyllableCards items={rLetterPresentation.combinations} {...syllablePractice} />

          <Button
            icon={ArrowRight}
            iconPosition="right"
            size="large"
            fullWidth
            disabled={!syllablePractice.allTouched}
            onClick={goToNextPhase}
          >
            Continuar
          </Button>
        </Card>
      )}

      {phase === 'leer' && (
        <Card className="selection-card">
          <div className="selection-instructions">
            <p className="text-instruction">
              Mira el dibujo y lee la palabra. Fíjate en la sílaba resaltada.
            </p>
            <LessonAudioButton audio={asAudio(rReadWordsInstructionAudio)}>
              Escuchar instrucción
            </LessonAudioButton>
          </div>

          <BookLessonImage key={wordItem.image} featured src={wordItem.image} alt={wordItem.word} />

          <p className="text-word" aria-label={wordItem.word}>
            <span className="text-syllable">{wordItem.highlighted}</span>
            {wordItem.rest}
          </p>

          <div className="selection-options">
            <LessonAudioButton audio={asAudio(wordItem.syllableAudio)}>Escuchar sílaba</LessonAudioButton>
            <LessonAudioButton audio={asAudio(wordItem.wordAudio)}>Escuchar palabra completa</LessonAudioButton>
          </div>

          <div className="activity-navigation">
            <Button
              variant="secondary"
              icon={ArrowLeft}
              fullWidth
              disabled={isFirstWord}
              onClick={() => setWordIndex((current) => current - 1)}
            >
              Anterior
            </Button>
            {isLastWord ? (
              <Button icon={ArrowRight} iconPosition="right" fullWidth onClick={goToNextPhase}>
                Siguiente parte
              </Button>
            ) : (
              <Button icon={ArrowRight} iconPosition="right" fullWidth onClick={() => setWordIndex((current) => current + 1)}>
                Siguiente
              </Button>
            )}
          </div>
        </Card>
      )}

      {phase === 'inicio' && (
        <Card className="selection-card">
          <div className="selection-instructions">
            <p className="text-instruction">
              Escucha la palabra y toca la sílaba con la que comienza.
            </p>
            <LessonAudioButton audio={asAudio(rStartSyllableInstructionAudio)}>
              Escuchar instrucción
            </LessonAudioButton>
          </div>

          <BookLessonImage key={startItem.image} featured src={startItem.image} alt={startItem.word} />

          <h2 className="selection-word">{startItem.word}</h2>

          <LessonAudioButton audio={asAudio(startItem.wordAudio)}>Escuchar palabra</LessonAudioButton>

          <div className="syllables-options">
            {rSyllables.map((item) => {
              const selected = startSelected === item.syllable
              return (
                <button
                  className={['syllable-button', syllableClass(selected, startResult)].filter(Boolean).join(' ')}
                  type="button"
                  key={item.syllable}
                  aria-pressed={selected}
                  onClick={() => {
                    if (startResult) return
                    playIfAvailable(item.audio)
                    setStartSelected(item.syllable)
                  }}
                >
                  {item.syllable}
                </button>
              )
            })}
          </div>

          {startResult === 'correct' && (
            <ActivityFeedback correct message={<>¡Muy bien! {startItem.word} comienza con {startItem.answer}.</>} />
          )}
          {startResult === 'retry' && (
            <ActivityFeedback correct={false} message={<>Escucha la palabra de nuevo y elige otra sílaba.</>} />
          )}

          {!startResult && (
            <Button icon={Check} size="large" fullWidth disabled={!startSelected} onClick={checkStart}>
              Comprobar respuesta
            </Button>
          )}
          {startResult === 'retry' && (
            <Button variant="retry" icon={RotateCcw} size="large" fullWidth onClick={resetStart}>
              Volver a intentar
            </Button>
          )}
          {startResult === 'correct' && !isLastStart && (
            <Button icon={ArrowRight} iconPosition="right" size="large" fullWidth onClick={nextStart}>
              Siguiente palabra
            </Button>
          )}
          {startResult === 'correct' && isLastStart && (
            <Button to="/actividad/r-completar" icon={ArrowRight} iconPosition="right" size="large" fullWidth>
              Ir a la siguiente actividad
            </Button>
          )}
        </Card>
      )}
    </main>
  )
}

export default ActividadRSilabasPage
