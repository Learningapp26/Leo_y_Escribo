import Card from '../common/Card'
import LessonAudioButton from '../common/LessonAudioButton'
import BookLessonImage from './BookLessonImage'
import '../../styles/tongue-twister.css'

function TongueTwisterCard({ lines, text, image, imageAlt = 'Ilustración del trabalenguas', audio }) {
  const verses = lines ?? (Array.isArray(text) ? text : [text])
  const recording = typeof audio === 'string' ? { src: audio, available: Boolean(audio) } : audio ?? { available: false }

  return (
    <Card className="tongue-twister-card">
      {image && <BookLessonImage key={image} src={image} alt={imageAlt} className="tongue-twister-card__image" hideLabel />}
      <div className="tongue-twister-card__verses">
        {verses.map((line, index) => <p className="tongue-twister-card__line" key={index}>{line}</p>)}
      </div>
      <LessonAudioButton audio={recording} size="large">Escuchar trabalenguas</LessonAudioButton>
    </Card>
  )
}

export default TongueTwisterCard
