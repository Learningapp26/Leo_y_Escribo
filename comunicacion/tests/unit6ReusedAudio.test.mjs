import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { unit6ReusedAudio } from '../src/data/unit6ReusedAudio.js'
import { alphabetEntries, createAlphabetLesson } from '../src/data/abecedarioData.js'
import { resolveSharedAudio } from '../src/data/sharedInstructionAudio.js'

const bytes = src => readFileSync(new URL('../public' + resolveSharedAudio(src), import.meta.url))
test('reused Unit 6 recordings preserve the original bytes', () => {
  assert.ok(Object.keys(unit6ReusedAudio).length >= 47)
  for (const [target, source] of Object.entries(unit6ReusedAudio)) {
    const recording = bytes(target)
    if (resolveSharedAudio(target) === target && resolveSharedAudio(source) === source) assert.ok(recording.equals(bytes(source)), target)
    assert.ok(recording.subarray(0, 3).toString() === 'ID3' || (recording[0] === 0xff && (recording[1] & 0xe0) === 0xe0), target)
  }
})
test('alphabet vowels use recorded vowels or supplied letter takes, retaining teacher guidance', () => {
  for (const vowel of 'aeiou') {
    const entry = alphabetEntries.find(e => e.letter === vowel)
    for (const audio of [entry.letterAudio, entry.soundAudio]) {
      assert.equal(audio.available, true)
      assert.equal(audio.text, vowel)
      assert.match(resolveSharedAudio(unit6ReusedAudio[audio.src] ?? audio.src), /(?:vocales\/[AEIOU]|abecedario\/letra-[aeiou]-recibido)\.mp3$/)
    }
    assert.match(entry.soundInstruction, /Encuentra la primera letra/)
  }
  const lesson = createAlphabetLesson(() => .5)
  assert.ok(lesson.activities[1].exercises.filter(e => e.type === 'select').every(e => e.teacherPrompt))
})
