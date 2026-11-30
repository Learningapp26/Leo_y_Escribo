import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { projectReusedAudio } from '../src/data/reusedLessonAudio.js'
import { nLetterPresentation, nSyllableWords } from '../src/data/nData.js'
import { rReadWords } from '../src/data/rLessonData.js'
import { enieLesson } from '../src/data/enieData.js'
import { resolveSharedAudio } from '../src/data/sharedInstructionAudio.js'

test('project reuse preserves playable MP3 bytes from the source recording', () => {
  assert.ok(Object.keys(projectReusedAudio).length > 200)
  for (const [target, source] of Object.entries(projectReusedAudio)) {
    const bytes = readFileSync(new URL('../public' + resolveSharedAudio(target), import.meta.url))
    if (resolveSharedAudio(target) === target && resolveSharedAudio(source) === source) {
      assert.ok(bytes.equals(readFileSync(new URL('../public' + source, import.meta.url))), target)
    }
    assert.ok(bytes.subarray(0, 3).toString() === 'ID3' || (bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0), target)
  }
})
test('empty syllable controls are connected without substituting syllables for complete words', () => {
  assert.ok(nLetterPresentation.combinations.find(s => s.syllable === 'na').audio)
  assert.ok(nSyllableWords.find(w => w.word === 'nena').syllableAudio)
  assert.equal(nSyllableWords.find(w => w.word === 'nena').wordAudio, null)
  for (const word of ['repisa', 'rulo']) {
    const item = rReadWords.find(s => s.word === word)
    assert.ok(item.wordAudio.endsWith(`/${word}.mp3`))
    assert.notEqual(item.wordAudio, item.syllableAudio)
  }
})
test('shared correct-answer feedback is enabled in enie', () => {
  assert.equal(enieLesson.feedback.correct.available, true)
  assert.ok(projectReusedAudio[enieLesson.feedback.correct.src])
})
