import { getLessonHeading } from '../data/lessonLabels'
import { ArrowRight, Images, ListMusic, PenLine, Sparkles } from 'lucide-react'

import Button from '../components/common/Button'
import Card from '../components/common/Card'
import LessonAudioButton from '../components/common/LessonAudioButton'
import BackButton from '../components/navigation/BackButton'
import { getLessonThemeClass } from '../data/lessonColors'
import { sComprehensionQuestions, sReading } from '../data/sData'

import '../styles/reading.css'
import StoryCard from '../components/lessons/StoryCard'

function LeccionSPage() {
  const themeClass = getLessonThemeClass('s')

  return (
    <main className={`page reading-page ${themeClass}`} aria-labelledby="s-lesson-title">
      <BackButton label="Volver a la Unidad 1" to="/lecciones/unidad/1" />

      <header className="text-center">
        <span className="text-ui-label">Unidad 1</span>
        <h1 id="s-lesson-title">{getLessonHeading('s')}</h1>
        <div className="selection-instructions">
          <p className="text-instruction">
            Conoce la letra S, lee una fábula y practica sus sonidos y sílabas.
          </p>
          <LessonAudioButton audio={{ src: "/audio/lecciones/s/instruccion-presentacion-s.mp3" }} size="large">
            Escuchar instrucción
          </LessonAudioButton>
        </div>
      </header>

      <StoryCard lessonId="s" title={sReading.title} paragraphs={sReading.paragraphs} image={sReading.image} imageAlt={sReading.imageAlt}>
      </StoryCard>

      <section className="comprehension-section" aria-labelledby="s-comprehension-title">
        <h2 id="s-comprehension-title">Conversemos sobre el cuento</h2>
        <p className="text-instruction">
          Estas preguntas se trabajan de forma oral, guiadas por la maestra.
          No es necesario responderlas por escrito.
        </p>
        <div className="comprehension-grid">
          {sComprehensionQuestions.map((question, index) => (
            <Card className="comprehension-grid__item" key={question}>
              <span className="comprehension-list__number" aria-hidden="true">
                {index + 1}
              </span>
              <p className="text-reading">{question}</p>
            </Card>
          ))}
        </div>
      </section>

      <section aria-labelledby="s-activities-title">
        <h2 id="s-activities-title">Practiquemos</h2>
        <div className="lesson-activity-menu">
          <Card
            className="lesson-activity-menu__card"
            icon={Images}
            title="Reconoce el sonido S"
            description="Escucha el sonido /s/ y encuentra las palabras que lo tienen al inicio y al final."
            footer={
              <Button to="/actividad/s-sonidos" icon={ArrowRight} iconPosition="right" fullWidth>
                Comenzar
              </Button>
            }
          />
          <Card
            className="lesson-activity-menu__card"
            icon={ListMusic}
            title="Sílabas con S"
            description="Conoce sa, se, si, so y su, lee palabras y busca las sílabas en ellas."
            footer={
              <Button to="/actividad/s-silabas" variant="support" icon={ArrowRight} iconPosition="right" fullWidth>
                Comenzar
              </Button>
            }
          />
          <Card
            className="lesson-activity-menu__card"
            icon={PenLine}
            title="Formamos palabras"
            description="Forma palabras con sílabas y descubre qué palabra nueva queda al quitar una letra."
            footer={
              <Button to="/actividad/s-completar" variant="secondary" icon={ArrowRight} iconPosition="right" fullWidth>
                Comenzar
              </Button>
            }
          />
          <Card
            className="lesson-activity-menu__card"
            icon={Sparkles}
            title="Actividad final"
            description="Reconoce el nombre propio, cuenta las palabras de las oraciones y encuentra la más larga."
            footer={
              <Button to="/actividad/s-final" variant="reward" icon={ArrowRight} iconPosition="right" fullWidth>
                Comenzar
              </Button>
            }
          />
        </div>
      </section>
    </main>
  )
}

export default LeccionSPage
