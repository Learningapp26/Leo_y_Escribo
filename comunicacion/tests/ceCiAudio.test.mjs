import test from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { ceCiLesson as lesson } from '../src/data/ceCIData.js'

test('ce-ci enables supplied recordings with exact case-sensitive MP3 filenames', () => {
  const folder = new URL('../public/audio/lecciones/ce-ci/', import.meta.url)
  const files = readdirSync(folder)
  let enabled = 0
  function visit(value) {
    if (!value || typeof value !== 'object') return
    if (value.src && value.available) {
      enabled++
      assert.ok(value.src.startsWith('/audio/lecciones/ce-ci/'))
      const filename = value.src.split('/').pop()
      assert.ok(files.includes(filename), value.src)
      const bytes = readFileSync(new URL(filename, folder))
      assert.ok(bytes.subarray(0, 3).toString() === 'ID3' || (bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0), filename)
    }
    Object.values(value).forEach(visit)
  }
  visit(lesson)
  assert.ok(enabled > 50)
})

test('Celia word and story have separate routes and spelling aliases preserve labels', () => {
  const exercise = lesson.activities[1].exercises.find(e => e.id === 'palabras-relato')
  const name = exercise.options.find(o => o.label === 'Celia')
  assert.notEqual(name.audio.src, lesson.reading.audio.src)
  assert.equal(exercise.prompt.audio.src, lesson.reading.audio.src)
  const syllables = lesson.activities[0].exercises[0].items
  assert.deepEqual(syllables.map(s => s.label), ['ce', 'ci'])
  assert.ok(syllables.every(s => s.audio.available))
  const sentence = lesson.activities[2].exercises.find(e => e.id === 'completar-pecera')
  assert.equal(sentence.sentenceCompletion.audio.src, '/audio/lecciones/ce-ci/Hay muchos peces en la pecera.mp3')
})
