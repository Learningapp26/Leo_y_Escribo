import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import test from 'node:test'
import * as lesson from './qData.js'

test('ambiguous Q sentences include a real image identifying the expected answer', () => {
  for (const id of ['quique-raqueta', 'queli-queso', 'queta-quiletes']) {
    const sentence = lesson.qSentenceExercises.find((item) => item.id === id)
    const answer = sentence.options.find((item) => item.name === sentence.answer)
    assert.equal(sentence.image, answer.image)
    assert.ok(sentence.imageAlt)
    assert.ok(existsSync(new URL(`../../public${sentence.image}`, import.meta.url)))
  }
})

test('activity recordings point to available files; missing recordings stay pending', () => {
  const inspect = (value) => {
    if (Array.isArray(value)) value.forEach(inspect)
    else if (value && typeof value === 'object') Object.values(value).forEach(inspect)
    else if (typeof value === 'string' && value.startsWith('/audio/')) {
      assert.ok(existsSync(new URL(`../../public${value}`, import.meta.url)), value)
    }
  }
  for (const [name, value] of Object.entries(lesson)) {
    // La lectura y el orden de escenas no forman parte de esta corrección.
    if (!['qReading', 'qOrderInstructionAudio'].includes(name)) inspect(value)
  }
})

test('Q word-building and sentence choices retain valid, unique answers', () => {
  for (const item of lesson.qJoinExercises) {
    assert.equal(item.firstSyllable + item.answer, item.word)
    assert.equal(item.options.filter((option) => option === item.answer).length, 1)
  }
  for (const item of lesson.qSentenceExercises) {
    assert.equal(item.options.filter((option) => option.name === item.answer).length, 1)
    assert.ok(item.sentence.includes('___'))
  }
})
