import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'

import WelcomePage from '../pages/WelcomePage'
import LoginPage from '../pages/LoginPage'
import HomePage from '../pages/HomePage'
import LessonsPage from '../pages/LessonsPage'
import LessonDetailPage from '../pages/LessonDetailPage'
import ActivityPage from '../pages/ActivityPage'
import ProgressPage from '../pages/ProgressPage'
import StampAlbumPage from '../pages/StampAlbumPage'
import NotFoundPage from '../pages/NotFoundPage'

import LeccionVocalesPage from '../pages/LeccionVocalesPage'
import ActividadVocalesPage from '../pages/ActividadVocalesPage'

import LeccionYPage from '../pages/LeccionYPage'
import ActividadYParejasPage from '../pages/ActividadYParejasPage'
import ActividadYUnirImagenesPage from '../pages/ActividadYUnirImagenesPage'
import ActividadYFinalPage from '../pages/ActividadYFinalPage'

import LeccionLPage from '../pages/LeccionLPage'
import ActividadLImagenesPage from '../pages/ActividadLImagenesPage'
import ActividadLSilabasPage from '../pages/ActividadLSilabasPage'
import ActividadLCompletarPage from '../pages/ActividadLCompletarPage'
import ActividadLFinalPage from '../pages/ActividadLFinalPage'

import LeccionMPage from '../pages/LeccionMPage'
import ActividadMSonidosPage from '../pages/ActividadMSonidosPage'
import ActividadMSilabasPage from '../pages/ActividadMSilabasPage'
import ActividadMCompletarPage from '../pages/ActividadMCompletarPage'
import ActividadMFinalPage from '../pages/ActividadMFinalPage'

import LeccionSPage from '../pages/LeccionSPage'
import ActividadSSonidosPage from '../pages/ActividadSSonidosPage'
import ActividadSSilabasPage from '../pages/ActividadSSilabasPage'
import ActividadSCompletarPage from '../pages/ActividadSCompletarPage'
import ActividadSFinalPage from '../pages/ActividadSFinalPage'

import LeccionRPage from '../pages/LeccionRPage'
import ActividadRSilabasPage from '../pages/ActividadRSilabasPage'
import ActividadRSonidosPage from '../pages/ActividadRSonidosPage'
import ActividadRCompletarPage from '../pages/ActividadRCompletarPage'
import ActividadRFinalPage from '../pages/ActividadRFinalPage'

import LeccionTPage from '../pages/LeccionTPage'
import ActividadTSonidosPage from '../pages/ActividadTSonidosPage'
import ActividadTSilabasPage from '../pages/ActividadTSilabasPage'
import ActividadTCompletarPage from '../pages/ActividadTCompletarPage'
import ActividadTFinalPage from '../pages/ActividadTFinalPage'

import LeccionNPage from '../pages/LeccionNPage'
import ActividadNImagenesPage from '../pages/ActividadNImagenesPage'
import ActividadNSilabasPage from '../pages/ActividadNSilabasPage'
import ActividadNCompletarPage from '../pages/ActividadNCompletarPage'
import ActividadNFinalPage from '../pages/ActividadNFinalPage'

import LeccionPPage from '../pages/LeccionPPage'
import ActividadPSonidosPage from '../pages/ActividadPSonidosPage'
import ActividadPSilabasPage from '../pages/ActividadPSilabasPage'
import ActividadPCompletarPage from '../pages/ActividadPCompletarPage'
import ActividadPFinalPage from '../pages/ActividadPFinalPage'
import PalabrasPracticaPage from '../pages/PalabrasPracticaPage'
import { unit1WordPracticeConfig, unit3WordPracticeConfig, unit4WordPracticeConfig } from '../data/wordPracticeData'
import RepasoUnidad2Page from '../pages/RepasoUnidad2Page'
import SubidasResbalonesPage from '../pages/SubidasResbalonesPage'
import DominoPalabrasPage from '../pages/DominoPalabrasPage'
import JuguemosPalabras from '../pages/JuguemosPalabras'

import LeccionCPage from '../pages/LeccionCPage'
import ActividadCSonidosPage from '../pages/ActividadCSonidosPage'
import ActividadCSilabasPage from '../pages/ActividadCSilabasPage'
import ActividadCCompletarPage from '../pages/ActividadCCompletarPage'
import ActividadCFinalPage from '../pages/ActividadCFinalPage'

import LeccionQPage from '../pages/LeccionQPage'
import ActividadQSonidosPage from '../pages/ActividadQSonidosPage'
import ActividadQSilabasPage from '../pages/ActividadQSilabasPage'
import ActividadQCompletarPage from '../pages/ActividadQCompletarPage'
import ActividadQFinalPage from '../pages/ActividadQFinalPage'

import LeccionBPage from '../pages/LeccionBPage'
import ActividadBSonidosPage from '../pages/ActividadBSonidosPage'
import ActividadBSilabasPage from '../pages/ActividadBSilabasPage'
import ActividadBCompletarPage from '../pages/ActividadBCompletarPage'
import ActividadBFinalPage from '../pages/ActividadBFinalPage'

import LeccionTrPage from '../pages/LeccionTrPage'
import ActividadTrSonidosPage from '../pages/ActividadTrSonidosPage'
import ActividadTrSilabasPage from '../pages/ActividadTrSilabasPage'
import ActividadTrCompletarPage from '../pages/ActividadTrCompletarPage'

import LeccionDPage from '../pages/LeccionDPage'
import ActividadDImagenesPage from '../pages/ActividadDImagenesPage'
import ActividadDSilabasPage from '../pages/ActividadDSilabasPage'
import ActividadDCompletarPage from '../pages/ActividadDCompletarPage'
import ActividadDFinalPage from '../pages/ActividadDFinalPage'

import LeccionPlPage from '../pages/LeccionPlPage'
import ActividadPlSonidosPage from '../pages/ActividadPlSonidosPage'
import ActividadPlSilabasPage from '../pages/ActividadPlSilabasPage'
import ActividadPlFinalPage from '../pages/ActividadPlFinalPage'

import LeccionSilabasInversasPage from '../pages/LeccionSilabasInversasPage'
import ActividadSilabasInversasLPage from '../pages/ActividadSilabasInversasLPage'
import ActividadSilabasInversasSPage from '../pages/ActividadSilabasInversasSPage'
import ActividadSilabasInversasNPage from '../pages/ActividadSilabasInversasNPage'

import LeccionPrPage from '../pages/LeccionPrPage'
import ActividadPrSonidosPage from '../pages/ActividadPrSonidosPage'
import ActividadPrSilabasPage from '../pages/ActividadPrSilabasPage'
import ActividadPrFinalPage from '../pages/ActividadPrFinalPage'

import UnitLessonsPage from '../pages/UnitLessonsPage'
import LessonAccessGuard from '../components/navigation/LessonAccessGuard'
import ScrollToTop from '../components/navigation/ScrollToTop'


import LeccionBlPage from '../pages/LeccionBlPage'
import ActividadBlSonidosPage from '../pages/ActividadBlSonidosPage'
import ActividadBlSilabasPage from '../pages/ActividadBlSilabasPage'
import ActividadBlFinalPage from '../pages/ActividadBlFinalPage'

import LeccionJPage from '../pages/LeccionJPage'
import ActividadJImagenesPage from '../pages/ActividadJImagenesPage'
import ActividadJSilabasPage from '../pages/ActividadJSilabasPage'
import ActividadJCompletarPage from '../pages/ActividadJCompletarPage'
import ActividadJFinalPage from '../pages/ActividadJFinalPage'

import LeccionChPage from '../pages/LeccionChPage'
import ActividadChSonidosPage from '../pages/ActividadChSonidosPage'
import ActividadChSilabasPage from '../pages/ActividadChSilabasPage'
import ActividadChCompletarPage from '../pages/ActividadChCompletarPage'
import ActividadChFinalPage from '../pages/ActividadChFinalPage'

import LeccionBrPage from '../pages/LeccionBrPage'
import ActividadBrSonidosPage from '../pages/ActividadBrSonidosPage'
import ActividadBrSilabasPage from '../pages/ActividadBrSilabasPage'
import ActividadBrFinalPage from '../pages/ActividadBrFinalPage'

import LeccionVPage from '../pages/LeccionVPage'
import ActividadVSonidosPage from '../pages/ActividadVSonidosPage'
import ActividadVSilabasPage from '../pages/ActividadVSilabasPage'
import ActividadVCompletarPage from '../pages/ActividadVCompletarPage'
import ActividadVFinalPage from '../pages/ActividadVFinalPage'
import BookLessonReading from '../components/lessons/BookLessonReading'
import BookLessonActivity from '../components/lessons/BookLessonActivity'
import Starfield from '../components/space/Starfield'
import { fLesson } from '../data/fData'
import { enieLesson } from '../data/enieData'
import { rrLesson } from '../data/rrData'
import { drLesson } from '../data/drData'
import { hLesson } from '../data/hData'
import { zLesson } from '../data/zData'
import { glLesson } from '../data/glData'
import { llLesson } from '../data/llData'
import { grLesson } from '../data/grData'
import { xLesson } from '../data/xData'
import { yLetterLesson } from '../data/yLetterData'
import { kLesson } from '../data/kData'
import { wLesson } from '../data/wData'
import { geGiLesson } from '../data/geGiData'
import { gueGuiLesson } from '../data/gueGuiData'
import { frLesson } from '../data/frData'
import { writingVocalesJuntasLesson } from '../data/writingVocalesJuntasData'
import { writingOtrasVocalesLesson } from '../data/writingOtrasVocalesData'
import { writingMpMbLesson } from '../data/writingMpMbData'
import { writingJeJiGeGiLesson } from '../data/writingJeJiGeGiData'
import { writingLlYLesson } from '../data/writingLlYData'
import { writingQcLesson } from '../data/writingQcData'
import { writingHLesson } from '../data/writingHData'
import { flLesson } from '../data/flData'
import { ceCiLesson } from '../data/ceCIData'
import AbecedarioPage, { AbecedarioActivityPage } from '../pages/AbecedarioPage'
import { alphabetGame } from '../data/abecedarioData'


import LeccionCrPage from '../pages/LeccionCrPage'
import ActividadCrSonidosPage from '../pages/ActividadCrSonidosPage'
import ActividadCrSilabasPage from '../pages/ActividadCrSilabasPage'
import ActividadCrFinalPage from '../pages/ActividadCrFinalPage'

import MemoriaJuegoPage from '../pages/MemoriaJuegoPage'
import GatoRatonPage from '../pages/GatoRatonPage'
import LeccionClPage from '../pages/LeccionClPage'
import ActividadClSonidosPage from '../pages/ActividadClSonidosPage'
import ActividadClSilabasPage from '../pages/ActividadClSilabasPage'
import ActividadClFinalPage from '../pages/ActividadClFinalPage'

import LeccionGPage from '../pages/LeccionGPage'
import ActividadGSonidosPage from '../pages/ActividadGSonidosPage'
import ActividadGSilabasPage from '../pages/ActividadGSilabasPage'
import ActividadGCompletarPage from '../pages/ActividadGCompletarPage'
import ActividadGFinalPage from '../pages/ActividadGFinalPage'

import { unit5WordPracticeConfig } from '../data/Unit5WordPracticeData'

// En Cuento (/lecciones/:id) y Actividad los planetas de las esquinas se
// encogen para no quedar detrás del encabezado ni de los botones.
function AppSky({ children }) {
  const { pathname } = useLocation()
  const isStoryOrActivity = /^\/(actividad|unidad-\d+)\//.test(pathname)
    || (/^\/lecciones\/[^/]+\/?$/.test(pathname) && !pathname.startsWith('/lecciones/unidad'))
  return <Starfield cornerScale={isStoryOrActivity ? 0.7 : 1}>{children}</Starfield>
}

function AppRouter() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppSky>
      <LessonAccessGuard>
        <Routes>
          {[fLesson, rrLesson, enieLesson, drLesson, hLesson, zLesson, llLesson, grLesson, glLesson, xLesson, yLetterLesson, kLesson, wLesson, frLesson, flLesson, geGiLesson, ceCiLesson, gueGuiLesson, writingVocalesJuntasLesson, writingOtrasVocalesLesson, writingMpMbLesson, writingJeJiGeGiLesson, writingLlYLesson, writingQcLesson, writingHLesson].flatMap((lesson) => [
            <Route key={lesson.id} path={`/lecciones/${lesson.id}`}
              element={<BookLessonReading lesson={lesson} />} />,
            ...lesson.activities.map((activity) => (
              <Route key={`${lesson.id}-${activity.id}`} path={`/actividad/${lesson.id}-${activity.id}`}
                element={<LessonAccessGuard lessonId={lesson.id}>
                  <BookLessonActivity key={`${lesson.id}-${activity.id}`} lesson={lesson} activityId={activity.id} />
                </LessonAccessGuard>} />
            )),
          ])}
          <Route path="/lecciones/abecedario" element={<AbecedarioPage />} />
          {alphabetGame.activities.map((activity) => (
            <Route key={activity.id} path={`/actividad/abecedario-${activity.id}`}
              element={<LessonAccessGuard lessonId="abecedario">
                <AbecedarioActivityPage key={activity.id} activityId={activity.id} />
              </LessonAccessGuard>} />
          ))}
          <Route path="/" element={<LoginPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/welcome" element={<WelcomePage />} />
          <Route path="/home" element={<HomePage />} />

          <Route path="/lecciones" element={<LessonsPage />} />

          <Route
            path="/lecciones/unidad/:unitId"
            element={<UnitLessonsPage />}
          />

          <Route
            path="/lecciones/vocales"
            element={<LeccionVocalesPage />}
          />
          <Route
            path="/lecciones/m"
            element={<LeccionMPage />}
          />

          <Route
            path="/actividad/m-sonidos"
            element={<ActividadMSonidosPage />}
          />

          <Route
            path="/actividad/m-silabas"
            element={<ActividadMSilabasPage />}
          />

          <Route
            path="/actividad/m-completar"
            element={<ActividadMCompletarPage />}
          />

          <Route
            path="/actividad/m-final"
            element={<ActividadMFinalPage />}
          />

          <Route
            path="/lecciones/s"
            element={<LeccionSPage />}
          />

          <Route
            path="/actividad/s-sonidos"
            element={<ActividadSSonidosPage />}
          />

          <Route
            path="/actividad/s-silabas"
            element={<ActividadSSilabasPage />}
          />

          <Route
            path="/actividad/s-completar"
            element={<ActividadSCompletarPage />}
          />

          <Route
            path="/actividad/s-final"
            element={<ActividadSFinalPage />}
          />

          <Route
            path="/lecciones/r"
            element={<LeccionRPage />}
          />

          <Route
            path="/actividad/r-silabas"
            element={<ActividadRSilabasPage />}
          />

          <Route
            path="/actividad/r-sonidos"
            element={<ActividadRSonidosPage />}
          />

          <Route
            path="/actividad/r-completar"
            element={<ActividadRCompletarPage />}
          />

          <Route
            path="/actividad/r-final"
            element={<ActividadRFinalPage />}
          />

          <Route
            path="/lecciones/t"
            element={<LeccionTPage />}
          />

          <Route
            path="/actividad/t-sonidos"
            element={<ActividadTSonidosPage />}
          />

          <Route
            path="/actividad/t-completar"
            element={<ActividadTCompletarPage />}
          />

          <Route
            path="/actividad/t-silabas"
            element={<ActividadTSilabasPage />}
          />

          <Route
            path="/actividad/t-final"
            element={<ActividadTFinalPage />}
          />



          <Route
            path="/lecciones/y-conjuncion"
            element={<LeccionYPage />}
          />

          <Route
            path="/lecciones/l"
            element={<LeccionLPage />}
          />

          <Route
            path="/actividad/l-imagenes"
            element={<ActividadLImagenesPage />}
          />

          <Route
            path="/actividad/l-silabas"
            element={<ActividadLSilabasPage />}
          />

          <Route
            path="/actividad/l-completar"
            element={<ActividadLCompletarPage />}
          />

          <Route
            path="/actividad/l-final"
            element={<ActividadLFinalPage />}
          />

          <Route
            path="/lecciones/n"
            element={<LeccionNPage />}
          />

          <Route
            path="/actividad/n-imagenes"
            element={<ActividadNImagenesPage />}
          />

          <Route
            path="/actividad/n-silabas"
            element={<ActividadNSilabasPage />}
          />

          <Route
            path="/actividad/n-completar"
            element={<ActividadNCompletarPage />}
          />

          <Route
            path="/actividad/n-final"
            element={<ActividadNFinalPage />}
          />

          <Route
            path="/lecciones/p"
            element={<LeccionPPage />}
          />

          <Route
            path="/actividad/p-sonidos"
            element={<ActividadPSonidosPage />}
          />

          <Route
            path="/actividad/p-silabas"
            element={<ActividadPSilabasPage />}
          />

          <Route
            path="/actividad/p-completar"
            element={<ActividadPCompletarPage />}
          />

          <Route
            path="/actividad/p-final"
            element={<ActividadPFinalPage />}
          />

          <Route
            path="/actividad/y-formar-parejas"
            element={<ActividadYParejasPage />}
          />

          <Route
            path="/actividad/y-unir-imagenes"
            element={<ActividadYUnirImagenesPage />}
          />

          <Route
            path="/actividad/y-final"
            element={<ActividadYFinalPage />}
          />

          <Route
            path="/actividad/palabras-practica"
            element={<PalabrasPracticaPage />}
          />

          <Route
            path="/unidad-1/palabras-practica"
            element={<PalabrasPracticaPage config={unit1WordPracticeConfig} />}
          />

          <Route
            path="/unidad-1/juguemos-palabras"
            element={<JuguemosPalabras />}
          />

          <Route
            path="/unidad-2/repaso"
            element={<RepasoUnidad2Page />}
          />
          <Route
            path="/unidad-2/subidas-resbalones"
            element={<SubidasResbalonesPage />}
          />
          <Route
            path="/unidad-3/domino-palabras"
            element={<DominoPalabrasPage />}
          />
          <Route
            path="/unidad-3/palabras-practica"
            element={<PalabrasPracticaPage config={unit3WordPracticeConfig} />}
          />
          <Route
            path="/unidad-4/palabras-practica"
            element={<PalabrasPracticaPage config={unit4WordPracticeConfig} />}
          />
          <Route
            path="/unidad-5/palabras-practica"
            element={
              <LessonAccessGuard lessonId="repaso-unidad-5">
                <PalabrasPracticaPage config={unit5WordPracticeConfig} />
              </LessonAccessGuard>
            }
          />
          <Route
            path="/lecciones/d"
            element={<LeccionDPage />}
          />

          <Route
            path="/actividad/d-imagenes"
            element={<ActividadDImagenesPage />}
          />

          <Route
            path="/actividad/d-silabas"
            element={<ActividadDSilabasPage />}
          />

          <Route
            path="/actividad/d-completar"
            element={<ActividadDCompletarPage />}
          />

          <Route
            path="/actividad/d-final"
            element={<ActividadDFinalPage />}
          />

          <Route
            path="/lecciones/c"
            element={<LeccionCPage />}
          />

          <Route
            path="/actividad/c-sonidos"
            element={<ActividadCSonidosPage />}
          />

          <Route
            path="/actividad/c-silabas"
            element={<ActividadCSilabasPage />}
          />

          <Route
            path="/actividad/c-completar"
            element={<ActividadCCompletarPage />}
          />

          <Route
            path="/actividad/c-final"
            element={<ActividadCFinalPage />}
          />

          <Route
            path="/lecciones/q"
            element={<LeccionQPage />}
          />

          <Route
            path="/actividad/q-sonidos"
            element={<ActividadQSonidosPage />}
          />

          <Route
            path="/actividad/q-silabas"
            element={<ActividadQSilabasPage />}
          />

          <Route
            path="/actividad/q-completar"
            element={<ActividadQCompletarPage />}
          />

          <Route
            path="/actividad/q-final"
            element={<ActividadQFinalPage />}
          />

          <Route
            path="/lecciones/b"
            element={<LeccionBPage />}
          />

          <Route
            path="/actividad/b-sonidos"
            element={<ActividadBSonidosPage />}
          />

          <Route
            path="/actividad/b-silabas"
            element={<ActividadBSilabasPage />}
          />

          <Route
            path="/actividad/b-completar"
            element={<ActividadBCompletarPage />}
          />

          <Route
            path="/actividad/b-final"
            element={<ActividadBFinalPage />}
          />

          <Route
            path="/lecciones/tr"
            element={<LeccionTrPage />}
          />

          <Route
            path="/actividad/tr-sonidos"
            element={<ActividadTrSonidosPage />}
          />

          <Route
            path="/actividad/tr-silabas"
            element={<ActividadTrSilabasPage />}
          />

          <Route
            path="/actividad/tr-completar"
            element={<ActividadTrCompletarPage />}
          />

          <Route
            path="/lecciones/pl"
            element={<LeccionPlPage />}
          />

          <Route
            path="/actividad/pl-sonidos"
            element={<ActividadPlSonidosPage />}
          />

          <Route
            path="/actividad/pl-silabas"
            element={<ActividadPlSilabasPage />}
          />

          <Route
            path="/actividad/pl-final"
            element={<ActividadPlFinalPage />}
          />

          <Route
            path="/lecciones/silabas-inversas"
            element={<LeccionSilabasInversasPage />}
          />

          <Route
            path="/actividad/silabas-inversas-l"
            element={<ActividadSilabasInversasLPage />}
          />

          <Route
            path="/actividad/silabas-inversas-s"
            element={<ActividadSilabasInversasSPage />}
          />

          <Route
            path="/actividad/silabas-inversas-n"
            element={<ActividadSilabasInversasNPage />}
          />


          <Route
            path="/lecciones/pr"
            element={<LeccionPrPage />}
          />
          <Route
            path="/actividad/pr-sonidos"
            element={<ActividadPrSonidosPage />}
          />
          <Route
            path="/actividad/pr-silabas"
            element={<ActividadPrSilabasPage />}
          />
          <Route
            path="/actividad/pr-final"
            element={<ActividadPrFinalPage />}
          />


          <Route
            path="/lecciones/bl"
            element={<LeccionBlPage />}
          />

          <Route
            path="/actividad/bl-sonidos"
            element={<ActividadBlSonidosPage />}
          />
          <Route
            path="/actividad/bl-silabas"
            element={<ActividadBlSilabasPage />}
          />

          <Route
            path="/actividad/bl-final"
            element={<ActividadBlFinalPage />}
          />

          <Route
            path="/lecciones/j"
            element={<LeccionJPage />}
          />

          <Route
            path="/actividad/j-imagenes"
            element={<ActividadJImagenesPage />}
          />

          <Route
            path="/actividad/j-silabas"
            element={<ActividadJSilabasPage />}
          />

          <Route
            path="/actividad/j-completar"
            element={<ActividadJCompletarPage />}
          />

          <Route
            path="/actividad/j-final"
            element={<ActividadJFinalPage />}
          />

          <Route
            path="/lecciones/ch"
            element={<LeccionChPage />}
          />

          <Route
            path="/actividad/ch-sonidos"
            element={<ActividadChSonidosPage />}
          />

          <Route
            path="/actividad/ch-silabas"
            element={<ActividadChSilabasPage />}
          />

          <Route
            path="/actividad/ch-completar"
            element={<ActividadChCompletarPage />}
          />

          <Route
            path="/actividad/ch-final"
            element={<ActividadChFinalPage />}
          />

          <Route
            path="/lecciones/br"
            element={<LeccionBrPage />}
          />

          <Route
            path="/actividad/br-sonidos"
            element={<ActividadBrSonidosPage />}
          />

          <Route
            path="/actividad/br-silabas"
            element={<ActividadBrSilabasPage />}
          />

          <Route
            path="/actividad/br-final"
            element={<ActividadBrFinalPage />}
          />

          <Route
            path="/lecciones/v"
            element={<LeccionVPage />}
          />

          <Route
            path="/actividad/v-sonidos"
            element={<ActividadVSonidosPage />}
          />

          <Route
            path="/actividad/v-silabas"
            element={<ActividadVSilabasPage />}
          />

          <Route
            path="/actividad/v-completar"
            element={<ActividadVCompletarPage />}
          />

          <Route
            path="/actividad/v-final"
            element={<ActividadVFinalPage />}
          />

          <Route
            path="/lecciones/cr"
            element={<LeccionCrPage />}
          />

          <Route
            path="/actividad/cr-sonidos"
            element={<ActividadCrSonidosPage />}
          />

          <Route
            path="/actividad/cr-silabas"
            element={<ActividadCrSilabasPage />}
          />

          <Route
            path="/actividad/cr-final"
            element={<ActividadCrFinalPage />}
          />

          <Route
            path="/lecciones/juego-memoria"
            element={<MemoriaJuegoPage />}
          />
          <Route
            path="/lecciones/gato-raton"
            element={<GatoRatonPage />}
          />
          <Route
            path="/lecciones/cl"
            element={<LeccionClPage />}
          />
          <Route
            path="/lecciones/cl"
            element={<LeccionClPage />}
          />

          <Route
            path="/actividad/cl-sonidos"
            element={<ActividadClSonidosPage />}
          />

          <Route
            path="/actividad/cl-silabas"
            element={<ActividadClSilabasPage />}
          />

          <Route
            path="/actividad/cl-final"
            element={<ActividadClFinalPage />}
          />


          <Route
            path="/lecciones/g"
            element={<LeccionGPage />}
          />
          <Route
            path="/actividad/g-sonidos"
            element={<ActividadGSonidosPage />}
          />
          <Route
            path="/actividad/g-silabas"
            element={<ActividadGSilabasPage />}
          />
          <Route
            path="/actividad/g-completar"
            element={<ActividadGCompletarPage />}
          />
          <Route
            path="/actividad/g-final"
            element={<ActividadGFinalPage />}
          />

          <Route
            path="/lecciones/:lessonId"
            element={<LessonDetailPage />}
          />

          <Route
            path="/actividad/vocales-inicial"
            element={<ActividadVocalesPage />}
          />

          <Route
            path="/actividad/:activityId"
            element={<ActivityPage />}
          />

          <Route path="/progreso" element={<ProgressPage />} />
          <Route path="/sellos" element={<StampAlbumPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </LessonAccessGuard>
      </AppSky>
    </BrowserRouter>
  )
}

export default AppRouter
