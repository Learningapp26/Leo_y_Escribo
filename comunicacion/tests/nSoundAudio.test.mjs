import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { nSoundIntro,nLetterPresentation } from '../src/data/nData.js'
import {resolveSharedAudio} from '../src/data/sharedInstructionAudio.js'
test('both N sound buttons reuse the supplied isolated sound recording',()=>{const first=resolveSharedAudio(nSoundIntro.soundAudio);assert.ok(first);assert.equal(resolveSharedAudio(nLetterPresentation.soundAudio),first);assert.ok(fs.existsSync(new URL('../public'+first,import.meta.url)))})
