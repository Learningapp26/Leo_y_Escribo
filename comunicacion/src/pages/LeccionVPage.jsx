import { getLessonHeading } from '../data/lessonLabels'
import { ArrowRight, Ear, ListMusic, PenLine, Sparkles, Volume2 } from 'lucide-react'

import Button from '../components/common/Button'
import Card from '../components/common/Card'
import BackButton from '../components/navigation/BackButton'
import { getLessonThemeClass } from '../data/lessonColors'
import { vComprehensionQuestions, vReading } from '../data/vData'
import { playAudio } from '../lib/audioPlayer'
import '../styles/selection.css'
import '../styles/reading.css'
import StoryCard from '../components/lessons/StoryCard'

function LeccionVPage() {
  const themeClass = getLessonThemeClass('v')

  return (
    <main
      className={`page reading-page ${themeClass}`}
      aria-labelledby="v-lesson-title"
    >
      <BackButton label="Volver a lecciones" to="/lecciones/unidad/4" />

      <header className="text-center">
        <span className="text-ui-label">Unidad 4</span>

        <h1 id="v-lesson-title">{getLessonHeading('v')}</h1>

        <div className="selection-instructions">
          <p className="text-instruction">
            Ahora es tiempo de aprender la letra uve. Para empezar, escucha
            una historia.
          </p>

          <Button
            variant="audio"
            size="large"
            icon={Volume2}
            onClick={() => playAudio(vReading.instructionAudio)}
          >
            Escuchar instrucción
          </Button>
        </div>
      </header>

      <StoryCard lessonId="v" title={vReading.title} paragraphs={vReading.paragraphs} image={vReading.image} imageAlt={vReading.imageAlt} audio={vReading.readingAudio} />

      <section
        className="comprehension-section"
        aria-labelledby="v-comprehension-title"
      >
        <h2 id="v-comprehension-title">Conversemos sobre el cuento</h2>

        <p className="text-instruction">
          Estas preguntas se trabajan de forma oral, guiadas por la maestra.
          No es necesario responderlas por escrito.
        </p>

        <div className="comprehension-grid">
          {vComprehensionQuestions.map((question, index) => (
            <Card className="comprehension-grid__item" key={question}>
              <span className="comprehension-list__number" aria-hidden="true">
                {index + 1}
              </span>

              <p className="text-reading">{question}</p>
            </Card>
          ))}
        </div>
      </section>

      <section aria-labelledby="v-activities-title">
        <h2 id="v-activities-title">Practiquemos</h2>

        <div className="lesson-activity-menu">
          <Card
            className="lesson-activity-menu__card"
            icon={Ear}
            title="Reconoce el sonido de V"
            description="Escucha la palabra vaca y encuentra dibujos que tienen el sonido /v/."
            footer={
              <Button to="/actividad/v-sonidos" icon={ArrowRight} iconPosition="right" fullWidth>
                Comenzar
              </Button>
            }
          />

          <Card
            className="lesson-activity-menu__card"
            icon={ListMusic}
            title="Sílabas va, ve, vi, vo y vu"
            description="Aprende cómo se escribe la v y reconoce sus sílabas."
            footer={
              <Button to="/actividad/v-silabas" variant="support" icon={ArrowRight} iconPosition="right" fullWidth>
                Comenzar
              </Button>
            }
          />

          <Card
            className="lesson-activity-menu__card"
            icon={PenLine}
            title="Completa palabras"
            description="Elige la sílaba o la palabra correcta para completar cada nombre."
            footer={
              <Button to="/actividad/v-completar" variant="secondary" icon={ArrowRight} iconPosition="right" fullWidth>
                Comenzar
              </Button>
            }
          />

          <Card
            className="lesson-activity-menu__card"
            icon={Sparkles}
            title="Actividad final"
            description="Repasa palabras con v y relaciona oraciones con su dibujo."
            footer={
              <Button to="/actividad/v-final" variant="reward" icon={ArrowRight} iconPosition="right" fullWidth>
                Comenzar
              </Button>
            }
          />
        </div>
      </section>
    </main>
  )
}

export default LeccionVPage
