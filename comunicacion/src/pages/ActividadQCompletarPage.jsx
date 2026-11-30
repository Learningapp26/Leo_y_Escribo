import '../styles/syllable-reading.css'
import ActivityFeedback from '../components/common/ActivityFeedback'
import { useState } from 'react'
import { ArrowRight, Check, RotateCcw } from 'lucide-react'

import Button from '../components/common/Button'
import LessonAudioButton from '../components/common/LessonAudioButton'
import Card from '../components/common/Card'
import BackButton from '../components/navigation/BackButton'
import ProgressBar from '../components/progress/ProgressBar'
import { getLessonThemeClass } from '../data/lessonColors'
import {
  asQAudio,
  qCompletionExercises,
  qCompletionInstructionAudio,
  qJoinExercises,
  qJoinInstructionAudio,
} from '../data/qData'
import { playAudio } from '../lib/audioPlayer'
import { registrarProgreso } from '../lib/progreso'
import '../styles/completion.css'
import '../styles/selection.css'
import '../styles/q-activities.css'

const PHASES = ['completar', 'unir']

function ActividadQCompletarPage() {
  const [phaseIndex, setPhaseIndex] = useState(0)
  const phase = PHASES[phaseIndex]

  const themeClass = getLessonThemeClass('q')

  const [completionIndex, setCompletionIndex] = useState(0)
  const [selectedCompletion, setSelectedCompletion] = useState('')
  const [completionFeedback, setCompletionFeedback] = useState('')

  const [joinIndex, setJoinIndex] = useState(0)
  const [selectedJoin, setSelectedJoin] = useState('')
  const [joinFeedback, setJoinFeedback] = useState('')

  const completionExercise = qCompletionExercises[completionIndex]
  const joinExercise = qJoinExercises[joinIndex]

  const isLastCompletion =
    completionIndex === qCompletionExercises.length - 1
  const isLastJoin = joinIndex === qJoinExercises.length - 1

  const checkCompletion = () => {
    if (!selectedCompletion || completionFeedback) return

    const isCorrect = selectedCompletion === completionExercise.answer

    setCompletionFeedback(isCorrect ? 'correct' : 'retry')

    registrarProgreso({
      actividad: 'q-completar',
      correcto: isCorrect,
      detalle: {
        leccionId: 'q',
        fase: 'completar',
        ejercicioId: completionExercise.id,
      },
    })

    if (isCorrect && completionExercise.audio) playAudio(completionExercise.audio)
  }

  const nextCompletion = () => {
    if (completionFeedback !== 'correct') return
    setSelectedCompletion('')
    setCompletionFeedback('')

    if (isLastCompletion) {
      setPhaseIndex(1)
      return
    }

    setCompletionIndex((current) => current + 1)
  }

  const checkJoin = () => {
    if (!selectedJoin || joinFeedback) return

    const isCorrect = selectedJoin === joinExercise.answer

    setJoinFeedback(isCorrect ? 'correct' : 'retry')

    registrarProgreso({
      actividad: 'q-completar',
      correcto: isCorrect,
      detalle: { leccionId: 'q', fase: 'unir', ejercicioId: joinExercise.id },
    })

    if (isCorrect && joinExercise.audio) playAudio(joinExercise.audio)
  }

  const nextJoin = () => {
    setSelectedJoin('')
    setJoinFeedback('')
    setJoinIndex((current) => current + 1)
  }

  return (
    <main
      className={`page completion-page q-activity-page ${themeClass}`}
      aria-labelledby="q-completar-title"
    >
      <BackButton label="Volver a la lección" to="/lecciones/q" />

      <header className="text-center">
        <span className="text-ui-label">Actividad 3</span>

        <h1 id="q-completar-title">Completemos palabras con Q</h1>
      </header>

      <ProgressBar
        value={phaseIndex + 1}
        max={PHASES.length}
        label={`Parte ${phaseIndex + 1} de ${PHASES.length}`}
      />

      {phase === 'completar' && (
        <Card className="completion-card">
          <div className="completion-instructions">
            <p className="text-instruction">
              Nombra cada dibujo lentamente. Identifica el sonido de las
              sílabas co, ca, cu, que o qui y elige la que corresponde.
            </p>

            <LessonAudioButton audio={asQAudio(qCompletionInstructionAudio)}>
              Escuchar instrucción
            </LessonAudioButton>
          </div>

          <div className="completion-content">
            <img
              className="completion-word-image"
              src={completionExercise.image}
              alt={completionExercise.imageAlt}
            />

            <div className="completion-bank">
              {completionExercise.options.map((syllable) => {
                const selected = selectedCompletion === syllable

                const stateClass =
                  selected && completionFeedback === 'correct'
                    ? 'completion-correct'
                    : selected && completionFeedback === 'retry'
                      ? 'completion-incorrect'
                      : selected
                        ? 'completion-active'
                        : ''

                return (
                  <Button
                    key={syllable}
                    variant="secondary"
                    className={[
                      'completion-chip',
                      'text-syllable',
                      stateClass,
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    aria-pressed={selected}
                    disabled={Boolean(completionFeedback)}
                    onClick={() => {
                      if (completionFeedback) return
                      setSelectedCompletion(syllable)
                      setCompletionFeedback('')
                    }}
                  >
                    {syllable}
                  </Button>
                )
              })}
            </div>
          </div>

          {completionFeedback === 'correct' && (
            <ActivityFeedback correct message={<>
              ¡Correcto! {completionExercise.word} se escribe con{' '}
              {completionExercise.answer}.
            </>} />
          )}

          {completionFeedback === 'retry' && (
            <ActivityFeedback correct={false} message={<>
              Esa sílaba no corresponde al dibujo. Escucha de nuevo e
              inténtalo otra vez.
            </>} />
          )}

          {!completionFeedback && (
            <Button
              icon={Check}
              size="large"
              fullWidth
              disabled={!selectedCompletion}
              onClick={checkCompletion}
            >
              Comprobar palabra
            </Button>
          )}

          {completionFeedback === 'retry' && (
            <Button
              variant="retry"
              icon={RotateCcw}
              size="large"
              fullWidth
              onClick={() => {
                setSelectedCompletion('')
                setCompletionFeedback('')
              }}
            >
              Intentar nuevamente
            </Button>
          )}

          {completionFeedback === 'correct' && (
            <Button
              icon={ArrowRight}
              iconPosition="right"
              size="large"
              fullWidth
              onClick={nextCompletion}
            >
              {isLastCompletion ? 'Continuar' : 'Siguiente palabra'}
            </Button>
          )}
        </Card>
      )}

      {phase === 'unir' && (
        <Card className="completion-card">
          <div className="completion-instructions">
            <p className="text-instruction">
              Observa el dibujo y la primera sílaba. Elige la sílaba que
              falta para formar la palabra.
            </p>

            <LessonAudioButton audio={asQAudio(qJoinInstructionAudio)}>
              Escuchar instrucción
            </LessonAudioButton>
          </div>

          <div className="completion-content">
            <img
              className="completion-word-image"
              src={joinExercise.image}
              alt={joinExercise.imageAlt}
            />

            <p className="completion-words-sentence q-word-builder" aria-live="polite">
              <span className="syllable-reading__part">
                {joinExercise.firstSyllable}
              </span>

              <span
                className={[
                  'completion-word-slot',
                  selectedJoin ? 'filled' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                {selectedJoin || '__'}
              </span>
            </p>

            <div className="completion-bank">
              {joinExercise.options.map((syllable) => {
                const selected = selectedJoin === syllable

                const stateClass =
                  selected && joinFeedback === 'correct'
                    ? 'completion-correct'
                    : selected && joinFeedback === 'retry'
                      ? 'completion-incorrect'
                      : selected
                        ? 'completion-active'
                        : ''

                return (
                  <Button
                    key={syllable}
                    variant="secondary"
                    className={[
                      'completion-chip',
                      'text-syllable',
                      stateClass,
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    aria-pressed={selected}
                    disabled={Boolean(joinFeedback)}
                    onClick={() => {
                      if (joinFeedback) return
                      setSelectedJoin(syllable)
                      setJoinFeedback('')
                    }}
                  >
                    {syllable}
                  </Button>
                )
              })}
            </div>
          </div>

          {joinFeedback === 'correct' && (
            <ActivityFeedback correct message={<>
              ¡Muy bien! Formaste la palabra {joinExercise.word}.
            </>} />
          )}

          {joinFeedback === 'retry' && (
            <ActivityFeedback correct={false} message={<>
              Esa sílaba no forma la palabra. Inténtalo nuevamente.
            </>} />
          )}

          {!joinFeedback && (
            <Button
              icon={Check}
              size="large"
              fullWidth
              disabled={!selectedJoin}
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
              onClick={() => {
                setSelectedJoin('')
                setJoinFeedback('')
              }}
            >
              Intentar nuevamente
            </Button>
          )}

          {joinFeedback === 'correct' && !isLastJoin && (
            <Button
              icon={ArrowRight}
              iconPosition="right"
              size="large"
              fullWidth
              onClick={nextJoin}
            >
              Siguiente palabra
            </Button>
          )}

          {joinFeedback === 'correct' && isLastJoin && (
            <Button
              to="/actividad/q-final"
              icon={ArrowRight}
              iconPosition="right"
              size="large"
              fullWidth
            >
              Ir a la actividad final
            </Button>
          )}
        </Card>
      )}
    </main>
  )
}

export default ActividadQCompletarPage
