import test from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { geGiLesson as lesson } from '../src/data/geGiData.js'
import { ceCiLesson } from '../src/data/ceCIData.js'

test('ge-gi connects supplied MP3 instructions and its replacement sound', () => {
  const folder = new URL('../public/audio/lecciones/ge-gi/', import.meta.url)
  const files = readdirSync(folder)
  const enabled = new Set()
  const missing = new Set()
  function visit(value) {
    if (!value || typeof value !== 'object') return
    if (value.src) {
      if (!value.available) missing.add(value.src)
      else {
        const filename = value.src.split('/').pop()
        const recording = new URL('../public' + value.src, import.meta.url)
        assert.ok(readdirSync(new URL('.', recording)).includes(filename), value.src)
        const bytes = readFileSync(recording)
        assert.ok(bytes.subarray(0, 3).toString() === 'ID3' || (bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0), filename)
        enabled.add(filename)
      }
    }
    Object.values(value).forEach(visit)
  }
  visit(lesson)
  assert.ok(enabled.size >= 50)
  assert.ok(files.length > 0)
  assert.equal(missing.size, 0)
  assert.ok(!missing.has('/audio/lecciones/ge-gi/sonido-ge-gi.mp3'))
  assert.equal([...missing].filter(src => src.includes('/instruccion-')).length, 0)
})

test('Celia uses its word recording while the ce-ci story retains its separate recording', () => {
  const exercise = ceCiLesson.activities[1].exercises.find(e => e.id === 'palabras-relato')
  const celia = exercise.options.find(o => o.label === 'Celia')
  assert.equal(celia.audio.src, '/audio/lecciones/ce-ci/Celia.mp3')
  assert.equal(celia.audio.available, true)
  assert.notEqual(celia.audio.src, ceCiLesson.reading.audio.src)
})
