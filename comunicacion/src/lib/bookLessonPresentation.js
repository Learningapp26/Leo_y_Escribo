// Presentation defaults for the book-based lessons in units 4 and 5.
export function usesStandardBookDesign(lesson) {
  return [4, 5].includes(lesson.unitId)
}

export function getBookActivityParts(activity, lesson) {
  if (activity.parts) return activity.parts
  if (!usesStandardBookDesign(lesson)) return undefined

  const parts = []
  let previousKey
  for (const exercise of activity.exercises) {
    const key = JSON.stringify([exercise.type, exercise.instruction.text])
    if (key === previousKey) {
      parts.at(-1).exerciseIds.push(exercise.id)
    } else {
      parts.push({ exerciseIds: [exercise.id] })
    }
    previousKey = key
  }
  return parts
}

// Sort only a vowel family (rra/rre/rri/rro/rru, etc.). Keep the source
// indices: answersByIndex and individual audio must still refer to the data.
export function getSyllableDisplayOptions(options) {
  const entries = options.map((option, index) => ({ option, index }))
  const family = options.map((option) => option.audio?.category === 'Sílabas'
    ? option.label.toLocaleLowerCase('es').match(/^(.+)([aeiou])$/)
    : null)
  if (family.length < 2 || family.some((match) => !match)
    || !family.every((match) => match[1] === family[0][1])
    || new Set(family.map((match) => match[2])).size !== family.length) return entries

  return entries.sort((a, b) => 'aeiou'.indexOf(family[a.index][2]) - 'aeiou'.indexOf(family[b.index][2]))
}
