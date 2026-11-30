import LessonAudioButton from '../common/LessonAudioButton'
import '../../styles/syllable-reading.css'

const recording = (audio) => typeof audio === 'string'
  ? { src: audio, available: Boolean(audio) }
  : audio ?? { available: false }

function HighlightedWordReading({ word, highlighted, rest, wordAudio, syllableAudio }) {
  return (
    <div className="syllable-reading highlighted-word-reading">
      <p className="text-word" aria-label={word}>
        <strong className="syllable-reading__highlight">{highlighted}</strong>{rest}
      </p>
      <div className="selection-options">
        <LessonAudioButton audio={recording(syllableAudio)}>Escuchar sílaba</LessonAudioButton>
        <LessonAudioButton audio={recording(wordAudio)}>Escuchar palabra completa</LessonAudioButton>
      </div>
    </div>
  )
}

export default HighlightedWordReading
