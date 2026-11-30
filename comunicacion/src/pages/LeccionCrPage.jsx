import { getLessonHeading } from '../data/lessonLabels'
import {
  ArrowRight,
  Images,
  ListMusic,
  Sparkles,
  Volume2,
} from 'lucide-react'

import Button from '../components/common/Button'
import Card from '../components/common/Card'
import BackButton from '../components/navigation/BackButton'
import { getLessonThemeClass } from '../data/lessonColors'
import { crComprehensionQuestions, crReading } from '../data/crData'
import { playAudio } from '../lib/audioPlayer'
import '../styles/reading.css'
import StoryCard from '../components/lessons/StoryCard'

function LeccionCrPage() {
  const themeClass = getLessonThemeClass('cr')

  return (
    <main
      className={`page reading-page ${themeClass}`}
      aria-labelledby="cr-lesson-title"
    >
      <BackButton label="Volver a lecciones" to="/lecciones/unidad/4" />

      <header className="text-center">
        <span className="text-ui-label">Unidad 4</span>

        <h1 id="cr-lesson-title">{getLessonHeading('cr')}</h1>

        <div className="selection-instructions">
          <p className="text-instruction">
            Ahora aprenderás la combinación de dos letras: la ce y la erre.
            Escucha la siguiente historia.
          </p>

          <Button
            variant="audio"
            size="large"
            icon={Volume2}
            onClick={() => playAudio(crReading.instructionAudio)}
          >
            Escuchar instrucción
          </Button>
        </div>
      </header>

      <StoryCard lessonId="cr" title={crReading.title} paragraphs={crReading.paragraphs} image={crReading.image} imageAlt={crReading.imageAlt} audio={crReading.readingAudio} />

      <section
        className="comprehension-section"
        aria-labelledby="cr-comprehension-title"
      >
        <h2 id="cr-comprehension-title">Conversemos sobre el cuento</h2>

        <p className="text-instruction">
          Estas preguntas se trabajan de forma oral, guiadas por la maestra.
          No es necesario responderlas por escrito.
        </p>

        <div className="comprehension-grid">
          {crComprehensionQuestions.map((question, index) => (
            <Card className="comprehension-grid__item" key={question}>
              <span className="comprehension-list__number" aria-hidden="true">
                {index + 1}
              </span>

              <p className="text-reading">{question}</p>
            </Card>
          ))}
        </div>
      </section>

      <section aria-labelledby="cr-activities-title">
        <h2 id="cr-activities-title">Practiquemos</h2>

        <div className="lesson-activity-menu">
          <Card
            className="lesson-activity-menu__card"
            icon={Images}
            title="Reconoce los sonidos"
            description="Escucha y reconoce los sonidos de la combinación cr"
            footer={
              <Button
                to="/actividad/cr-sonidos"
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
            title="Sílabas con la combinación cr"
            description="Reconoce y forma sílabas con la combinación cr"
            footer={
              <Button
                to="/actividad/cr-silabas"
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
            icon={Sparkles}
            title="Actividad final"
            description="Practica todo lo aprendido con la combinación cr"
            footer={
              <Button
                to="/actividad/cr-final"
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

export default LeccionCrPage
