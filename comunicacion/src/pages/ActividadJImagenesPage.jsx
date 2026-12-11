import { togglePairSelection, isDistinctPair } from '../lib/pairSelection'
import ActivityFeedback from '../components/common/ActivityFeedback'
import SoundIntroduction from '../components/lessons/SoundIntroduction'
import { useRef, useState } from 'react'
import {
  ArrowRight,
  Check,
  RotateCcw,
} from 'lucide-react'

import Button from '../components/common/Button'
import Card from '../components/common/Card'
import LessonInstruction from '../components/lessons/LessonInstruction'
import LessonAudioButton from '../components/common/LessonAudioButton'
import BackButton from '../components/navigation/BackButton'
import ProgressBar from '../components/progress/ProgressBar'
import {
  asJAudio,
  jImagePool,
  jPairInstructionAudio,
  jSelectionInstructionAudio,
  jSoundIntro,
  jSoundPairMatching,
  jSoundSelectionAnswerIds,
  jSyllableHearing,
  jSyllableHearingInstructionAudio,
} from '../data/jActivities'
import { getLessonThemeClass } from '../data/lessonColors'
import { playAudio } from '../lib/audioPlayer'
import { registrarProgreso } from '../lib/progreso'
import '../styles/selection.css'
import '../styles/syllables.css'

const PHASES = [
  'sonido',
  'seleccion',
  'silabas',
  'parejas',
]

const firstPairCards = jSoundPairMatching.filter((item, index, items) => items.findIndex((other) => other.pairId === item.pairId) === index)
const secondPairCards = jSoundPairMatching.filter((item, index, items) => items.findIndex((other) => other.pairId === item.pairId) !== index)
// Desplazar la segunda mitad evita dejar las parejas en la misma columna.
const pairCards = [...firstPairCards, ...secondPairCards.slice(1), ...secondPairCards.slice(0, 1)]

function playIfAvailable(audio) {
  if (audio) playAudio(audio)
}

function selectionClass(isSelected, feedback) {
  if (!isSelected || !feedback) {
    return isSelected
      ? 'selection-button--selected'
      : ''
  }

  return feedback === 'correct'
    ? 'selection-button--correct'
    : 'selection-button--incorrect'
}

function ActividadJImagenesPage() {
  const [phaseIndex, setPhaseIndex] = useState(0)

  // Parte 2: selección de palabras
  const [selectedIds, setSelectedIds] = useState([])
  const [selectionFeedback, setSelectionFeedback] =
    useState('')
  const [selectionError, setSelectionError] =
    useState('')

  // Parte 3: selección de sílabas
  const [syllableIndex, setSyllableIndex] = useState(0)
  const [selectedSyllables, setSelectedSyllables] =
    useState([])
  const [syllableFeedback, setSyllableFeedback] =
    useState('')

  // Parte 4: parejas
  const [pairSelection, setPairSelection] = useState([])
  const [firstPick = null, secondPick = null] = pairSelection
  const pairCheckLock = useRef(false)
  const [matchedIds, setMatchedIds] = useState([])
  const [pairFeedback, setPairFeedback] = useState('')

  const phase = PHASES[phaseIndex]
  const themeClass = getLessonThemeClass('j')
  const syllableItem = jSyllableHearing[syllableIndex]

  const isPairsFinished =
    matchedIds.length === jSoundPairMatching.length

  const toggleSelected = (item) => {
    if (selectionFeedback) return

    playIfAvailable(item.audio)
    setSelectionFeedback('')
    setSelectionError('')

    setSelectedIds((current) =>
      current.includes(item.id)
        ? current.filter((id) => id !== item.id)
        : [...current, item.id],
    )
  }

  const checkSelection = () => {
    if (!selectedIds.length || selectionFeedback) return
    const selectedIncorrectWord = selectedIds.some(
      (id) => !jSoundSelectionAnswerIds.includes(id),
    )

    const missingCorrectWord =
      jSoundSelectionAnswerIds.some(
        (id) => !selectedIds.includes(id),
      )

    const isCorrect =
      !selectedIncorrectWord && !missingCorrectWord

    registrarProgreso({
      actividad: 'j-imagenes',
      correcto: isCorrect,
      detalle: {
        leccionId: 'j',
        fase: 'seleccion',
      },
    })

    if (isCorrect) {
      setSelectionFeedback('correct')
      setSelectionError('')
      return
    }

    setSelectionFeedback('retry')

    if (
      selectedIncorrectWord &&
      missingCorrectWord
    ) {
      setSelectionError(
        'Revisa nuevamente: seleccionaste una o más palabras que no comienzan con /j/ y todavía faltan palabras correctas.',
      )
      return
    }

    if (selectedIncorrectWord) {
      setSelectionError(
        'Una de las palabras seleccionadas no comienza con el sonido /j/.',
      )
      return
    }

    setSelectionError(
      '¡Casi lo logras! Todavía falta seleccionar una o más palabras que comienzan con el sonido /j/.',
    )
  }

  const retrySelection = () => {
    setSelectedIds([])
    setSelectionFeedback('')
    setSelectionError('')
  }

  const toggleSyllable = (syllable) => {
    if (syllableFeedback) return

    setSyllableFeedback('')

    setSelectedSyllables((current) => current[0] === syllable ? [] : [syllable])
  }

  const checkSyllable = () => {
    if (!selectedSyllables.length || syllableFeedback) return
    const isCorrect =
      selectedSyllables.length ===
      syllableItem.answers.length &&
      selectedSyllables.every((item) =>
        syllableItem.answers.includes(item),
      )

    setSyllableFeedback(
      isCorrect ? 'correct' : 'retry',
    )

    registrarProgreso({
      actividad: 'j-imagenes',
      correcto: isCorrect,
      detalle: {
        leccionId: 'j',
        fase: 'silabas',
        ejercicioId: syllableItem.id,
      },
    })
  }

  const retrySyllable = () => {
    setSelectedSyllables([])
    setSyllableFeedback('')
  }

  const nextSyllable = () => {
    setSelectedSyllables([])
    setSyllableFeedback('')

    if (
      syllableIndex ===
      jSyllableHearing.length - 1
    ) {
      setPhaseIndex((current) => current + 1)
      return
    }

    setSyllableIndex((current) => current + 1)
  }

  const pickCard = (item) => {
    if (pairFeedback || matchedIds.includes(item.id)) return

    playIfAvailable(item.audio)

    setPairSelection((current) => togglePairSelection(current, item))
  }

  const checkPair = () => {
    if (pairCheckLock.current || pairFeedback || !isDistinctPair(firstPick, secondPick, matchedIds)) return
    pairCheckLock.current = true

    const isCorrect =
      firstPick.pairId === secondPick.pairId

    registrarProgreso({
      actividad: 'j-imagenes',
      correcto: isCorrect,
      detalle: {
        leccionId: 'j',
        fase: 'parejas',
      },
    })

    if (isCorrect) {
      setMatchedIds((current) => [...new Set([
        ...current,
        firstPick.id,
        secondPick.id,
      ])])

      setPairFeedback('correct')
      return
    }

    setPairFeedback('retry')
  }
  const continuePair = () => {
    pairCheckLock.current = false
    setPairSelection([])
    setPairFeedback('')
  }

  return (
    <main
      className={`page selection-page ${themeClass}`}
      aria-labelledby="d-imagenes-title"
    >
      <BackButton
        label="Volver a la lección"
        to="/lecciones/j"
      />

      <header className="text-center">
        <span className="text-ui-label">
          Actividad 1
        </span>

        <h1 id="d-imagenes-title">
          Reconocemos el sonido J
        </h1>
      </header>

      <ProgressBar
        value={phaseIndex + 1}
        max={PHASES.length}
        label={`Parte ${phaseIndex + 1} de ${PHASES.length}`}
      />

      {phase === 'sonido' && (
        <Card className="selection-card">
          <LessonInstruction audio={jSoundIntro.instructionAudio}>
            Escucha el sonido de la letra j y la
            palabra jirafa.
          </LessonInstruction>

          <SoundIntroduction
            sounds={[{ letter: 'j', audioSrc: jSoundIntro.letterAudio }]}
            word={jSoundIntro.mainWord}
          />

          <Button
            icon={ArrowRight}
            iconPosition="right"
            size="large"
            fullWidth
            onClick={() => setPhaseIndex(1)}
          >
            Continuar
          </Button>
        </Card>
      )}

      {phase === 'seleccion' && (
        <Card className="selection-card">
          <LessonInstruction audio={jSelectionInstructionAudio}>
            Toca las imágenes cuyo nombre comienza
            con el sonido /j/.
          </LessonInstruction>

          <div className="selection-options">
            {jImagePool.map((item) => {
              const selected = selectedIds.includes(
                item.id,
              )

              return (
                <button
                  className={[
                    'selection-button',
                    selectionClass(
                      selected,
                      selectionFeedback,
                    ),
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  type="button"
                  key={item.id}
                  aria-pressed={selected}
                  onClick={() =>
                    toggleSelected(item)
                  }
                >
                  <img
                    className="selection-image"
                    src={item.image}
                    alt={item.name}
                  />

                  <span className="selection-word">
                    {item.name}
                  </span>
                </button>
              )
            })}
          </div>

          {selectionFeedback === 'correct' && (
            <ActivityFeedback correct message={<>
              ¡Muy bien! Todas empiezan con /j/.
            </>} />
          )}

          {selectionFeedback === 'retry' && (
            <ActivityFeedback correct={false} message={<>
              {selectionError}
            </>} />
          )}

          {selectionFeedback === '' && (
            <Button
              icon={Check}
              size="large"
              fullWidth
              disabled={selectedIds.length === 0}
              onClick={checkSelection}
            >
              Comprobar selección
            </Button>
          )}

          {selectionFeedback === 'retry' && (
            <Button
              variant="retry"
              icon={RotateCcw}
              size="large"
              fullWidth
              onClick={retrySelection}
            >
              Intentar nuevamente
            </Button>
          )}

          {selectionFeedback === 'correct' && (
            <Button
              icon={ArrowRight}
              iconPosition="right"
              size="large"
              fullWidth
              onClick={() => setPhaseIndex(2)}
            >
              Siguiente parte
            </Button>
          )}
        </Card>
      )}

      {phase === 'silabas' && (
        <Card className="syllables-card">
          <LessonInstruction audio={jSyllableHearingInstructionAudio}>
            ¿En qué sílaba escuchas /j/?
          </LessonInstruction>

          <img
            className="selection-image selection-image--featured"
            src={syllableItem.image}
            alt={syllableItem.word}
          />

          <span className="text-word">
            {syllableItem.word}
          </span>

          <LessonAudioButton audio={asJAudio(syllableItem.audio)}>
            Escuchar palabra
          </LessonAudioButton>

          <div className="syllables-options">
            {syllableItem.syllables.map(
              (syllable) => {
                const selected =
                  selectedSyllables.includes(syllable)

                return (
                  <button
                    className={[
                      'syllable-button',
                      selectionClass(
                        selected,
                        syllableFeedback,
                      ),
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    type="button"
                    key={syllable}
                    aria-pressed={selected}
                    onClick={() =>
                      toggleSyllable(syllable)
                    }
                  >
                    {syllable}
                  </button>
                )
              },
            )}
          </div>

          {syllableFeedback === 'correct' && (
            <ActivityFeedback correct message={<>
              ¡Correcto!
            </>} />
          )}

          {syllableFeedback === 'retry' && (
            <ActivityFeedback correct={false} message={<>
              Escucha otra vez y elige la sílaba con J.
            </>} />
          )}

          {syllableFeedback === '' && (
            <Button
              icon={Check}
              size="large"
              fullWidth
              disabled={
                selectedSyllables.length === 0
              }
              onClick={checkSyllable}
            >
              Comprobar
            </Button>
          )}

          {syllableFeedback === 'retry' && (
            <Button
              variant="retry"
              icon={RotateCcw}
              size="large"
              fullWidth
              onClick={retrySyllable}
            >
              Intentar nuevamente
            </Button>
          )}

          {syllableFeedback === 'correct' && (
            <Button
              icon={ArrowRight}
              iconPosition="right"
              size="large"
              fullWidth
              onClick={nextSyllable}
            >
              {syllableIndex ===
                jSyllableHearing.length - 1
                ? 'Siguiente parte'
                : 'Siguiente palabra'}
            </Button>
          )}
        </Card>
      )}

      {phase === 'parejas' && (
        <Card className="selection-card">
          <LessonInstruction audio={jPairInstructionAudio}>
            Relaciona palabras que empiezan con la
            misma sílaba.
          </LessonInstruction>

          <div className="selection-options selection-options--pairs">
            {pairCards
              .filter(
                (item) =>
                  !matchedIds.includes(item.id),
              )
              .map((item) => {
                const selected =
                  firstPick?.id === item.id ||
                  secondPick?.id === item.id

                return (
                  <button
                    className={[
                      'selection-button',
                      selected
                        ? 'selection-button--selected'
                        : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    type="button"
                    key={item.id}
                    aria-pressed={selected}
                    disabled={Boolean(pairFeedback) || matchedIds.includes(item.id)}
                  onClick={() => pickCard(item)}
                  >
                    <img
                      className="selection-image"
                      src={item.image}
                      alt={item.name}
                    />

                    <span className="selection-word">
                      {item.name}
                    </span>
                  </button>
                )
              })}
          </div>

          {pairFeedback === 'correct' &&
            !isPairsFinished && (
              <ActivityFeedback correct message={<>
                ¡Correcto! Empiezan con la misma
                sílaba.
              </>} />
            )}

          {pairFeedback === 'retry' && (
            <ActivityFeedback correct={false} message={<>
              Intenta nuevamente.
            </>} />
          )}

          {pairFeedback === '' &&
            !isPairsFinished && (
              <Button
                icon={Check}
                size="large"
                fullWidth
                disabled={Boolean(pairFeedback) || !isDistinctPair(firstPick, secondPick, matchedIds)}
                onClick={checkPair}
              >
                Comprobar pareja
              </Button>
            )}

          {pairFeedback === 'retry' && (
            <Button
              variant="retry"
              icon={RotateCcw}
              size="large"
              fullWidth
              onClick={continuePair}
            >
              Intentar nuevamente
            </Button>
          )}

          {pairFeedback === 'correct' &&
            !isPairsFinished && (
              <Button
                icon={ArrowRight}
                iconPosition="right"
                size="large"
                fullWidth
                onClick={continuePair}
              >
                Buscar otra pareja
              </Button>
            )}

          {isPairsFinished && (
            <Button
              to="/actividad/j-silabas"
              icon={ArrowRight}
              iconPosition="right"
              size="large"
              fullWidth
            >
              Ir a la siguiente actividad
            </Button>
          )}
        </Card>
      )}
    </main>
  )
}

export default ActividadJImagenesPage
