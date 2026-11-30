import assert from 'node:assert/strict'
import test from 'node:test'
import {
  allInversePartsCompleted,
  getCompletedInverseParts,
  hasInverseSyllable,
  nextInversePart,
} from './inverseSyllables.js'
import { inverseSyllableActivities, siSReadingWords } from '../data/silabasInversasData.js'

test('inverse-syllable detection includes días and años and preserves ñ', () => {
  for (const word of ['días', 'años', 'seis', 'Estela', 'ustedes']) assert.equal(hasInverseSyllable(word, 's'), true, word)
  for (const word of ['niña', 'niño', 'mar', 'barco']) assert.equal(hasInverseSyllable(word, 's'), false, word)
  assert.equal(hasInverseSyllable('niño', 'n'), false)
  assert.equal(hasInverseSyllable('indígena', 'n'), true)
  assert.equal(hasInverseSyllable('él', 'l'), true)
  for (const word of ['días', 'años']) assert.equal(siSReadingWords.find((item) => item.word === word).hasSound, true)
})

test('only successful completion of all three different parts earns the lesson stamp', () => {
  const record = (parte, correcto = true, leccionId = 'silabas-inversas') => ({ actividad: 'leccion-completada', correcto, detalle: { leccionId, parte } })
  const records = [record(), record('l'), record('l'), record('s', false), record('n', true, 'otra-leccion')]
  const partial = getCompletedInverseParts(records)
  assert.deepEqual(partial, ['l'])
  assert.equal(allInversePartsCompleted(partial), false)
  assert.equal(nextInversePart('l', partial), 's')
  records.push(record('s'), record('n'))
  const complete = getCompletedInverseParts(records)
  assert.deepEqual(complete, ['l', 's', 'n'])
  assert.equal(allInversePartsCompleted(complete), true)
  assert.equal(nextInversePart('n', complete), null)
})

test('direct entry to the last activity still points to an unfinished part', () => {
  assert.equal(nextInversePart('n', ['n']), 'l')
  assert.equal(nextInversePart('s', ['s', 'n']), 'l')
  assert.equal(allInversePartsCompleted([]), false)
})

test('examples, reminders, reading instructions and final naming have explicit audio paths', () => {
  for (const [part, config] of Object.entries(inverseSyllableActivities)) {
    for (const item of config.examples) {
      assert.ok(item.word)
      assert.match(item.audio, new RegExp(`^/audio/silabas-inversas/${part}/[^/]+\\.mp3$`))
    }
    for (const path of [config.exampleInstructionAudio, config.reminderAudio, config.completionAudio,
      config.reading.instructionAudio, config.reading.selectionInstructionAudio]) {
      assert.match(path, new RegExp(`^/audio/silabas-inversas/${part}/[^/]+\\.mp3$`))
    }
    assert.ok(config.readingWords.some((item) => item.hasSound))
  }
  assert.match(inverseSyllableActivities.n.namingInstructionAudio, /\/n\/instruccion-nombrar\.mp3$/)
})
