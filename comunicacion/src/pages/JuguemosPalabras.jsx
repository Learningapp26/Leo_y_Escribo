import { useEffect, useRef, useState } from 'react'
import { ArrowRight, BookOpen, Images, RotateCcw, Volume2 } from 'lucide-react'

import ActivityFeedback from '../components/common/ActivityFeedback'
import Button from '../components/common/Button'
import Card from '../components/common/Card'
import BookLessonImage from '../components/lessons/BookLessonImage'
import BackButton from '../components/navigation/BackButton'
import ProgressBar from '../components/progress/ProgressBar'
import { RewardBurst } from '../components/space/Reward'
import { getLessonThemeClass } from '../data/lessonColors'
import {
  createJuguemosRounds,
  JUGUEMOS_INSTRUCTION,
  JUGUEMOS_PALABRAS_ID,
  JUGUEMOS_PICTURE_WORDS,
  JUGUEMOS_READING_WORDS,
} from '../data/juguemosPalabrasData'
import { registrarLeccionCompletada, registrarProgreso } from '../lib/progreso'
import '../styles/selection.css'
import '../styles/word-game.css'

const ROUNDS_PER_STAGE = 5
const TOTAL_ROUNDS = ROUNDS_PER_STAGE * 2

function createGame() {
  return {
    pictures: createJuguemosRounds(JUGUEMOS_PICTURE_WORDS, ROUNDS_PER_STAGE),
    words: createJuguemosRounds(JUGUEMOS_READING_WORDS, ROUNDS_PER_STAGE),
  }
}

function cancelSpeech() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel()
}

function JuguemosPalabras() {
  const [game, setGame] = useState(createGame)
  const [stage, setStage] = useState('pictures')
  const [roundIndex, setRoundIndex] = useState(0)
  const [selectedId, setSelectedId] = useState(null)
  const [feedback, setFeedback] = useState('')
  const [finished, setFinished] = useState(false)
  const [saveState, setSaveState] = useState('idle')
  const [saveError, setSaveError] = useState('')
  const [audioError, setAudioError] = useState('')
  const answerLock = useRef(false)
  const advanceLock = useRef(false)
  const completedRef = useRef(false)

  const themeClass = getLessonThemeClass(JUGUEMOS_PALABRAS_ID)
  const currentRound = game[stage][roundIndex]
  const isPictureStage = stage === 'pictures'
  const targetId = isPictureStage ? currentRound.target.id : currentRound.target
  const targetWord = isPictureStage ? currentRound.target.word : currentRound.target
  const answeredCorrectly = feedback === 'correct'
  const completedRounds = (isPictureStage ? 0 : ROUNDS_PER_STAGE) + roundIndex + (answeredCorrectly ? 1 : 0)
  const StageIcon = isPictureStage ? Images : BookOpen

  useEffect(() => () => cancelSpeech(), [])
  useEffect(() => {
    advanceLock.current = false
  }, [stage, roundIndex])

  function speak(text) {
    setAudioError('')
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
      setAudioError('El audio no está disponible en este navegador. Prueba con otro navegador.')
      return
    }
    cancelSpeech()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'es-GT'
    utterance.rate = 0.78
    utterance.onerror = (event) => {
      if (event.error !== 'interrupted' && event.error !== 'canceled') {
        setAudioError('No se pudo reproducir el audio. Toca el botón para intentarlo otra vez.')
      }
    }
    window.speechSynthesis.speak(utterance)
  }

  function selectOption(option) {
    if (answerLock.current) return
    answerLock.current = true
    const optionId = isPictureStage ? option.id : option
    const optionWord = isPictureStage ? option.word : option
    const correct = optionId === targetId
    setSelectedId(optionId)
    setFeedback(correct ? 'correct' : 'retry')
    registrarProgreso({
      actividad: JUGUEMOS_PALABRAS_ID,
      correcto: correct,
      detalle: {
        leccionId: JUGUEMOS_PALABRAS_ID,
        fase: isPictureStage ? 'imagenes' : 'palabras',
        ejercicioId: `${stage}-${roundIndex + 1}`,
        palabraEsperada: targetWord,
        respuesta: optionWord,
      },
    })
  }

  function resetAnswer() {
    answerLock.current = false
    setSelectedId(null)
    setFeedback('')
    setAudioError('')
  }

  async function nextRound() {
    if (!answeredCorrectly || advanceLock.current) return
    advanceLock.current = true
    cancelSpeech()
    if (roundIndex < ROUNDS_PER_STAGE - 1) {
      setRoundIndex((current) => current + 1)
      resetAnswer()
      return
    }
    if (isPictureStage) {
      setStage('words')
      setRoundIndex(0)
      resetAnswer()
      return
    }
    if (completedRef.current) return
    completedRef.current = true
    setSaveState('saving')
    setSaveError('')
    try {
      const result = await registrarLeccionCompletada(JUGUEMOS_PALABRAS_ID)
      if (result.error || result.skipped) {
        setSaveState('error')
        setSaveError(result.skipped
          ? 'Inicia sesión para guardar el juego.'
          : 'No pudimos guardar el juego. Inténtalo nuevamente.')
        completedRef.current = false
        advanceLock.current = false
        return
      }
      setSaveState('saved')
      setFinished(true)
    } catch {
      setSaveState('error')
      setSaveError('No pudimos guardar el juego. Inténtalo nuevamente.')
      completedRef.current = false
      advanceLock.current = false
    }
  }

  function restartGame() {
    cancelSpeech()
    completedRef.current = false
    advanceLock.current = false
    setGame(createGame())
    setStage('pictures')
    setRoundIndex(0)
    resetAnswer()
    setFinished(false)
    setSaveState('idle')
    setSaveError('')
  }

  if (finished) {
    return (
      <main className={`page selection-page word-game-page ${themeClass}`} aria-labelledby="word-game-finished-title">
        <Card className="selection-card">
          <RewardBurst lessonId={JUGUEMOS_PALABRAS_ID} />
          <h1 id="word-game-finished-title">¡Completaste el juego!</h1>
          <p className="text-instruction">Reconociste imágenes y palabras de la Unidad 1. ¡Excelente trabajo!</p>
          <Button icon={RotateCcw} size="large" fullWidth onClick={restartGame}>Jugar de nuevo</Button>
          <Button to="/lecciones/unidad/1" variant="secondary" icon={ArrowRight} iconPosition="right" size="large" fullWidth>
            Volver a la Unidad 1
          </Button>
        </Card>
      </main>
    )
  }

  return (
    <main className={`page selection-page word-game-page ${themeClass}`} aria-labelledby="word-game-title">
      <BackButton label="Volver a la Unidad 1" to="/lecciones/unidad/1" />
      <header className="text-center">
        <span className="text-ui-label">Unidad 1 · Juego de palabras</span>
        <h1 id="word-game-title">¡Juguemos con las palabras!</h1>
        <div className="selection-instructions">
          <p className="text-instruction">{JUGUEMOS_INSTRUCTION}</p>
          <Button variant="audio" icon={Volume2} onClick={() => speak(JUGUEMOS_INSTRUCTION)}>Escuchar instrucción</Button>
        </div>
      </header>

      <ProgressBar value={completedRounds} max={TOTAL_ROUNDS} label={`${completedRounds} de ${TOTAL_ROUNDS} retos`} />

      <Card className={`selection-card word-game-card word-game-card--${stage}`} aria-labelledby="word-game-round-title">
        <div className="word-game-stage">
          <StageIcon aria-hidden="true" />
          <h2 id="word-game-round-title">{isPictureStage ? 'Parte 1 · Imágenes' : 'Parte 2 · Palabras'}</h2>
        </div>
        <p className="word-game-round" aria-live="polite">
          {isPictureStage ? 'Imagen' : 'Palabra'} {roundIndex + 1} de {ROUNDS_PER_STAGE}
        </p>
        <Button variant="audio" size="large" icon={Volume2} onClick={() => speak(targetWord)}>
          Escuchar palabra
        </Button>
        {audioError && <p className="word-game-error" role="alert">{audioError}</p>}

        <div className="selection-options word-game-options" role="group" aria-label="Opciones de respuesta">
          {currentRound.options.map((option) => {
            const optionId = isPictureStage ? option.id : option
            const optionWord = isPictureStage ? option.word : option
            const selected = selectedId === optionId
            const stateClass = !selected ? ''
              : answeredCorrectly ? 'selection-button--correct' : 'selection-button--incorrect'
            return (
              <button key={optionId} type="button" className={['selection-button', stateClass].filter(Boolean).join(' ')}
                aria-pressed={selected} disabled={Boolean(feedback)} onClick={() => selectOption(option)}>
                {isPictureStage && <BookLessonImage key={option.image} className="selection-image" src={option.image} alt={option.imageAlt} hideLabel />}
                <span className="selection-word">{optionWord}</span>
              </button>
            )
          })}
        </div>

        {feedback && <ActivityFeedback correct={answeredCorrectly}>
          {answeredCorrectly ? <Button icon={ArrowRight} iconPosition="right" size="large" fullWidth
            disabled={saveState === 'saving'} onClick={nextRound}>
            {saveState === 'saving' ? 'Guardando juego…' : saveState === 'error' ? 'Guardar y terminar'
              : roundIndex === ROUNDS_PER_STAGE - 1
                ? isPictureStage ? 'Continuar con palabras' : 'Terminar juego'
                : isPictureStage ? 'Siguiente imagen' : 'Siguiente palabra'}
          </Button> : <Button variant="retry" icon={RotateCcw} size="large" fullWidth onClick={resetAnswer}>
            Intentar nuevamente
          </Button>}
        </ActivityFeedback>}
        {saveError && <p className="word-game-error" role="alert">{saveError}</p>}
      </Card>
    </main>
  )
}

export default JuguemosPalabras
