import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { unit6ReusedAudio } from '../src/data/unit6ReusedAudio.js'
import { alphabetEntries, createAlphabetLesson } from '../src/data/abecedarioData.js'

const bytes = src => readFileSync(new URL('../public' + src, import.meta.url))
test('reused Unit 6 recordings preserve the original bytes', () => {
  assert.ok(Object.keys(unit6ReusedAudio).length >= 47)
  for (const [target, source] of Object.entries(unit6ReusedAudio)) assert.deepEqual(bytes(target), bytes(source), target)
})
test('alphabet vowels reuse their recorded names and sounds, retaining teacher guidance', () => {
  for (const vowel of 'aeiou') {
    const entry = alphabetEntries.find(e => e.letter === vowel)
    for (const audio of [entry.letterAudio, entry.soundAudio]) {
      assert.equal(audio.available, true)
      assert.equal(audio.text, vowel)
      assert.match(unit6ReusedAudio[audio.src], /vocales\/[AEIOU]\.mp3$/)
    }
    assert.match(entry.soundInstruction, /Encuentra la primera letra/)
  }
  const lesson = createAlphabetLesson(() => .5)
  assert.ok(lesson.activities[1].exercises.filter(e => e.type === 'select').every(e => e.teacherPrompt))
})
