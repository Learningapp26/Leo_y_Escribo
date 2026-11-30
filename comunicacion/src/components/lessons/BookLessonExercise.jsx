import ActivityFeedback from '../common/ActivityFeedback'
import { fillBlank } from '../../lib/fillBlank'
import { formatLetterGroup } from '../../data/lessonLabels'
import { useRef, useState } from 'react'
import { ArrowRight, Check, RotateCcw, Undo2, Volume2 } from 'lucide-react'
import Button from '../common/Button'
import Card from '../common/Card'
import LessonAudioButton from '../common/LessonAudioButton'
import StoryCard from './StoryCard'
import BookLessonImage from './BookLessonImage'
import BookLessonCrossword from './BookLessonCrossword'
import VoiceRecorder from './VoiceRecorder'
import { LetterSound, WordSound } from './SoundIntroduction'
import ListeningWords from './ListeningWords'
import TongueTwisters from './TongueTwisters'
import SyllableCards from './SyllableCards'
import useSyllablePractice from '../../hooks/useSyllablePractice'
import { isSyllablePresentation } from '../../lib/syllablePractice'
import { playLessonAudio } from '../../lib/audioPlayer'
import { registrarProgreso } from '../../lib/progreso'
import { usesStandardBookDesign, getSyllableDisplayOptions } from '../../lib/bookLessonPresentation'
import '../../styles/book-lesson.css'

function BookLessonExercise({ exercise, lesson, activityId, onNext, onCorrect, last }) {
  const [selected, setSelected] = useState([])
  const [feedback, setFeedback] = useState('')
  const [practiced, setPracticed] = useState(false)
  const [groupChoices, setGroupChoices] = useState({})
  const checked = useRef(false)
  const { type, prompt, options = [] } = exercise
  const optionAudioOnSelect = exercise.optionAudioOnSelect ?? (type === 'match' && !exercise.crossword)
  const standardDesign = usesStandardBookDesign(lesson)
  const promptListenLabel = prompt?.listenLabel ?? (standardDesign && exercise.hideWord ? 'palabra' : null)
  const ordered = type === 'order'
  const passive = type === 'present' || type === 'oral'
  const simpleOrder = ordered && options.every((option) => !option.image && !option.definition)
  const simpleSelection = type === 'select' && !exercise.sentenceCompletion && !exercise.selectionCount
    && !exercise.optionLayout
    && options.every((option) => !option.definition)
  const syllableSelection = simpleSelection && options.length > 0 && options.every((option) => option.audio?.category === 'Sílabas')
  const syllablePresentation = isSyllablePresentation(exercise)
  const displayOptions = standardDesign && syllableSelection
    ? getSyllableDisplayOptions(options)
    : options.map((option, index) => ({ option, index }))
  const showOptionLabels = exercise.showOptionLabels ?? (standardDesign && activityId === 'sonidos')
  const letterAudio = exercise.letterAudio ?? exercise.sound ?? (standardDesign
    ? lesson.activities.flatMap((activity) => activity.exercises).find((item) => item.sound)?.sound
    : undefined)
  const syllablePractice = useSyllablePractice(exercise.items ?? [], exercise.id)
  const Group = type === 'match' ? Card : 'section'
  const answerText = selected.map((index) => options[index].label).join(exercise.separator ?? '')
  const completionChoice = exercise.sentenceCompletion && options[selected[0]]
  const groupsReady = (!exercise.groups || exercise.groups.every((group) => groupChoices[group.id]))
    && (!exercise.selectionCount || selected.length === exercise.selectionCount)

  const pick = (index) => {
    if (checked.current) return
    setFeedback('')
    setPracticed(false)
    setSelected((current) => {
      if (ordered) return current.includes(index) ? current : [...current, index]
      if (!exercise.multiple) return [index]
      return current.includes(index) ? current.filter((item) => item !== index) : [...current, index]
    })
    if (!exercise.hideOptionAudio) playLessonAudio(options[index].audio)
  }

  const check = () => {
    if (checked.current || (type === 'match' ? !groupsReady : !selected.length)) return
    const expected = exercise.answersByIndex ?? options.flatMap((option, index) => exercise.answers?.includes(option.id) ? [index] : [])
    const correct = type === 'match' ? exercise.groups.every((group) => groupChoices[group.id] === group.answer)
      : ordered ? (exercise.answerIds
        ? selected.map((index) => options[index].id).join('|') === exercise.answerIds.join('|')
        : answerText === exercise.answer)
      : selected.length === expected.length && selected.every((index) => expected.includes(index))
    checked.current = correct
    setFeedback(correct ? 'correct' : 'retry')
    registrarProgreso({ actividad: `${lesson.id}-${activityId}`, correcto: correct,
      detalle: { leccionId: lesson.id, ejercicioId: exercise.id, pagina: exercise.page } })
    const feedbackAudio = correct ? exercise.resultAudio ?? lesson.feedback.correct : lesson.feedback.retry
    playLessonAudio(feedbackAudio)
    if (correct) onCorrect()
  }

  return (
    <Card className={syllablePresentation ? 'syllables-card' : ordered ? 'completion-card' : 'selection-card'}>
      <div className={syllablePresentation ? 'syllables-instructions' : 'selection-instructions'}>
        <p className="text-instruction">{exercise.instruction.text}</p>
        <LessonAudioButton audio={exercise.instruction}>Escuchar instrucción</LessonAudioButton>
      </div>
      {exercise.example && <section className="book-listening-examples book-example" aria-label="Ejemplo resuelto">
        <p className="text-ui-label">Ejemplo</p>
        <p className="text-reading">{exercise.example.text}</p>
        <LessonAudioButton audio={exercise.example.audio}>Escuchar ejemplo</LessonAudioButton>
      </section>}
      {exercise.letter && !exercise.sound && (!syllablePresentation || exercise.silentLetter) && <p className="text-letter">{exercise.letterForms ?? formatLetterGroup(exercise.letter.trim().split(/\s+/)[0])}</p>}
      {exercise.sounds ? <div className="sound-intro__sounds">
        {exercise.sounds.map((sound) => <LetterSound key={sound.letter} {...sound} />)}
      </div> : !exercise.silentLetter && (exercise.sound || syllablePresentation) && <LetterSound letter={lesson.letter} audio={letterAudio}>
        {exercise.letter ? exercise.letterForms ?? formatLetterGroup(exercise.letter.trim().split(/\s+/)[0]) : undefined}
      </LetterSound>}
      {exercise.extraAudios?.map((audio) => <LessonAudioButton key={audio.src} audio={audio}>{audio.listenLabel ?? 'Escuchar los sonidos despacio'}</LessonAudioButton>)}
      {prompt && <>
        {prompt.image && <BookLessonImage key={prompt.image} featured src={prompt.image} alt={prompt.label} />}
        {!exercise.hideWord && prompt.audio && !promptListenLabel
          ? <WordSound word={fillBlank(prompt.label, answerText)} audio={prompt.audio} />
          : <>
            {!exercise.hideWord && <p className="text-word">{fillBlank(prompt.label, answerText)}</p>}
            {prompt.audio && !exercise.hidePromptAudio && <LessonAudioButton audio={prompt.audio}
              aria-label={promptListenLabel ? `Escuchar ${promptListenLabel}` : 'Escuchar palabra'}
              className={promptListenLabel ? undefined : 'btn--audio-round sound-intro__audio'}>
              {promptListenLabel ? `Escuchar ${promptListenLabel}` : null}
            </LessonAudioButton>}
          </>}
      </>}
      {exercise.listeningExamples && <section className="book-listening-examples" aria-label="Ejemplos para escuchar">
        <p className="text-instruction">{exercise.listeningExamples.text}</p>
        <ListeningWords items={exercise.listeningExamples.items} showInstruction={false} />
      </section>}
      {exercise.reading && <StoryCard lessonId={lesson.id} title={exercise.reading.title}
        paragraphs={exercise.reading.paragraphs} image={exercise.reading.image} imageAlt={exercise.reading.imageAlt}
        audio={exercise.reading.audio.available === false ? undefined : exercise.reading.audio.src} />}
      {exercise.teacherPrompt && <details className="word-bank-reference">
        <summary>Para la maestra</summary>
        <p className="text-reading">{exercise.teacherPrompt}</p>
      </details>}
      {exercise.pattern && <p className="completion-word-pattern">{fillBlank(exercise.pattern, answerText)}</p>}
      {exercise.items && (type === 'present' && exercise.id === 'trabalenguas'
        ? <TongueTwisters items={exercise.items} />
        : syllablePresentation
        ? <SyllableCards items={exercise.items} {...syllablePractice} />
        : type === 'present' && (!exercise.letter || exercise.listeningWords) && !exercise.items.some((item) => item.definition)
        ? <ListeningWords key={exercise.id} items={exercise.items} letter={lesson.letter}
          showInstruction={Boolean(exercise.sound)} instruction={exercise.listeningInstructionAudio?.text}
          instructionAudio={exercise.listeningInstructionAudio ?? exercise.instruction} />
        : <div className={`selection-options${(exercise.centeredItems ?? (lesson.centeredItems && exercise.items.length > 1)) ? ' selection-options--centered' : ''}`}>
        {exercise.items.map((item) => <Card key={item.id} className={item.definition ? 'vocabulary-card' : ''}>
          {item.image && <BookLessonImage key={item.image} src={item.image} alt={item.label} />}
          <p className="text-reading">{item.label}</p>
          {item.definition && <details className="word-bank-reference"><summary>¿Qué significa?</summary><p className="text-reading">{item.definition}</p>{item.definitionAudio && <LessonAudioButton audio={item.definitionAudio}>Escuchar significado</LessonAudioButton>}</details>}
          <LessonAudioButton audio={item.audio} aria-label={`Escuchar ${item.label}`}>Escuchar</LessonAudioButton>
        </Card>)}
      </div>)}
      {exercise.sentenceCompletion && <>
        <p className="text-sentence book-sentence-completion" aria-live="polite">
          {exercise.sentenceCompletion.before}
          <span className="book-sentence-completion__slot">
            {completionChoice
              ? <BookLessonImage key={completionChoice.completionImage} src={completionChoice.completionImage} alt={completionChoice.label} />
              : '_____'}
          </span>
          {exercise.sentenceCompletion.after}
        </p>
        <LessonAudioButton audio={exercise.sentenceCompletion.audio}>Escuchar oración</LessonAudioButton>
      </>}
      {ordered && <div className="completion-target" aria-live="polite" aria-label="Tu respuesta">
        <p className={exercise.separator === ' ' ? 'sentence-order-result' : 'text-word'}>{answerText || '…'}</p>
      </div>}
      {options.length > 0 && <div className={ordered ? `completion-bank${exercise.compactOptions ? ' completion-bank--letters' : ''}${exercise.answerIds ? ' completion-bank--images' : ''}${exercise.optionLayout === 'pairs' ? ' completion-bank--pairs' : ''}` : simpleSelection ? (syllableSelection ? 'syllables-options' : 'selection-options') : `selection-options selection-options--centered${exercise.showOptionLabels ? ' selection-options--labeled' : ''}${exercise.optionLayout === 'board' ? ' selection-options--board' : ''}`}>
        {displayOptions.map(({ option, index }) => {
          const active = selected.includes(index)
          if (simpleOrder || simpleSelection) {
            const stateClass = !active ? '' : feedback === 'correct'
              ? simpleOrder ? 'completion-correct' : 'selection-button--correct'
              : feedback === 'retry'
                ? simpleOrder ? 'completion-incorrect' : 'selection-button--incorrect'
                : simpleOrder ? 'completion-active' : syllableSelection ? 'syllable-button--selected' : 'selection-button--selected'
            return <button key={`${option.id}-${index}`} type="button"
              className={`${simpleOrder ? 'completion-chip text-syllable' : syllableSelection ? 'syllable-button' : 'selection-button'} ${stateClass}`.trim()}
              aria-pressed={active} disabled={feedback === 'correct' || (ordered && active)}
              onClick={() => pick(index)}>
              {option.image && <BookLessonImage src={option.image} alt={option.imageAlt ?? option.label} />}
              {(!option.image || showOptionLabels) && <span className={exercise.optionTextClass ?? (simpleOrder || syllableSelection ? undefined : 'selection-word')}>{option.label}</span>}
              {option.caption && <span className="selection-option-caption">{option.caption}</span>}
              {simpleSelection && (lesson.showOptionAudioIcon ?? !standardDesign) && option.audio && !exercise.hideOptionAudio && <Volume2 size={28} aria-hidden="true" />}
            </button>
          }
          return <Card key={`${option.id}-${index}`} className={`${type === 'oral' ? 'word-choice-option' : ''}${option.definition ? ' vocabulary-card' : ''}`} selected={active}>
            <Button variant={active && feedback === 'correct' ? 'correct' : 'secondary'} size="large" fullWidth
              aria-pressed={active} aria-disabled={feedback === 'correct' || (ordered && active)} disabled={ordered && active && !exercise.answerIds}
              onClick={() => pick(index)}>
              {option.image ? <><BookLessonImage key={option.image} src={option.image} alt={option.imageAlt ?? option.label} />{exercise.showOptionLabels && <span>{option.label}</span>}{option.caption && <span className="selection-option-caption">{option.caption}</span>}</>
                : option.label}
              {active && <Check aria-label="Seleccionado" size={20} />}
            </Button>
            {option.definition && <details className="word-bank-reference"><summary>¿Qué significa?</summary><p className="text-reading">{option.definition}</p>{option.definitionAudio && <LessonAudioButton audio={option.definitionAudio}>Escuchar significado</LessonAudioButton>}</details>}
            {option.audio && !exercise.hideOptionAudio && !(standardDesign && ordered) && <LessonAudioButton audio={option.audio} fullWidth
              aria-label={`Escuchar ${option.caption ?? option.label}`}>
              {option.definition ? 'Escuchar palabra' : exercise.compactOptions || exercise.optionLayout === 'board' || type === 'oral' ? null : 'Escuchar'}
            </LessonAudioButton>}
          </Card>
        })}
      </div>}
      {exercise.crossword && <BookLessonCrossword crossword={exercise.crossword} choices={groupChoices} />}
      {exercise.groups && <div className={type === 'match' ? ['book-choice-groups', exercise.groups.length === 4 && 'book-choice-groups--pairs'].filter(Boolean).join(' ') : 'completion-content'}>
      {exercise.groups.map((group) => <Group className={`word-choice-group${exercise.uniformChoices || group.options.some((option) => option.image || option.label.length > 3) ? ' word-choice-group--wide-options' : ''}${optionAudioOnSelect && feedback && groupChoices[group.id] !== group.answer ? ' word-choice-group--incorrect' : ''}`} key={group.id} aria-labelledby={`group-${group.id}`}>
        <h2 id={`group-${group.id}`}>{group.label}</h2>
        {group.image && <BookLessonImage src={group.image} alt={group.imageAlt ?? group.label} />}
        {group.audio && <LessonAudioButton audio={group.audio} aria-label={`Escuchar ${group.label}`}>{group.listenLabel ?? 'Escuchar palabra'}</LessonAudioButton>}
        <div className="selection-options selection-options--centered">
          {group.options.map((option) => <Card className="word-choice-option" key={option.id} selected={groupChoices[group.id] === option.id}>
            <Button variant="secondary" fullWidth aria-pressed={groupChoices[group.id] === option.id}
              className={optionAudioOnSelect ? [
                !option.image && option.audio?.category === 'Sílabas' ? 'syllable-button' : 'selection-button',
                groupChoices[group.id] === option.id
                  ? feedback ? groupChoices[group.id] === group.answer ? 'selection-button--correct' : 'selection-button--incorrect'
                    : !option.image && option.audio?.category === 'Sílabas' ? 'syllable-button--selected' : 'selection-button--selected'
                  : '',
              ].filter(Boolean).join(' ') : undefined}
              disabled={optionAudioOnSelect && Boolean(feedback)}
              aria-disabled={feedback === 'correct' || (optionAudioOnSelect && Boolean(feedback))}
              onClick={() => {
                if (checked.current || (optionAudioOnSelect && feedback)) return
                if (optionAudioOnSelect && !exercise.hideOptionAudio) playLessonAudio(option.audio)
                setGroupChoices((current) => ({ ...current, [group.id]: option.id })); setPracticed(false); setFeedback('')
              }}>
              {option.image && <BookLessonImage src={option.image} alt={option.label} />}
              {option.label}{groupChoices[group.id] === option.id && <Check aria-label="Seleccionado" size={20} />}
            </Button>
            {!exercise.hideOptionAudio && !optionAudioOnSelect && <LessonAudioButton audio={option.audio} aria-label={`Escuchar ${option.caption ?? option.label}`}>{null}</LessonAudioButton>}
          </Card>)}
        </div>
        {type === 'match' && feedback === 'retry' && groupChoices[group.id] !== group.answer && <p className={optionAudioOnSelect ? 'word-choice-group__retry' : undefined} role="status">Revisa esta respuesta.</p>}
      </Group>)}
      </div>}
      {type === 'oral' && exercise.groups && groupsReady && <p className={exercise.oralSentenceTemplate ? 'sentence-order-result' : 'text-instruction'} aria-live="polite">
        {exercise.oralSentenceTemplate
          ? exercise.oralSentenceTemplate.replace(/\{([^}]+)\}/g, (_, id) => {
            const group = exercise.groups.find((item) => item.id === id)
            return group.options.find((option) => option.id === groupChoices[id]).label
          })
          : <>Forma tu oración con: {exercise.groups.map((group) => group.options.find((option) => option.id === groupChoices[group.id]).label).join(' · ')}.</>}
      </p>}
      {ordered && feedback !== 'correct' && <Button variant="secondary" icon={Undo2} disabled={!selected.length}
        onClick={() => { setSelected((current) => current.slice(0, -1)); setFeedback('') }}>Quitar la última</Button>}
      {feedback && <ActivityFeedback correct={feedback === 'correct'} message={<>
        {feedback === 'correct' ? '¡Correcto! Puedes continuar.' : 'Escucha de nuevo e inténtalo otra vez.'}
      </>} />}
      {feedback === 'correct' && exercise.resultText && <p className="text-word" aria-live="polite">
        {exercise.resultHighlight
          ? exercise.resultText.split(exercise.resultHighlight).map((part, index) => <span key={index}>
            {index > 0 && <strong>{exercise.resultHighlight}</strong>}{part}
          </span>)
          : exercise.resultText}
      </p>}
      {feedback === 'retry' && <Button variant="retry" icon={RotateCcw} onClick={() => { setSelected([]); setFeedback('') }}>Intentar nuevamente</Button>}
      {!passive && !feedback && <Button icon={Check} size="large" disabled={type === 'match' ? !groupsReady : !selected.length || (ordered && selected.length !== (exercise.answerLength ?? options.length))} onClick={check}>Comprobar respuesta</Button>}
      {exercise.selectionCount && <p role="status">Palabras elegidas: {selected.length} de {exercise.selectionCount}</p>}
      {type === 'oral' && exercise.record && groupsReady && <VoiceRecorder key={`${exercise.id}-${JSON.stringify(exercise.groups ? groupChoices : selected)}`} startLabel={exercise.recordLabel} onRecorded={() => setPracticed(true)} />}
      {type === 'oral' && <Button variant="secondary" aria-pressed={practiced} disabled={!groupsReady} icon={Check} onClick={() => setPracticed(!practiced)}>{exercise.practiceLabel ?? 'Ya dije mi oración'}</Button>}
      {(feedback === 'correct' || (passive && (type !== 'oral' || practiced))) && <Button size="large" icon={ArrowRight} iconPosition="right"
        disabled={syllablePresentation && !syllablePractice.allTouched}
        onClick={() => {
          if (syllablePresentation && !syllablePractice.allTouched) return
          onNext()
        }}>
        {last || 'Continuar'}
      </Button>}
    </Card>
  )
}

export default BookLessonExercise
