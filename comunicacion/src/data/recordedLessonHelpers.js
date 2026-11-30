import { reusedLessonAudio } from './reusedLessonAudio.js'
import { isSharedAudio, isSuppliedAudio, resolveSharedAudio } from './sharedInstructionAudio.js'

// Enable only supplied recordings, preserving case and intentional filename aliases.
export function connectLessonRecordings(lesson, filenames, aliases = {}) {
  const files = new Map(filenames.map(file => [file.toLowerCase(), file]))
  const visit = value => {
    if (!value || typeof value !== 'object') return
    if (value.src) {
      const expected = value.src.split('/').pop().toLowerCase()
      const filename = files.get((aliases[expected] ?? expected).toLowerCase())
      value.available = Boolean(filename || reusedLessonAudio[value.src] || isSharedAudio(value.src)
        || isSuppliedAudio(value.src) || resolveSharedAudio(value.src) !== value.src)
      if (filename) value.src = `/audio/lecciones/${lesson.id}/${filename}`
      value.src = resolveSharedAudio(value.src)
    }
    Object.values(value).forEach(visit)
  }
  visit(lesson)
  return lesson
}
