import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { unit5PracticeGroups } from '../src/data/Unit5WordPracticeData.js'
import { unit5PracticeAudio } from '../src/data/unit5PracticeAudio.js'

test('every Unit 5 practice word has an existing exact-case MP3 recording', () => {
  const unique = new Set()
  for (const group of unit5PracticeGroups) for (const word of group.words) {
    unique.add(word.word)
    assert.equal(word.audio, unit5PracticeAudio[word.word])
    assert.ok(word.audio, word.word)
    const url = new URL(`../public${word.audio}`, import.meta.url)
    assert.ok(existsSync(url), word.audio)
    const filename = decodeURIComponent(url.pathname.split('/').pop())
    assert.ok(readdirSync(new URL('.', url)).includes(filename), word.audio)
    const bytes = readFileSync(url)
    assert.ok(bytes.subarray(0, 3).toString() === 'ID3' || (bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0), word.audio)
  }
  assert.equal(unique.size, 139)
})

test('confirmed gr and dr instruction recordings match their group prompts', () => {
  for (const [id, filename] of [['gr', 'Ins005.mp3'], ['dr', 'Ins010.mp3']]) {
    const group = unit5PracticeGroups.find(g => g.lessonId === id)
    assert.ok(group.instructionAudios.buscar.src.endsWith('/' + filename))
    assert.equal(group.instructionAudios.buscar.text, group.find.prompt)
    assert.equal(group.instructionAudios.buscar.available, true)
  }
})
