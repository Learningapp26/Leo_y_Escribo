import LessonAudioButton from '../components/common/LessonAudioButton'
import ListeningWords from '../components/lessons/ListeningWords'
import LessonInstruction from '../components/lessons/LessonInstruction'
import { RewardBurst } from '../components/space/Reward'
import ActivityFeedback from '../components/common/ActivityFeedback'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Check, RotateCcw, Volume2 } from 'lucide-react'

import Button from '../components/common/Button'
import Card from '../components/common/Card'
import BackButton from '../components/navigation/BackButton'
import ProgressBar from '../components/progress/ProgressBar'
import StarsCounter from '../components/progress/StarsCounter'
import { getLessonThemeClass } from '../data/lessonColors'
import { asAudio, gFinalActivity, gFinalReviewInstructionAudio, gFinalReviewWords } from '../data/gData'
import { playAudio } from '../lib/audioPlayer'
import { registrarLeccionCompletada, registrarProgreso } from '../lib/progreso'
import '../styles/selection.css'
import '../styles/completion.css'

function ActividadGFinalPage() {
  const [phase, setPhase] = useState('palabras')
  const checked = useRef(false)
  const [sentenceIndex, setSentenceIndex] = useState(0)
  const [availableWords, setAvailableWords] = useState(gFinalActivity.wordBank)
  const [selectedWordIds, setSelectedWordIds] = useState([])
  const [sentenceResult, setSentenceResult] = useState('')
  const [stars, setStars] = useState(0)
  const [finished, setFinished] = useState(false)
  const themeClass = getLessonThemeClass('g')
  const sentenceItem = gFinalActivity.sentences[sentenceIndex]
  const isLastSentence = sentenceIndex === gFinalActivity.sentences.length - 1
  const isSentenceFull =
    selectedWordIds.length === sentenceItem.acceptedAnswers[0].length
  const selectedWords = selectedWordIds.map((id) =>
    availableWords.find((item) => item.id === id),
  )

  const toggleWord = (item) => {
    if (sentenceResult) return

    setSentenceResult('')
    setSelectedWordIds((current) => {
      if (current.includes(item.id)) {
        return current.filter((id) => id !== item.id)
      }

      if (current.length >= sentenceItem.acceptedAnswers[0].length) {
        return current
      }

      return [...current, item.id]
    })
  }

  const checkSentence = () => {
    if (!isSentenceFull || checked.current) return
    checked.current = true

    const selectedNames = selectedWords.map((item) => item.word)
    const isCorrect = sentenceItem.acceptedAnswers.some(
      (answer) =>
        answer.length === selectedNames.length &&
        answer.every((word, index) => word === selectedNames[index]),
    )

    setSentenceResult(isCorrect ? 'correct' : 'retry')
    registrarProgreso({
      actividad: 'g-final',
      correcto: isCorrect,
      detalle: {
        leccionId: 'g',
        fase: 'oraciones',
        ejercicioId: sentenceItem.id,
      },
    })

    if (isCorrect) setStars((current) => current + 1)
  }

  const retrySentence = () => {
    checked.current = false
    setSelectedWordIds([])
    setSentenceResult('')
  }

  const nextSentence = () => {
    if (sentenceResult !== 'correct') return
    checked.current = false
    setAvailableWords((current) =>
      current.filter((item) => !selectedWordIds.includes(item.id)),
    )
    setSelectedWordIds([])
    setSentenceResult('')

    if (isLastSentence) {
      setFinished(true)
      return
    }

    setSentenceIndex(sentenceIndex + 1)
  }

  useEffect(() => {
    if (finished) registrarLeccionCompletada('g')
  }, [finished])

  if (finished) {
    return (
      <main className={`page ${themeClass}`}>
        <Card className="completion-card">
          <RewardBurst lessonId="g" />

          <h1>¡Terminaste la lección de la letra G!</h1>

          <p className="text-instruction">
            Completaste todas las oraciones usando las palabras del banco.
          </p>

          <StarsCounter current={stars} total={gFinalActivity.sentences.length} label="Estrellas" />

          <Button variant="audio" icon={Volume2} onClick={() => playAudio(gFinalActivity.congratulationsAudio)}>
            Escuchar felicitación
          </Button>

          <Button
            to="/lecciones/unidad/5"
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
    <main
      className={`page completion-page ${themeClass}`}
      aria-labelledby="g-final-title"
    >
      <BackButton label="Volver a la lección" to="/lecciones/g" />

      <header className="text-center">
        <span className="text-ui-label">Actividad final</span>
        <h1 id="g-final-title">Palabras y oraciones con G</h1>
      </header>

      <ProgressBar
        value={phase === 'palabras' ? 1 : 2}
        max={2}
        label={`Parte ${phase === 'palabras' ? 1 : 2} de 2`}
      />

      <StarsCounter
        current={stars}
        total={gFinalActivity.sentences.length}
        label="Estrellas"
      />

      {phase === 'palabras' && <Card className="selection-card">
        <LessonInstruction audio={gFinalReviewInstructionAudio}>Escucha y lee estas palabras. Después las usarás para completar las oraciones.</LessonInstruction>
        <ListeningWords items={gFinalReviewWords} letter="G" showInstruction={false} />
        <Button icon={ArrowRight} iconPosition="right" size="large" fullWidth onClick={() => setPhase('oraciones')}>Continuar</Button>
      </Card>}

      {phase === 'oraciones' && (
      <Card className="completion-card">
        <div className="completion-instructions">
          <p className="text-instruction">
            Lee la oración y toca las palabras del banco en el orden correcto
            para completarla.
          </p>

          <Button
            variant="audio"
            icon={Volume2}
            onClick={() => playAudio(gFinalActivity.instructionAudio)}
          >
            Escuchar instrucción
          </Button>
        </div>

        <p aria-live="polite" className="sentence-order-result">
          {sentenceItem.sentence.split('___').map((part, index, parts) => (
            <span key={`${sentenceItem.id}-${index}`}>
              {part}
              {index < parts.length - 1
                ? selectedWords[index]?.word ?? '___'
                : ''}
            </span>
          ))}
        </p>

        <LessonAudioButton audio={asAudio(sentenceItem.audio)}>Escuchar oración</LessonAudioButton>

        <div className="completion-bank">
          {availableWords.map((item) => {
            const selected = selectedWordIds.includes(item.id)

            return (
              <button
                className={[
                  'completion-chip',
                  'text-syllable',
                  selected ? 'completion-active' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                type="button"
                key={item.id}
                aria-pressed={selected}
                disabled={
                  Boolean(sentenceResult) ||
                  (!selected && isSentenceFull)
                }
                onClick={() => toggleWord(item)}
              >
                {item.word}
              </button>
            )
          })}
        </div>

        {sentenceResult === 'correct' && (
          <ActivityFeedback correct message={<>
            ¡Muy bien! Completaste correctamente la oración.
          </>} />
        )}

        {sentenceResult === 'retry' && (
          <ActivityFeedback correct={false} message={<>
            Esas palabras no completan la oración. Inténtalo otra vez.
          </>} />
        )}

        {!sentenceResult && (
          <Button
            icon={Check}
            size="large"
            fullWidth
            disabled={!isSentenceFull}
            onClick={checkSentence}
          >
            Comprobar oración
          </Button>
        )}

        {sentenceResult === 'retry' && (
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

        {sentenceResult === 'correct' && (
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

export default ActividadGFinalPage
