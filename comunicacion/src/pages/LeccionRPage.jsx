import { rReadingQuestionAudios } from '../data/rLessonData'
import { getLessonHeading } from '../data/lessonLabels'
import { ArrowRight, Images, ListMusic, PenLine, Sparkles } from 'lucide-react'

import Button from '../components/common/Button'
import Card from '../components/common/Card'
import LessonAudioButton from '../components/common/LessonAudioButton'
import BackButton from '../components/navigation/BackButton'
import { getLessonThemeClass } from '../data/lessonColors'
import { asAudio, rReading, rReadingQuestions } from '../data/rLessonData'
import '../styles/reading.css'
import '../styles/selection.css'
import StoryCard from '../components/lessons/StoryCard'

function LeccionRPage() {
  const themeClass = getLessonThemeClass('r')

  return (
    <main className={`page reading-page ${themeClass}`} aria-labelledby="r-lesson-title">
      <BackButton label="Volver a la Unidad 1" to="/lecciones/unidad/1" />

      <header className="text-center">
        <span className="text-ui-label">Unidad 1</span>
        <h1 id="r-lesson-title">{getLessonHeading('r')}</h1>

        <div className="selection-instructions">
          <p className="text-instruction">
            Escucha la historia y presta atención a las palabras que tienen la
            letra R.
          </p>
          <LessonAudioButton audio={asAudio(rReading.instructionAudio)} size="large">
            Escuchar instrucción
          </LessonAudioButton>
        </div>
      </header>

      <StoryCard
        lessonId="r"
        title={rReading.title}
        paragraphs={rReading.paragraphs}
        image={rReading.image}
        imageAlt={rReading.imageAlt}
        audio={rReading.readingAudio}
      />

      <section className="comprehension-section" aria-labelledby="r-comprehension-title">
        <h2 id="r-comprehension-title">Conversemos sobre el cuento</h2>
        <p className="text-instruction">
          Estas preguntas se trabajan de forma oral, guiadas por la maestra.
          No es necesario responderlas por escrito.
        </p>
        <div className="comprehension-grid">
          {rReadingQuestions.map((question, index) => (
            <Card className="comprehension-grid__item" key={question}>
              <span className="comprehension-list__number" aria-hidden="true">
                {index + 1}
              </span>
              <p className="text-reading">{question}</p>
              {rReadingQuestionAudios[index] && <LessonAudioButton audio={asAudio(rReadingQuestionAudios[index])}>Escuchar pregunta</LessonAudioButton>}
            </Card>
          ))}
        </div>
      </section>

      <section aria-labelledby="r-activities-title">
        <h2 id="r-activities-title">Practiquemos</h2>

        <div className="lesson-activity-menu">
          <Card
            className="lesson-activity-menu__card"
            icon={Images}
            title="Reconoce el sonido de la R"
            description="Escucha el sonido de rosa. Reconoce la R fuerte y la R suave."
            footer={
              <Button to="/actividad/r-sonidos" icon={ArrowRight} iconPosition="right" fullWidth>
                Comenzar
              </Button>
            }
          />
          <Card
            className="lesson-activity-menu__card"
            icon={ListMusic}
            title="Sílabas con R"
            description="Conoce las sílabas con r, léelas en palabras y encuéntralas."
            footer={
              <Button to="/actividad/r-silabas" variant="support" icon={ArrowRight} iconPosition="right" fullWidth>
                Comenzar
              </Button>
            }
          />
          <Card
            className="lesson-activity-menu__card"
            icon={PenLine}
            title="Completar palabras"
            description="Elige la sílaba de cada dibujo y une los dibujos con sus palabras."
            footer={
              <Button to="/actividad/r-completar" variant="secondary" icon={ArrowRight} iconPosition="right" fullWidth>
                Comenzar
              </Button>
            }
          />
          <Card
            className="lesson-activity-menu__card"
            icon={Sparkles}
            title="Actividad final"
            description="Completa palabras y oraciones con la letra R."
            footer={
              <Button to="/actividad/r-final" variant="reward" icon={ArrowRight} iconPosition="right" fullWidth>
                Comenzar
              </Button>
            }
          />
        </div>
      </section>
    </main>
  )
}

export default LeccionRPage