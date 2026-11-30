import test from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { wLesson as lesson } from '../src/data/wData.js'

test('enabled W recordings use exact case-sensitive MP3 filenames', () => {
  const folder = new URL('../public/audio/lecciones/w/', import.meta.url)
  const files = readdirSync(folder)
  const enabled = new Set()
  function visit(value) {
    if (!value || typeof value !== 'object') return
    if (value.src && value.available) {
      const filename = value.src.split('/').pop()
      const recording = new URL('../public' + value.src, import.meta.url)
      assert.ok(readdirSync(new URL('.', recording)).includes(filename), filename)
      const bytes = readFileSync(recording)
      assert.ok(bytes.subarray(0, 3).toString() === 'ID3' || (bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0), filename)
      enabled.add(filename)
    }
    Object.values(value).forEach(visit)
  }
  visit(lesson)
  assert.ok(files.length > 0)
  assert.ok(enabled.size >= 31)
})

test('waffle and wafle retain distinct written options but share their recording', () => {
  const items = []
  function visit(value) {
    if (!value || typeof value !== 'object') return
    if (['waffle', 'wafle'].includes(value.label)) items.push(value)
    Object.values(value).forEach(visit)
  }
  visit(lesson)
  assert.equal(new Set(items.map(i => i.label)).size, 2)
  assert.ok(items.every(i => i.audio.src === '/audio/lecciones/w/Waffle.mp3' && i.audio.available))
})
