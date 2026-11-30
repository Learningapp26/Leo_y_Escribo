import ActivityFeedback from '../components/common/ActivityFeedback'
import ListeningWords from '../components/lessons/ListeningWords'
import SoundIntroduction from '../components/lessons/SoundIntroduction'
import BookLessonImage from '../components/lessons/BookLessonImage'
import { useState } from 'react'
import { ArrowRight, Check, Feather, RotateCcw, Zap } from 'lucide-react'

import Button from '../components/common/Button'
import Card from '../components/common/Card'
import LessonAudioButton from '../components/common/LessonAudioButton'
import BackButton from '../components/navigation/BackButton'
import ProgressBar from '../components/progress/ProgressBar'
import { getLessonThemeClass } from '../data/lessonColors'
import {
  asAudio,
  rInitialSelection,
  rSoundExercises,
  rSoundIntro,
  rStrengthFeedbackAudio,
  rStrengthInstructionAudio,
  rTongueTwisters,
} from '../data/rLessonData'
import { playAudio } from '../lib/audioPlayer'
import { registrarProgreso } from '../lib/progreso'
import '../styles/selection.css'

// Páginas 30 y 32 del libro.
const PHASES = ['sonido', 'seleccion', 'trabalenguas', 'fuerte']

const STRENGTH_OPTIONS = [
  { value: 'fuerte', label: 'R fuerte', Icon: Zap },
  { value: 'suave', label: 'R suave', Icon: Feather },
]

function playIfAvailable(audio) {
  if (audio) playAudio(audio)
}

function Instruction({ text, audio }) {
  return (
    <div className="selection-instructions">
      <p className="text-instruction">{text}</p>
      <LessonAudioButton audio={asAudio(audio)}>Escuchar instrucción</LessonAudioButton>
    </div>
  )
}

function stateClass(selected, result) {
  if (!selected) return ''
  if (result === 'correct') return 'selection-button--correct'
  if (result === 'retry') return 'selection-button--incorrect'
  return 'selection-button--selected'
}

// Parte 2: tocar los dibujos que empiezan como rosa
function InitialSelection({ onNext }) {
  const { items, instructionAudio } = rInitialSelection
  const targetIds = items.filter((item) => item.startsWithR).map((item) => item.id)
  const [selectedIds, setSelectedIds] = useState([])
  const [feedback, setFeedback] = useState('')

  const toggle = (item) => {
    if (feedback) return
    playIfAvailable(item.audio)
    setSelectedIds((current) =>
      current.includes(item.id) ? current.filter((id) => id !== item.id) : [...current, item.id],
    )
  }

  const check = () => {
    const isCorrect =
      selectedIds.length === targetIds.length &&
      selectedIds.every((id) => targetIds.includes(id))
    setFeedback(isCorrect ? 'correct' : 'retry')

    registrarProgreso({
      actividad: 'r-sonidos',
      correcto: isCorrect,
      detalle: { leccionId: 'r', fase: 'seleccion' },
    })
  }

  return (
    <Card className="selection-card">
      <Instruction
        text="Di en voz alta lo que muestra cada figura. Toca las que empiecen con el mismo sonido que la palabra rosa."
        audio={instructionAudio}
      />

      <div className="selection-options">
        {items.map((item) => (
          <button
            className={['selection-button', stateClass(selectedIds.includes(item.id), feedback)].filter(Boolean).join(' ')}
            type="button"
            key={item.id}
            aria-pressed={selectedIds.includes(item.id)}
            onClick={() => toggle(item)}
          >
            <BookLessonImage className="selection-image" src={item.image} alt={item.name} hideLabel />
            <span className="selection-word">{item.name}</span>
          </button>
        ))}
      </div>

      {feedback === 'correct' && (
        <ActivityFeedback correct message={<>¡Muy bien! Todas empiezan con el sonido de rosa.</>} />
      )}
      {feedback === 'retry' && (
        <ActivityFeedback correct={false} message={<>Revisa otra vez. Algunos dibujos no empiezan con ese sonido.</>} />
      )}

      {!feedback && (
        <Button icon={Check} size="large" fullWidth disabled={selectedIds.length === 0} onClick={check}>
          Comprobar selección
        </Button>
      )}
      {feedback === 'retry' && (
        <Button variant="retry" icon={RotateCcw} size="large" fullWidth onClick={() => { setSelectedIds([]); setFeedback('') }}>
          Volver a intentar
        </Button>
      )}
      {feedback === 'correct' && (
        <Button icon={ArrowRight} iconPosition="right" size="large" fullWidth onClick={onNext}>
          Siguiente parte
        </Button>
      )}
    </Card>
  )
}

// Parte 4: ¿fuerte o suave? Un dibujo a la vez
function StrengthPhase() {
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState('')
  const [feedback, setFeedback] = useState('')
  const exercise = rSoundExercises[index]
  const isLast = index === rSoundExercises.length - 1

  const check = () => {
    if (!selected) return
    const isCorrect = selected === exercise.answer
    setFeedback(isCorrect ? 'correct' : 'retry')
    if (isCorrect) playIfAvailable(rStrengthFeedbackAudio[exercise.answer])

    registrarProgreso({
      actividad: 'r-sonidos',
      correcto: isCorrect,
      detalle: { leccionId: 'r', fase: 'fuerte', ejercicioId: exercise.id },
    })
  }

  const reset = () => {
    setSelected('')
    setFeedback('')
  }

  const next = () => {
    reset()
    setIndex((current) => current + 1)
  }

  return (
    <Card className="selection-card">
      <Instruction
        text="Nombra el dibujo despacio. ¿La letra r suena fuerte o suave?"
        audio={rStrengthInstructionAudio}
      />

      <BookLessonImage key={exercise.image} featured src={exercise.image} alt={exercise.word} />

      <h2 className="selection-word">{exercise.word}</h2>

      <LessonAudioButton audio={asAudio(exercise.audio)}>Escuchar palabra</LessonAudioButton>

      <div className="selection-options">
        {STRENGTH_OPTIONS.map(({ value, label, Icon }) => {
          const isSelected = selected === value
          return (
            <button
              className={['selection-button', stateClass(isSelected, feedback)].filter(Boolean).join(' ')}
              type="button"
              key={value}
              aria-pressed={isSelected}
              onClick={() => {
                if (feedback) return
                setSelected(value)
              }}
            >
              <Icon size={48} aria-hidden="true" />
              <span className="selection-word">{label}</span>
            </button>
          )
        })}
      </div>

      {feedback === 'correct' && (
        <ActivityFeedback correct message={<>¡Correcto! En {exercise.word}, la r suena {exercise.answer}.</>} />
      )}
      {feedback === 'retry' && (
        <ActivityFeedback correct={false} message={<>Escucha la palabra otra vez e inténtalo de nuevo.</>} />
      )}

      {!feedback && (
        <Button icon={Check} size="large" fullWidth disabled={!selected} onClick={check}>
          Comprobar
        </Button>
      )}
      {feedback === 'retry' && (
        <Button variant="retry" icon={RotateCcw} size="large" fullWidth onClick={reset}>
          Volver a intentar
        </Button>
      )}
      {feedback === 'correct' && (
        <Button to={isLast ? '/actividad/r-silabas' : undefined} icon={ArrowRight} iconPosition="right" size="large" fullWidth onClick={isLast ? undefined : next}>
          {isLast ? 'Ir a la siguiente actividad' : 'Siguiente palabra'}
        </Button>
      )}
    </Card>
  )
}

function ActividadRSonidosPage() {
  const [phaseIndex, setPhaseIndex] = useState(0)
  const phase = PHASES[phaseIndex]
  const themeClass = getLessonThemeClass('r')
  const goToNextPhase = () => setPhaseIndex((current) => current + 1)

  return (
    <main className={`page selection-page ${themeClass}`} aria-labelledby="r-sonidos-title">
      <BackButton label="Volver a la lección" to="/lecciones/r" />

      <header className="text-center">
        <span className="text-ui-label">Actividad 1</span>
        <h1 id="r-sonidos-title">Reconozcamos el sonido de la letra r</h1>
      </header>

      <ProgressBar value={phaseIndex + 1} max={PHASES.length} label={`Parte ${phaseIndex + 1} de ${PHASES.length}`} />

      {phase === 'sonido' && (
        <Card className="selection-card">
          <Instruction
            text="Mira la rosa y di su nombre despacio. ¿Cuál es el primer sonido que escuchas? Repítelo varias veces."
            audio={rSoundIntro.instructionAudio}
          />

          <SoundIntroduction
            sounds={[{ letter: 'r', audioSrc: rSoundIntro.soundAudio }]}
            word={rSoundIntro.mainWord}
          />

          <ListeningWords items={rSoundIntro.exampleWords} letter="R" />

          <Button icon={ArrowRight} iconPosition="right" size="large" fullWidth onClick={goToNextPhase}>
            Continuar
          </Button>
        </Card>
      )}

      {phase === 'seleccion' && <InitialSelection onNext={goToNextPhase} />}

      {phase === 'trabalenguas' && (
        <Card className="selection-card">
          <Instruction
            text="Escucha los siguientes trabalenguas. Practica con tu maestra. Cuando los aprendas, dilos en clase junto a tus compañeros."
            audio={rTongueTwisters.instructionAudio}
          />

          <div className="selection-options">
            {rTongueTwisters.items.map((item) => (
              <div className="selection-button" key={item.id}>
                <BookLessonImage className="selection-image" src={item.image} alt={item.imageAlt} hideLabel />
                {item.lines.map((line) => (
                  <span className="selection-word" key={line}>{line}</span>
                ))}
                <LessonAudioButton audio={asAudio(item.audio)}>Escuchar</LessonAudioButton>
              </div>
            ))}
          </div>

          <Button icon={ArrowRight} iconPosition="right" size="large" fullWidth onClick={goToNextPhase}>
            Siguiente parte
          </Button>
        </Card>
      )}

      {phase === 'fuerte' && <StrengthPhase />}

    </main>
  )
}

export default ActividadRSonidosPage
