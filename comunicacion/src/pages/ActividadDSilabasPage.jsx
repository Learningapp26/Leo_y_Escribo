import { useState } from 'react'
import { ArrowLeft, ArrowRight, Check, RotateCcw } from 'lucide-react'
import WordSyllableReading from '../components/lessons/WordSyllableReading'
import SyllableCards from '../components/lessons/SyllableCards'
import LessonInstruction from '../components/lessons/LessonInstruction'
import LessonAudioButton from '../components/common/LessonAudioButton'
import ActivityFeedback from '../components/common/ActivityFeedback'
import { LetterSound } from '../components/lessons/SoundIntroduction'
import Button from '../components/common/Button'
import Card from '../components/common/Card'
import BackButton from '../components/navigation/BackButton'
import ProgressBar from '../components/progress/ProgressBar'
import useSyllablePractice from '../hooks/useSyllablePractice'
import { formatLetterGroup } from '../data/lessonLabels'
import {
  asDAudio,
  dLetterPresentation,
  dSyllableAssociation,
  dSyllableAssociationInstructionAudio,
  dSyllableCountInstructionAudio,
  dSyllableCountWords,
  dSyllableSearch,
  dSyllableSearchInstructionAudio,
} from '../data/dActivities'
import { getLessonThemeClass } from '../data/lessonColors'
import { playAudio } from '../lib/audioPlayer'
import { registrarProgreso } from '../lib/progreso'
import '../styles/selection.css'
import '../styles/syllables.css'
import '../styles/completion.css'
import '../styles/syllable-reading.css'

const PHASES = ['letra', 'buscar', 'contar', 'asociar']

function ActividadDSilabasPage() {
  const syllablePractice = useSyllablePractice(dLetterPresentation.combinations)
  const [phaseIndex, setPhaseIndex] = useState(0)
  const [countIndex, setCountIndex] = useState(0)
  const [countSelected, setCountSelected] = useState(null)
  const [countResult, setCountResult] = useState('')
  const [searchSelected, setSearchSelected] = useState([])
  const [searchResult, setSearchResult] = useState('')
  const [assocIndex, setAssocIndex] = useState(0)

  const phase = PHASES[phaseIndex]
  const themeClass = getLessonThemeClass('d')
  const countWord = dSyllableCountWords[countIndex]
  const assocItem = dSyllableAssociation[assocIndex]

  const checkCount = () => {
    if (countSelected === null || countResult) return
    const correct = countSelected === countWord.syllables.length
    setCountResult(correct ? 'correct' : 'retry')
    registrarProgreso({
      actividad: 'd-silabas', correcto: correct,
      detalle: { leccionId: 'd', fase: 'contar', ejercicioId: countWord.id },
    })
  }

  const nextCountWord = () => {
    if (countResult !== 'correct') return
    setCountSelected(null)
    setCountResult('')
    if (countIndex === dSyllableCountWords.length - 1) setPhaseIndex(3)
    else setCountIndex((current) => current + 1)
  }

  const toggleSearch = (option) => {
    if (searchResult) return
    if (option.audio) playAudio(option.audio)
    setSearchSelected((current) => current.includes(option.id)
      ? current.filter((id) => id !== option.id) : [...current, option.id])
  }

  const checkSearch = () => {
    if (!searchSelected.length || searchResult) return
    const targetIds = dSyllableSearch.options.filter((item) => item.isTarget).map((item) => item.id)
    const correct = searchSelected.length === targetIds.length && searchSelected.every((id) => targetIds.includes(id))
    setSearchResult(correct ? 'correct' : 'retry')
    registrarProgreso({
      actividad: 'd-silabas', correcto: correct,
      detalle: { leccionId: 'd', fase: 'buscar' },
    })
  }

  return (
    <main className={`page ${themeClass}`} aria-labelledby="d-silabas-title">
      <BackButton label="Volver a la lección" to="/lecciones/d" />
      <header className="text-center">
        <span className="text-ui-label">Actividad 2</span>
        <h1 id="d-silabas-title">Sílabas con D</h1>
      </header>
      <ProgressBar value={phaseIndex + 1} max={PHASES.length} label={`Parte ${phaseIndex + 1} de ${PHASES.length}`} />

      {phase === 'letra' && <Card className="syllables-card">
        <LessonInstruction audio={dLetterPresentation.instructionAudio}>
          Toca cada sílaba con D y escucha cómo suena.
        </LessonInstruction>
        <LetterSound letter="d" audioSrc={dLetterPresentation.soundAudio}>{formatLetterGroup('d')}</LetterSound>
        <SyllableCards items={dLetterPresentation.combinations} {...syllablePractice} />
        <Button icon={ArrowRight} iconPosition="right" size="large" fullWidth disabled={!syllablePractice.allTouched}
          onClick={() => { if (syllablePractice.allTouched) setPhaseIndex(1) }}>
          Continuar
        </Button>
      </Card>}

      {phase === 'buscar' && <Card className="syllables-card">
        <LessonInstruction audio={dSyllableSearchInstructionAudio}>Toca las sílabas que comienzan con la letra D.</LessonInstruction>
        <div className="syllables-options">
          {dSyllableSearch.options.map((option) => {
            const selected = searchSelected.includes(option.id)
            const state = selected ? searchResult === 'correct' ? 'syllable-button--correct'
              : searchResult === 'retry' ? 'syllable-button--incorrect' : 'syllable-button--selected' : ''
            return <button className={['syllable-button', state].filter(Boolean).join(' ')} type="button" key={option.id}
              aria-pressed={selected} disabled={Boolean(searchResult)} onClick={() => toggleSearch(option)}>{option.syllable}</button>
          })}
        </div>
        {searchResult && <ActivityFeedback correct={searchResult === 'correct'} />}
        {!searchResult && <Button icon={Check} size="large" fullWidth disabled={!searchSelected.length} onClick={checkSearch}>Comprobar selección</Button>}
        {searchResult === 'retry' && <Button variant="retry" icon={RotateCcw} size="large" fullWidth onClick={() => { setSearchSelected([]); setSearchResult('') }}>Intentar nuevamente</Button>}
        {searchResult === 'correct' && <Button icon={ArrowRight} iconPosition="right" size="large" fullWidth onClick={() => setPhaseIndex(2)}>Siguiente parte</Button>}
      </Card>}

      {phase === 'contar' && <Card className="completion-card">
        <LessonInstruction audio={dSyllableCountInstructionAudio}>Escucha la palabra y cuenta sus sílabas.</LessonInstruction>
        <img className="completion-word-image" src={countWord.image} alt={countWord.name} />
        <WordSyllableReading word={countWord.name} syllables={countWord.syllables} wordAudio={countWord.audio} syllableAudio={countWord.syllableAudio} />
        <div className="completion-bank">
          {countWord.options.map((option) => <button
            className={['completion-chip', 'text-word', countSelected === option ? 'completion-active' : '',
              countResult === 'correct' && countSelected === option ? 'completion-correct' : '',
              countResult === 'retry' && countSelected === option ? 'completion-incorrect' : ''].filter(Boolean).join(' ')}
            type="button" key={option} aria-pressed={countSelected === option} disabled={Boolean(countResult)}
            onClick={() => setCountSelected(option)}>{option}</button>)}
        </div>
        {countResult && <ActivityFeedback correct={countResult === 'correct'} />}
        {!countResult && <Button icon={Check} size="large" fullWidth disabled={countSelected === null} onClick={checkCount}>Comprobar</Button>}
        {countResult === 'retry' && <Button variant="retry" icon={RotateCcw} size="large" fullWidth onClick={() => { setCountSelected(null); setCountResult('') }}>Intentar nuevamente</Button>}
        {countResult === 'correct' && <Button icon={ArrowRight} iconPosition="right" size="large" fullWidth onClick={nextCountWord}>
          {countIndex === dSyllableCountWords.length - 1 ? 'Siguiente parte' : 'Siguiente palabra'}
        </Button>}
      </Card>}

      {phase === 'asociar' && <Card className="selection-card">
        <LessonInstruction audio={dSyllableAssociationInstructionAudio}>
          Observa la imagen, lee la palabra y escucha la sílaba resaltada.
        </LessonInstruction>
        <img className="selection-image selection-image--featured" src={assocItem.image} alt={assocItem.word} />
        <div className="syllable-reading">
          <div className="syllable-reading__row">
            <LessonAudioButton audio={asDAudio(assocItem.wordAudio)} className="syllable-reading__audio">Palabra completa</LessonAudioButton>
            <p className="syllable-reading__text" aria-label={assocItem.word}>
              <strong className="syllable-reading__highlight">{assocItem.highlighted}</strong>{assocItem.rest}
            </p>
          </div>
          <div className="syllable-reading__row">
            <LessonAudioButton audio={asDAudio(assocItem.syllableAudio)} className="syllable-reading__audio">Escuchar sílaba</LessonAudioButton>
            <span className="syllable-reading__part">{assocItem.highlighted}</span>
          </div>
        </div>
        <div className="activity-navigation">
          <Button variant="secondary" icon={ArrowLeft} fullWidth disabled={assocIndex === 0} onClick={() => setAssocIndex((current) => current - 1)}>Anterior</Button>
          {assocIndex === dSyllableAssociation.length - 1
            ? <Button to="/actividad/d-completar" icon={ArrowRight} iconPosition="right" fullWidth>Siguiente actividad</Button>
            : <Button icon={ArrowRight} iconPosition="right" fullWidth onClick={() => setAssocIndex((current) => current + 1)}>Siguiente</Button>}
        </div>
      </Card>}
    </main>
  )
}

export default ActividadDSilabasPage
