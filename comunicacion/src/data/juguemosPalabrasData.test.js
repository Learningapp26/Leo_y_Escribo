import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import test from 'node:test'
import {
  createJuguemosRounds,
  JUGUEMOS_PICTURE_WORDS,
  JUGUEMOS_READING_WORDS,
} from './juguemosPalabrasData.js'

test('review pictures exist in U1 lesson folders and reading uses the same known words', () => {
  const ids = JUGUEMOS_PICTURE_WORDS.map((item) => item.id)
  assert.equal(new Set(ids).size, ids.length)
  assert.ok(ids.includes('mono'))
  for (const item of JUGUEMOS_PICTURE_WORDS) {
    assert.match(item.image, /^\/images\/lecciones\/(m|l|s|r|p|t|n)\//)
    assert.ok(existsSync(new URL(`../../public${item.image}`, import.meta.url)), item.image)
    assert.ok(item.word && item.imageAlt)
  }
  assert.deepEqual(JUGUEMOS_READING_WORDS, JUGUEMOS_PICTURE_WORDS.map((item) => item.word))
})

test('both stages have distinct targets and exactly one correct option per round', () => {
  for (let run = 0; run < 20; run++) {
    for (const items of [JUGUEMOS_PICTURE_WORDS, JUGUEMOS_READING_WORDS]) {
      const key = (item) => typeof item === 'string' ? item : item.id
      const rounds = createJuguemosRounds(items)
      assert.equal(rounds.length, 5)
      assert.equal(new Set(rounds.map((round) => key(round.target))).size, 5)
      for (const round of rounds) {
        const options = round.options.map(key)
        assert.equal(options.length, 6)
        assert.equal(new Set(options).size, 6)
        assert.equal(options.filter((id) => id === key(round.target)).length, 1)
      }
    }
  }
})
