import assert from 'node:assert/strict'
import test from 'node:test'
import * as lesson from './dActivities.js'
import { dComprehensionQuestions } from './dLectura.js'

test('word building uses the four book words with distinct choices in both columns', () => {
  assert.deepEqual(lesson.dSyllableJoin.map((item) => item.word), ['dime', 'dona', 'dama', 'todo'])
  for (const item of lesson.dSyllableJoin) {
    assert.equal(item.first.syllable + item.second.syllable, item.word)
    assert.equal(item.wordAudio, `/audio/lecciones/d/${item.word}.mp3`)
  }
  const ids = lesson.dSyllableJoin.flatMap((item) => [item.first.id, item.second.id])
  assert.equal(new Set(ids).size, ids.length)
})

test('instructions and new reading audios have final filenames ready for recordings', () => {
  const paths = [
    lesson.dActivitiesInstructionAudio,
    lesson.dSoundIntro.instructionAudio,
    lesson.dSelectionInstructionAudio,
    lesson.dSyllableHearingInstructionAudio,
    lesson.dPairInstructionAudio,
    lesson.dLetterPresentation.instructionAudio,
    lesson.dSyllableSearchInstructionAudio,
    lesson.dSyllableCountInstructionAudio,
    lesson.dSyllableAssociationInstructionAudio,
    lesson.dCompletionInstructionAudio,
    lesson.dJoinInstructionAudio,
    lesson.dPracticeInstructionAudio,
    lesson.dProperNounReminderAudio,
    lesson.dSentenceInstructionAudio,
    lesson.dWordImageMatchInstructionAudio,
    lesson.dFinalCongratulationsAudio,
    ...lesson.dSyllableCountWords.map((item) => item.syllableAudio),
    ...lesson.dSentenceCompletion.map((item) => item.sentenceAudio),
  ]
  for (const path of paths) assert.match(path, /^\/audio\/lecciones\/d\/[^/]+\.mp3$/)
  assert.equal(new Set(paths).size, paths.length)
})

test('comprehension is oral and pair matching always has two different cards per sound', () => {
  assert.equal(dComprehensionQuestions.length, 4)
  assert.ok(dComprehensionQuestions.every((question) => typeof question === 'string'))
  const groups = Map.groupBy(lesson.dSoundPairMatching, (item) => item.pairId)
  for (const cards of groups.values()) {
    assert.equal(cards.length, 2)
    assert.notEqual(cards[0].id, cards[1].id)
    for (const card of cards) {
      assert.match(card.image, /^\/images\/lecciones\/d\/[^/]+\.png$/)
      assert.match(card.audio, /^\/audio\/lecciones\/d\/[^/]+\.mp3$/)
    }
  }
})
