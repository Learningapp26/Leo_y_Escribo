import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { sharedInstructionSources, sharedInstructionTracks, findSharedInstruction } from '../src/data/sharedInstructionAudio.js'
import { playAudio, stopAudio } from '../src/lib/audioPlayer.js'
import { flLesson } from '../src/data/flData.js'

test('shared instructions have one playable canonical file for every destination', () => {
  assert.equal(sharedInstructionTracks.length, 27)
  assert.equal(new Set(sharedInstructionTracks.map(t => t.src)).size, 27)
  for (const track of sharedInstructionTracks) {
    const bytes = readFileSync(new URL('../public' + track.src, import.meta.url))
    assert.ok(bytes.subarray(0,3).toString() === 'ID3' || (bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0))
    assert.ok(Object.values(sharedInstructionSources).includes(track.src))
  }
  assert.equal(findSharedInstruction('¿Cuál es la palabra más corta?').src, '/audio/instrucciones/INS-002.mp3')
})
test('legacy string paths play the same canonical shared recording', () => {
  const original = globalThis.Audio
  const sources = []
  globalThis.Audio = class {
    constructor(src) { sources.push(src) }
    addEventListener() {}
    play() { return Promise.resolve() }
    pause() {}
  }
  try {
    playAudio('/audio/lecciones/t/instruccion-formar-oraciones-t.mp3')
    assert.equal(sources[0], '/audio/instrucciones/INS-181.mp3')
  } finally { stopAudio(); globalThis.Audio = original }
})
test('the uploaded Fl letter recording enables the syllable presentation button', () => {
  const exercise = flLesson.activities.flatMap(a => a.exercises).find(e => e.id === 'silabas-fl')
  assert.equal(exercise.letterAudio.available, true)
  assert.equal(exercise.letterAudio.src, '/audio/lecciones/fl/letra-fl.mp3')
})
