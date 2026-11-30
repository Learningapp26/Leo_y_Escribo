import LessonAudioButton from '../common/LessonAudioButton'
import BookLessonImage from './BookLessonImage'
import '../../styles/tongue-twister.css'

function TongueTwisterCard({ lines, text, label, image, imageAlt = 'Ilustración del trabalenguas', audio, layout = 'stacked' }) {
  const content = lines ?? text ?? label ?? ''
  const verses = (Array.isArray(content) ? content : [content]).flatMap((line) => line.split('\n'))
  const recording = typeof audio === 'string'
    ? { src: audio, available: Boolean(audio) }
    : audio ?? { available: false }

  return (
    <article className={`tongue-twister-card tongue-twister-card--${layout}${image ? '' : ' tongue-twister-card--text-only'}`}>
      <div className="tongue-twister-card__body">
        <div className="tongue-twister-card__verses">
          {verses.map((line, index) => <p className="tongue-twister-card__line" key={index}>{line || '\u00a0'}</p>)}
        </div>
        <LessonAudioButton audio={recording}>Escuchar trabalenguas</LessonAudioButton>
      </div>
      {image && <BookLessonImage key={image} src={image} alt={imageAlt} className="tongue-twister-card__image" hideLabel />}
    </article>
  )
}

export default TongueTwisterCard
