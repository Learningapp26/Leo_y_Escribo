import test from 'node:test'
import assert from 'node:assert/strict'
import { alphabetEntries } from '../src/data/abecedarioData.js'
import { gueGuiLesson } from '../src/data/gueGuiData.js'
import { wLesson } from '../src/data/wData.js'
import { frLesson } from '../src/data/frData.js'
import { projectReusedAudio } from '../src/data/reusedLessonAudio.js'

test('alphabet clue recordings retain their instructions instead of masquerading as isolated sounds', () => {
  for (const letter of ['b', 'c', 'd', 'f']) {
    const entry = alphabetEntries.find(e => e.id === letter)
    assert.match(entry.soundAudio.text, /Encuentra la primera letra/)
    assert.equal(entry.soundAudio.available, true)
    assert.ok(!Object.values(projectReusedAudio).includes(entry.soundAudio.src))
  }
  const e = alphabetEntries.find(e => e.id === 'e')
  assert.equal(e.soundAudio.text, 'e')
  assert.equal(e.soundInstructionAudio.available, true)
  assert.match(e.soundInstructionAudio.text, /elote/)
})
test('new recordings cover ordinary gue/gui, pronounced güe/güi and previously unconnected buttons', () => {
  const exercises = gueGuiLesson.activities.flatMap(a => a.exercises)
  for (const id of ['silabas-conocidas', 'dieresis']) {
    const exercise = exercises.find(e => e.id === id)
    assert.ok(exercise.items.every(item => item.audio.available))
  }
  assert.equal(exercises.find(e => e.id === 'dieresis').letterAudio.available, true)
  assert.equal(wLesson.activities.flatMap(a => a.exercises).find(e => e.id === 'letra-y-silabas').letterAudio.available, true)
  assert.equal(frLesson.activities[0].exercises[0].listeningInstructionAudio.available, true)
})
