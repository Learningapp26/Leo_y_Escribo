import test from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { glLesson as lesson } from '../src/data/glData.js'

test('gl recordings use exact existing MP3 filenames and missing recordings stay disabled', () => {
  const folder = new URL('../public/audio/lecciones/gl/', import.meta.url)
  const files = readdirSync(folder)
  const enabled = new Set()
  function visit(value) {
    if (!value || typeof value !== 'object') return
    if (value.src) {
      const filename = value.src.split('/').pop()
      assert.ok(value.src.startsWith('/audio/lecciones/gl/'))
      assert.equal(value.available, files.includes(filename), filename)
      if (value.available) {
        const bytes = readFileSync(new URL(filename, folder))
        assert.ok(bytes.subarray(0, 3).toString() === 'ID3' || (bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0), filename)
        enabled.add(filename)
      }
    }
    Object.values(value).forEach(visit)
  }
  visit(lesson)
  assert.equal(enabled.size, 56)
  assert.ok(lesson.reading.audio.src.endsWith('/El globo azul.mp3'))
})

test('confirmed glifo and listening instruction recordings are assigned to their matching controls', () => {
  const sounds = lesson.activities[0].exercises[0]
  assert.equal(sounds.listeningInstructionAudio.src, '/audio/lecciones/gl/Instruccion palabras gl.mp3')
  assert.equal(sounds.listeningInstructionAudio.available, true)
  const example = lesson.activities[2].exercises.find(exercise => exercise.id === 'ejemplo-glifo')
  assert.equal(example.items[0].audio.src, '/audio/lecciones/gl/Ejemplogliflo.mp3')
  assert.equal(example.items[0].audio.available, true)
  assert.equal(example.instruction.available, false)
})
