import { useEffect, useState } from 'react'
import { ArrowRight, Check, Wind, Waves, Flame } from 'lucide-react'
import Button from '../components/common/Button'
import Card from '../components/common/Card'
import LessonInstruction from '../components/lessons/LessonInstruction'
import BackButton from '../components/navigation/BackButton'
import { getLessonHeading } from '../data/lessonLabels'
import { getLessonThemeClass } from '../data/lessonColors'
import { inverseSyllableActivities, siActivitiesInstructionAudio, siIntroductionAudio } from '../data/silabasInversasData'
import { allInversePartsCompleted, getCompletedInverseParts } from '../lib/inverseSyllables'
import { obtenerProgreso } from '../lib/progreso'
import '../styles/reading.css'
import '../styles/inverse-syllables.css'

const activities = [
  { part: 'l', icon: Wind, description: 'al, el, il, ol, ul — lee sobre Elmo y su premio.' },
  { part: 's', icon: Waves, description: 'as, es, is, os, us — lee sobre Estela y su isla.' },
  { part: 'n', icon: Flame, description: 'an, en, in, on, un — lee sobre Antonio y el insecto.' },
]

function LeccionSilabasInversasPage() {
  const themeClass = getLessonThemeClass('silabas-inversas')
  const [completedParts, setCompletedParts] = useState([])

  useEffect(() => {
    let active = true
    obtenerProgreso().then((records) => {
      if (active) setCompletedParts(getCompletedInverseParts(records))
    }).catch(() => {})
    return () => { active = false }
  }, [])

  return (
    <main className={`page reading-page ${themeClass}`} aria-labelledby="silabas-inversas-title">
      <BackButton label="Volver a la Unidad 2" to="/lecciones/unidad/2" />
      <header className="text-center">
        <span className="text-ui-label">Unidad 2</span>
        <h1 id="silabas-inversas-title">{getLessonHeading('silabas-inversas')}</h1>
        <LessonInstruction audio={siIntroductionAudio}>
          Ya conoces las sílabas donde primero va la consonante, como <strong>la</strong>, <strong>se</strong> o <strong>ni</strong>.
          Ahora vamos a aprender las sílabas inversas, donde primero va la vocal y después la consonante,
          como <strong>al</strong>, <strong>es</strong> o <strong>un</strong>.
        </LessonInstruction>
      </header>

      <section aria-labelledby="silabas-inversas-activities-title">
        <h2 id="silabas-inversas-activities-title">Practiquemos</h2>
        <div className="lesson-activity-menu">
          {activities.map((item, index) => {
            const completed = completedParts.includes(item.part)
            return <Card key={item.part} className="lesson-activity-menu__card" icon={item.icon}
              title={`Sílabas inversas con ${item.part}`} description={item.description}
              footer={<>
                {completed && <p className="inverse-syllables-menu-progress"><Check aria-hidden="true" /> Actividad completada</p>}
                <Button to={inverseSyllableActivities[item.part].route} variant={index === 1 ? 'support' : index === 2 ? 'secondary' : 'primary'}
                  icon={ArrowRight} iconPosition="right" fullWidth>
                  {completed ? 'Volver a repasar' : 'Comenzar'}
                </Button>
              </>}
            />
          })}
        </div>
      </section>
    </main>
  )
}

export default LeccionSilabasInversasPage
