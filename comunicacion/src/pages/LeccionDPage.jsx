import { getLessonHeading } from '../data/lessonLabels'
import { ArrowRight, Images, ListMusic, PenLine, Sparkles } from 'lucide-react'

import Button from '../components/common/Button'
import Card from '../components/common/Card'
import BackButton from '../components/navigation/BackButton'
import { getLessonThemeClass } from '../data/lessonColors'
import { dComprehensionQuestions, dReading } from '../data/dLectura'
import { dActivitiesInstructionAudio } from '../data/dActivities'
import LessonInstruction from '../components/lessons/LessonInstruction'
import '../styles/reading.css'
import StoryCard from '../components/lessons/StoryCard'

function LeccionDPage() {
  const themeClass = getLessonThemeClass('d')

  return (
    <main
      className={`page reading-page ${themeClass}`}
      aria-labelledby="d-lesson-title"
    >
      <BackButton label="Volver a la Unidad 2" to="/lecciones/unidad/2" />

      <header className="text-center">
        <span className="text-ui-label">Unidad 2</span>

        <h1 id="d-lesson-title">{getLessonHeading('d')}</h1>

        <LessonInstruction audio={dReading.instructionAudio}>
          Escucha la historia con atención y descubre el sonido de la letra D.
        </LessonInstruction>
      </header>

      <StoryCard lessonId="d" title={dReading.title} paragraphs={dReading.paragraphs} image={dReading.image} imageAlt={dReading.imageAlt} audio={dReading.readingAudio} />

      <section
        className="comprehension-section"
        aria-labelledby="d-comprehension-title"
      >
        <h2 id="d-comprehension-title">Conversemos</h2>
        <p className="text-instruction">
          Estas preguntas se trabajan de forma oral, guiadas por la maestra.
          No es necesario responderlas por escrito.
        </p>
        <div className="comprehension-grid">
          {dComprehensionQuestions.map((question, index) => (
            <Card className="comprehension-grid__item" key={question}>
              <span className="comprehension-list__number" aria-hidden="true">{index + 1}</span>
              <p className="text-reading">{question}</p>
            </Card>
          ))}
        </div>
      </section>

      <section aria-labelledby="d-activities-title">
        <h2 id="d-activities-title">Practiquemos</h2>

        <div className="lesson-activity-menu">
          <Card
            className="lesson-activity-menu__card"
            icon={Images}
            title="Reconocer el sonido"
            description="Escucha el sonido /d/ y descubre en qué palabras y sílabas aparece."
            footer={
              <Button
                to="/actividad/d-imagenes"
                icon={ArrowRight}
                iconPosition="right"
                fullWidth
              >
                Comenzar
              </Button>
            }
          />

          <Card
            className="lesson-activity-menu__card"
            icon={ListMusic}
            title="Sílabas con D"
            description="Cuenta sílabas y reconoce da, de, di, do y du."
            footer={
              <Button
                to="/actividad/d-silabas"
                variant="support"
                icon={ArrowRight}
                iconPosition="right"
                fullWidth
              >
                Comenzar
              </Button>
            }
          />

          <Card
            className="lesson-activity-menu__card"
            icon={PenLine}
            title="Completar palabras"
            description="Elige la sílaba que falta y forma palabras con la letra D."
            footer={
              <Button
                to="/actividad/d-completar"
                variant="secondary"
                icon={ArrowRight}
                iconPosition="right"
                fullWidth
              >
                Comenzar
              </Button>
            }
          />

          <Card
            className="lesson-activity-menu__card"
            icon={Sparkles}
            title="Actividad final"
            description="Lee palabras, completa oraciones y relaciona palabras con imágenes."
            footer={
              <Button
                to="/actividad/d-final"
                variant="reward"
                icon={ArrowRight}
                iconPosition="right"
                fullWidth
              >
                Comenzar
              </Button>
            }
          />
        </div>
      </section>
    </main>
  )
}

export default LeccionDPage
