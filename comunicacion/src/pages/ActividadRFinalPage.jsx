import ActivityFeedback from '../components/common/ActivityFeedback'
import { formatLetterGroup } from '../data/lessonLabels'
import { useEffect, useState } from 'react'
import {
  ArrowRight,
  Check,
  RotateCcw,
  Volume2,
} from 'lucide-react'

import Button from '../components/common/Button'
import Card from '../components/common/Card'
import LessonAudioButton from '../components/common/LessonAudioButton'
import BookLessonImage from '../components/lessons/BookLessonImage'
import BackButton from '../components/navigation/BackButton'
import ProgressBar from '../components/progress/ProgressBar'
import StarsCounter from '../components/progress/StarsCounter'
import { getLessonThemeClass } from '../data/lessonColors'
import {
  asAudio,
  rCompletionInstructionAudio,
  rCompletionExercises,
  rFinalCongratulationsAudio,
  rSentenceExercises,
  rSyllableOptions,
} from '../data/rLessonData'
import { playAudio } from '../lib/audioPlayer'
import { registrarLeccionCompletada, registrarProgreso } from '../lib/progreso'
import { RewardBurst } from '../components/space/Reward'

const exercises = [
  ...rCompletionExercises.map((exercise) => ({
    ...exercise,
    type: 'word',
    options: rSyllableOptions,
  })),
  ...rSentenceExercises.map((exercise) => ({
    ...exercise,
    type: 'sentence',
  })),
]

function ActividadRFinalPage() {
  const [exerciseIndex, setExerciseIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState('')
  const [feedback, setFeedback] = useState('')
  const [stars, setStars] = useState(0)
  const [finished, setFinished] = useState(false)

  const themeClass = getLessonThemeClass('r')
  const exercise = exercises[exerciseIndex]
  const [beforeSlot, afterSlot] = (exercise.type === 'word' ? exercise.pattern : exercise.sentence).split(/_{2,}/)
  const exerciseAudio = exercise.type === 'word' ? exercise.audio : exercise.sentenceAudio
  const isWord = exercise.type === 'word'
  const partIndex = isWord ? 1 : 2
  const isLastWord = isWord && exerciseIndex === rCompletionExercises.length - 1

  const isLast = exerciseIndex === exercises.length - 1

  const selectAnswer = (answer) => {
    if (feedback) return

    setSelectedAnswer(answer)
    setFeedback('')
  }

  const checkAnswer = () => {
    if (!selectedAnswer || feedback) return

    const correct =
      selectedAnswer === exercise.answer

    setFeedback(correct ? 'correct' : 'retry')

    if (correct) {
      setStars((current) => current + 1)

      const answerAudio = exercise.completedAudio ?? exercise.audio
      if (answerAudio) playAudio(answerAudio)
    }

    registrarProgreso({
      actividad: 'r-final',
      correcto: correct,
      detalle: { leccionId: 'r', fase: exercise.type, ejercicioId: exercise.id },
    })
  }

  const resetAnswer = () => {
    setSelectedAnswer('')
    setFeedback('')
  }

  const nextExercise = () => {
    if (feedback !== 'correct') return
    if (isLast) {
      setFinished(true)
      return
    }

    setExerciseIndex((current) => current + 1)
    resetAnswer()
  }

  useEffect(() => {
    if (finished) registrarLeccionCompletada('r')
  }, [finished])

  if (finished) {
    return (
      <main
        className={`page completion-page ${themeClass}`}
        aria-labelledby="r-finished-title"
      >
        <Card className="completion-card">
          <RewardBurst lessonId="r" />
          <span
            className="text-letter"
            aria-hidden="true"
          >{formatLetterGroup('r')}</span>

          <h1 id="r-finished-title">
            ¡Terminaste la lección de la R!
          </h1>

          <p className="text-instruction">
            Reconociste las sílabas con R, diferenciaste el
            sonido fuerte y suave y completaste palabras.
          </p>

          <StarsCounter
            current={stars}
            total={exercises.length}
            label="Estrellas"
          />

          <LessonAudioButton
            audio={asAudio(rFinalCongratulationsAudio)}
            fullWidth
          >
            Escuchar felicitación
          </LessonAudioButton>

          <Button
            to="/lecciones/unidad/1"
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
      aria-labelledby="r-final-title"
    >
      <BackButton
        label="Volver a la lección"
        to="/lecciones/r"
      />

      <header className="text-center">
        <span className="text-ui-label">
          Actividad final
        </span>

        <h1 id="r-final-title">
          Completa con la letra R
        </h1>
      </header>

      <ProgressBar
        value={partIndex}
        max={2}
        label={`Parte ${partIndex} de 2`}
      />

      <StarsCounter
        current={stars}
        total={exercises.length}
        label="Estrellas"
      />

      <Card className="completion-card">
        <div className="completion-instructions">
          <p className="text-instruction">
            {exercise.type === 'word'
              ? 'Selecciona la sílaba que completa la palabra.'
              : 'Selecciona la palabra que completa la oración.'}
          </p>

          {exercise.type === 'word' && (
            <Button
              variant="audio"
              icon={Volume2}
              size="large"
              onClick={() =>
                playAudio(rCompletionInstructionAudio)
              }
            >
              Escuchar instrucción
            </Button>
          )}

        </div>

        <div className="completion-content">
          <LessonAudioButton audio={asAudio(exerciseAudio)} size="large">
            {isWord ? 'Escuchar palabra' : 'Escuchar oración'}
          </LessonAudioButton>
          {exercise.type === 'word' && (
            <>
              <div className="completion-word">
                <BookLessonImage
                  key={exercise.image}
                  featured
                  className="completion-word-image"
                  src={exercise.image}
                  alt={exercise.word}
                />

                <div className="completion-word-content">
                  <p className="completion-words-sentence">
                    {beforeSlot}

                    <span
                      className={[
                        'completion-word-slot',
                        selectedAnswer ? 'filled' : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                    >
                      {selectedAnswer || '__'}
                    </span>

                    {afterSlot}
                  </p>
                </div>
              </div>
            </>
          )}

          {exercise.type === 'sentence' && (
            <p className="completion-words-sentence">
              {beforeSlot}

              <span
                className={[
                  'completion-word-slot',
                  selectedAnswer ? 'filled' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                {selectedAnswer || '________'}
              </span>

              {afterSlot}
            </p>
          )}

          <div
            className="selection-options"
            aria-label="Opciones de respuesta"
          >
            {exercise.options.map((option) => {
              const selected =
                selectedAnswer === option

              const stateClass = !selected ? ''
                : feedback === 'correct' ? 'selection-button--correct'
                  : feedback === 'retry' ? 'selection-button--incorrect'
                    : 'selection-button--selected'

              return (
                <Button
                  key={option}
                  variant="secondary"
                  className={['selection-button', stateClass].filter(Boolean).join(' ')}
                  aria-pressed={selected}
                  disabled={Boolean(feedback)}
                  onClick={() => selectAnswer(option)}
                >
                  <span className="selection-word">
                    {option}
                  </span>
                </Button>
              )
            })}
          </div>

          {feedback === 'correct' && (
            <ActivityFeedback correct message={<>
              ¡Muy bien! Completaste correctamente el
              ejercicio.
            </>} />
          )}

          {feedback === 'retry' && (
            <ActivityFeedback correct={false} message={<>
              Esa opción no completa correctamente el
              ejercicio. Escucha de nuevo.
            </>} />
          )}

          {!feedback && (
            <Button
              icon={Check}
              size="large"
              fullWidth
              disabled={!selectedAnswer}
              onClick={checkAnswer}
            >
              Comprobar respuesta
            </Button>
          )}

          {feedback === 'retry' && (
            <Button
              variant="retry"
              icon={RotateCcw}
              size="large"
              fullWidth
              onClick={resetAnswer}
            >
              Intentar nuevamente
            </Button>
          )}

          {feedback === 'correct' && (
            <Button
              icon={ArrowRight}
              iconPosition="right"
              size="large"
              fullWidth
              onClick={nextExercise}
            >
              {isLast
                ? 'Finalizar lección'
                : isLastWord ? 'Continuar con las oraciones' : 'Siguiente ejercicio'}
            </Button>
          )}
        </div>
      </Card>
    </main>
  )
}

export default ActividadRFinalPage
