import LessonAudioButton from '../common/LessonAudioButton'

// Reutiliza el personaje, la burbuja y el audio de las instrucciones de lección.
function LessonInstruction({ audio, audioLabel = 'Escuchar instrucción', children }) {
  const recording = typeof audio === 'string'
    ? { src: audio, available: Boolean(audio) }
    : audio ?? { available: false }

  return (
    <div className="selection-instructions">
      <p className="text-instruction">{children}</p>
      <LessonAudioButton audio={recording}>{audioLabel}</LessonAudioButton>
    </div>
  )
}

export default LessonInstruction
