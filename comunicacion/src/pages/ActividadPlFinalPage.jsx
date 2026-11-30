import ActivityFeedback from '../components/common/ActivityFeedback'
import { fillBlank } from '../lib/fillBlank'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Check, RotateCcw, Volume2 } from 'lucide-react'

import Button from '../components/common/Button'
import Card from '../components/common/Card'
import BackButton from '../components/navigation/BackButton'
import ProgressBar from '../components/progress/ProgressBar'
import StarsCounter from '../components/progress/StarsCounter'
import { getLessonThemeClass } from '../data/lessonColors'
import {
  plJoinInstructionAudio,
  plSentenceCompletion,
  plSentenceCompletionInstructionAudio,
  plSyllableJoin,
  plSyllableJoinOptions,
  plWordBank,
} from '../data/plData'
import { playAudio } from '../lib/audioPlayer'
import { registrarLeccionCompletada, registrarProgreso } from '../lib/progreso'
import '../styles/selection.css'
import '../styles/syllables.css'
import '../styles/completion.css'
import { RewardBurst } from '../components/space/Reward'

const PHASES = ['formar', 'oracion']

const totalExercises = plSyllableJoin.length + plSentenceCompletion.length

function ActividadPlFinalPage() {
  const [phaseIndex, setPhaseIndex] = useState(0)
  const phase = PHASES[phaseIndex]

  const [stars, setStars] = useState(0)
  const [finished, setFinished] = useState(false)

  const themeClass = getLessonThemeClass('pl')

  // Fase 1: formar palabras — "pla" + terminación del banco
  const [formedWordIds, setFormedWordIds] = useState([])
  const [selectedEnding, setSelectedEnding] = useState('')
  const [joinFeedback, setJoinFeedback] = useState('')

  const answerLock = useRef(false)
  const joinItem = plSyllableJoin.find((item) => item.answer === selectedEnding) ?? plSyllableJoin[0]
  const isLastJoin = formedWordIds.length === plSyllableJoin.length

  const pickEnding = (ending) => {
    if (joinFeedback || plSyllableJoin.some((item) => item.answer === ending && formedWordIds.includes(item.id))) return

    setJoinFeedback('')
    setSelectedEnding(ending)
  }

  const checkJoin = () => {
    if (!selectedEnding || joinFeedback || answerLock.current) return

    const formedItem = plSyllableJoin.find((item) => fillBlank(item.pattern, selectedEnding) === item.word)
    if (formedItem && formedWordIds.includes(formedItem.id)) return
    answerLock.current = true
    const isCorrect = Boolean(formedItem)

    if (isCorrect) {
      playAudio(formedItem.wordAudio)
      setFormedWordIds((current) => current.includes(formedItem.id) ? current : [...current, formedItem.id])
      setStars((current) => current + 1)
    }

    setJoinFeedback(isCorrect ? 'correct' : 'retry')

    registrarProgreso({
      actividad: 'pl-final',
      correcto: isCorrect,
      detalle: { leccionId: 'pl', fase: 'formar', ejercicioId: formedItem?.id ?? fillBlank(joinItem.pattern, selectedEnding) },
    })
  }

  const retryJoin = () => {
    answerLock.current = false
    setSelectedEnding('')
    setJoinFeedback('')
  }

  const nextJoinItem = () => {
    if (joinFeedback !== 'correct') return
    answerLock.current = false
    setSelectedEnding('')
    setJoinFeedback('')

    if (isLastJoin) {
      setPhaseIndex((current) => current + 1)
      return
    }
  }

  // Fase 2: completar la oración con una palabra del banco
  const [sentenceIndex, setSentenceIndex] = useState(0)
  const [selectedWord, setSelectedWord] = useState('')
  const [sentenceFeedback, setSentenceFeedback] = useState('')

  const sentenceItem = plSentenceCompletion[sentenceIndex]
  const isLastSentence = sentenceIndex === plSentenceCompletion.length - 1

  const pickWord = (word) => {
    if (sentenceFeedback) return

    playAudio(sentenceItem.audio)
    setSentenceFeedback('')
    setSelectedWord(word)
  }

  const checkSentence = () => {
    if (!selectedWord || sentenceFeedback || answerLock.current) return
    answerLock.current = true

    const isCorrect = selectedWord === sentenceItem.answer

    setSentenceFeedback(isCorrect ? 'correct' : 'retry')

    if (isCorrect) setStars((current) => current + 1)

    registrarProgreso({
      actividad: 'pl-final',
      correcto: isCorrect,
      detalle: { leccionId: 'pl', fase: 'oracion', ejercicioId: sentenceItem.id },
    })
  }

  const retrySentence = () => {
    answerLock.current = false
    setSelectedWord('')
    setSentenceFeedback('')
  }

  const nextSentence = () => {
    if (sentenceFeedback !== 'correct') return
    answerLock.current = false
    setSelectedWord('')
    setSentenceFeedback('')

    if (isLastSentence) {
      setFinished(true)
      return
    }

    setSentenceIndex((current) => current + 1)
  }

  useEffect(() => {
    if (finished) registrarLeccionCompletada('pl')
  }, [finished])

  if (finished) {
    return (
      <main className={`page ${themeClass}`}>
        <Card className="selection-card">
          <RewardBurst lessonId="pl" />

          <h1>¡Terminaste la lección de la combinación PL!</h1>

          <p className="text-instruction">
            Aprendiste el sonido /pl/, sus sílabas pla, ple, pli, plo, plu y
            palabras nuevas.
          </p>

          <StarsCounter
            current={stars}
            total={totalExercises}
            label="Estrellas"
          />

          <Button
            variant="audio"
            icon={Volume2}
            fullWidth
            onClick={() =>
              playAudio('/audio/lecciones/pl/felicitacion-final.mp3')
            }
          >
            Escuchar felicitación
          </Button>

          <Button
            to="/lecciones/unidad/2"
            icon={ArrowRight}
            iconPosition="right"
            size="large"
            fullWidth
          >
            Volver a las lecciones
          </Button>
        </Card>
      </main>
    )
  }

  return (
    <main className={`page ${themeClass}`} aria-labelledby="pl-final-title">
      <BackButton label="Volver a la lección" to="/lecciones/pl" />

      <header className="text-center">
        <span className="text-ui-label">Actividad final</span>

        <h1 id="pl-final-title">Practica todo lo aprendido</h1>
      </header>

      <ProgressBar
        value={phaseIndex + 1}
        max={PHASES.length}
        label={`Parte ${phaseIndex + 1} de ${PHASES.length}`}
      />

      <StarsCounter current={stars} total={totalExercises} label="Estrellas" />

      {phase === 'formar' && (
        <Card className="completion-card">
          <div className="selection-instructions">
            <p className="text-instruction">
              Forma las tres palabras con «pla» en el orden que quieras.
              Toca una terminación para completar cada palabra.
            </p>

            <Button
              variant="audio"
              icon={Volume2}
              onClick={() => playAudio(plJoinInstructionAudio)}
            >
              Escuchar instrucción
            </Button>
          </div>

          <p className="completion-word-pattern">{fillBlank(joinItem.pattern, selectedEnding)}</p>

          <div className="completion-bank">
            {plSyllableJoinOptions.map((ending) => {
              const used = plSyllableJoin.some((item) => item.answer === ending && formedWordIds.includes(item.id))
              return (
                <button
                  className={[
                    'completion-chip',
                    'text-syllable',
                    selectedEnding === ending ? 'completion-active' : '',
                    used
                      ? 'completion-correct'
                      : '',
                    joinFeedback === 'retry' && selectedEnding === ending
                      ? 'completion-incorrect'
                      : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  type="button"
                  key={ending}
                  aria-pressed={selectedEnding === ending}
                  aria-label={`${ending}${used ? ', palabra ya formada' : ''}`}
                  disabled={Boolean(joinFeedback) || used}
                  onClick={() => pickEnding(ending)}
                >
                  {ending}
                </button>
              )
            })}
          </div>

          {joinFeedback === 'correct' && (
            <ActivityFeedback correct message={<>
              ¡Muy bien! Formaste la palabra {joinItem.word}.
            </>} />
          )}

          {joinFeedback === 'retry' && (
            <ActivityFeedback correct={false} message={<>
              Esa terminación no forma una de las palabras. Inténtalo de nuevo.
            </>} />
          )}

          {!joinFeedback && (
            <Button
              icon={Check}
              size="large"
              fullWidth
              disabled={!selectedEnding}
              onClick={checkJoin}
            >
              Comprobar palabra
            </Button>
          )}

          {joinFeedback === 'retry' && (
            <Button
              variant="retry"
              icon={RotateCcw}
              size="large"
              fullWidth
              onClick={retryJoin}
            >
              Intentar nuevamente
            </Button>
          )}

          {joinFeedback === 'correct' && (
            <Button
              icon={ArrowRight}
              iconPosition="right"
              size="large"
              fullWidth
              onClick={nextJoinItem}
            >
              {isLastJoin ? 'Siguiente parte' : 'Formar otra palabra'}
            </Button>
          )}
        </Card>
      )}

      {phase === 'oracion' && (
        <Card className="selection-card">
          <div className="selection-instructions">
            <p className="text-instruction">
              Escucha la oración y toca la palabra del banco que la
              completa.
            </p>

            <Button
              variant="audio"
              icon={Volume2}
              onClick={() =>
                playAudio(plSentenceCompletionInstructionAudio)
              }
            >
              Escuchar instrucción
            </Button>
          </div>

          <p aria-live="polite" className="text-sentence completion-words-sentence">
            {fillBlank(sentenceItem.sentence, selectedWord)}
          </p>

          <Button
            variant="audio"
            icon={Volume2}
            onClick={() => playAudio(sentenceItem.audio)}
          >
            Escuchar oración
          </Button>

          <div className="selection-options">
            {plWordBank.map((word) => {
              const isSelected = selectedWord === word

              const stateClass =
                sentenceFeedback && isSelected
                  ? sentenceFeedback === 'correct'
                    ? 'selection-button--correct'
                    : 'selection-button--incorrect'
                  : isSelected
                    ? 'selection-button--selected'
                    : ''

              return (
                <button
                  className={['selection-button', stateClass]
                    .filter(Boolean)
                    .join(' ')}
                  type="button"
                  key={word}
                  disabled={Boolean(sentenceFeedback)}
                  aria-pressed={isSelected}
                  onClick={() => pickWord(word)}
                >
                  <span className="selection-word">{word}</span>
                </button>
              )
            })}
          </div>

          {sentenceFeedback === 'correct' && (
            <ActivityFeedback correct message={<>
              ¡Correcto! La palabra es {sentenceItem.answer}.
            </>} />
          )}

          {sentenceFeedback === 'retry' && (
            <ActivityFeedback correct={false} message={<>
              Esa palabra no completa la oración. Escucha otra vez.
            </>} />
          )}

          {!sentenceFeedback && (
            <Button
              icon={Check}
              size="large"
              fullWidth
              disabled={!selectedWord}
              onClick={checkSentence}
            >
              Comprobar
            </Button>
          )}

          {sentenceFeedback === 'retry' && (
            <Button
              variant="retry"
              icon={RotateCcw}
              size="large"
              fullWidth
              onClick={retrySentence}
            >
              Intentar nuevamente
            </Button>
          )}

          {sentenceFeedback === 'correct' && (
            <Button
              icon={ArrowRight}
              iconPosition="right"
              size="large"
              fullWidth
              onClick={nextSentence}
            >
              {isLastSentence ? 'Finalizar lección' : 'Siguiente oración'}
            </Button>
          )}
        </Card>
      )}
    </main>
  )
}

export default ActividadPlFinalPage
