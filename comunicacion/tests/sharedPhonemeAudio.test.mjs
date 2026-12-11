import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { alphabetEntries } from '../src/data/abecedarioData.js'
import { resolveSharedAudio } from '../src/data/sharedInstructionAudio.js'
test('K and Q share the isolated sound without replacing the contextual C instruction',()=>{
 const entry=letter=>alphabetEntries.find(e=>e.id===letter)
 const pure=resolveSharedAudio('/audio/lecciones/q/sonido-q.mp3')
 assert.equal(entry('k').soundAudio.src,pure)
 assert.equal(entry('q').soundAudio.src,pure)
 assert.equal(resolveSharedAudio('/audio/lecciones/c/sonido-c.mp3'),pure)
 assert.notEqual(entry('c').soundAudio.src,pure)
 assert.ok(existsSync(new URL('../public'+pure,import.meta.url)))
})
