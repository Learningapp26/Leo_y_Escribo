import { getLessonHeading } from '../../data/lessonLabels'
import { useEffect } from 'react'
import { ArrowRight, BookOpen } from 'lucide-react'
import Button from '../common/Button'
import Card from '../common/Card'
import LessonAudioButton from '../common/LessonAudioButton'
import StoryCard from './StoryCard'
import BackButton from '../navigation/BackButton'
import { getLessonThemeClass } from '../../data/lessonColors'
import { stopAudio } from '../../lib/audioPlayer'
import '../../styles/reading.css'
import '../../styles/selection.css'

function BookLessonReading({ lesson }) {
  const { reading } = lesson
  useEffect(() => () => stopAudio(), [])
  return (
    <main className={`page reading-page lesson-page--contained ${getLessonThemeClass(lesson.id)}`} aria-labelledby="lesson-title">
      <BackButton label={`Volver a la Unidad ${lesson.unitId}`} to={`/lecciones/unidad/${lesson.unitId}`} />
      <header className="text-center">
        {lesson.showReadingSource !== false && <span className="text-ui-label">Unidad {lesson.unitId} · Páginas {lesson.pages}</span>}
        <h1 id="lesson-title">{lesson.heading ?? getLessonHeading(lesson.id, lesson.title)}</h1>
        <div className="selection-instructions">
          <p className="text-instruction">{reading.instruction.text}</p>
          <LessonAudioButton audio={reading.instruction}>Escuchar instrucción</LessonAudioButton>
        </div>
      </header>
      {reading.paragraphs?.length > 0 && <StoryCard lessonId={lesson.id} title={reading.title} paragraphs={reading.paragraphs}
        image={reading.image} imageAlt={reading.imageAlt} audio={reading.audio.available === false ? undefined : reading.audio.src} />}
      {reading.source && <p className="text-ui-label">{reading.source}</p>}
      {reading.questions?.length > 0 && <section className="comprehension-section" aria-labelledby="questions-title">
        <h2 id="questions-title">Conversemos sobre el cuento</h2>
        <p className="text-instruction">{reading.discussionInstruction?.text ?? 'Estas preguntas se trabajan de forma oral, guiadas por la maestra. No es necesario responderlas por escrito.'}</p>
        {reading.discussionInstruction && <LessonAudioButton audio={reading.discussionInstruction}>Escuchar instrucción</LessonAudioButton>}
        <div className="comprehension-grid">
          {reading.questions.map((question, index) => (
            <Card className="comprehension-grid__item" key={question.text}>
              <span className="comprehension-list__number" aria-hidden="true">{index + 1}</span>
              <p className="text-reading">{question.text}</p>
              {question.audio && <LessonAudioButton audio={question.audio}>Escuchar pregunta</LessonAudioButton>}
            </Card>
          ))}
        </div>
      </section>}
      <section aria-labelledby="activities-title">
        <h2 id="activities-title">Practiquemos</h2>
        <div className="lesson-activity-menu">
          {lesson.activities.map((activity, index) => (
            <Card className="lesson-activity-menu__card" key={activity.id} icon={BookOpen}
              title={`${index + 1}. ${activity.title}`}
              footer={<Button to={`/actividad/${lesson.id}-${activity.id}`} icon={ArrowRight} iconPosition="right" fullWidth>Comenzar</Button>} />
          ))}
        </div>
      </section>
    </main>
  )
}

export default BookLessonReading
