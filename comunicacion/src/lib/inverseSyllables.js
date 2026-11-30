export const INVERSE_SYLLABLE_PARTS = ['l', 's', 'n']

// Se normalizan las vocales acentuadas, conservando la ñ como letra distinta de n.
export function hasInverseSyllable(word, letter) {
  if (!INVERSE_SYLLABLE_PARTS.includes(letter)) return false
  const normalized = word.toLocaleLowerCase('es').normalize('NFD').replace(/[\u0301\u0308]/g, '').normalize('NFC')
  return new RegExp(`[aeiou]${letter}`, 'u').test(normalized)
}

export function getCompletedInverseParts(records) {
  return INVERSE_SYLLABLE_PARTS.filter((part) => records.some((record) =>
    record.actividad === 'leccion-completada' && record.correcto &&
    record.detalle?.leccionId === 'silabas-inversas' && record.detalle.parte === part,
  ))
}

export function allInversePartsCompleted(completedParts) {
  return INVERSE_SYLLABLE_PARTS.every((part) => completedParts.includes(part))
}

export function nextInversePart(part, completedParts) {
  const index = INVERSE_SYLLABLE_PARTS.indexOf(part)
  return [...INVERSE_SYLLABLE_PARTS.slice(index + 1), ...INVERSE_SYLLABLE_PARTS.slice(0, index + 1)]
    .find((item) => !completedParts.includes(item)) ?? null
}
