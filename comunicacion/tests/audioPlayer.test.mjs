import test from 'node:test'
import assert from 'node:assert/strict'
import {playAudio,stopAudio} from '../src/lib/audioPlayer.js'

class FakeAudio extends EventTarget {
  static instances=[]
  constructor(src){super();this.src=src;this.readyState=0;this.currentTime=1.4;this.paused=true;this.starts=[];FakeAudio.instances.push(this)}
  play(){this.starts.push(this.currentTime);this.paused=false;this.dispatchEvent(new Event('playing'));return Promise.resolve()}
  pause(){this.paused=true;this.dispatchEvent(new Event('pause'))}
  ready(){this.readyState=4;this.dispatchEvent(new Event('canplaythrough'))}
}
const flush=()=>new Promise(resolve=>queueMicrotask(resolve))

test('cold recordings wait for buffering and start at zero; pause resumes intentionally',async()=>{
 const original=globalThis.Audio;globalThis.Audio=FakeAudio
 try{
  const a=playAudio('/audio/test-first.mp3')
  assert.equal(a.preload,'auto');assert.deepEqual(a.starts,[])
  a.ready();await flush();assert.deepEqual(a.starts,[0])
  a.currentTime=0.7;playAudio('/audio/test-first.mp3');assert.equal(a.paused,true)
  playAudio('/audio/test-first.mp3');await flush();assert.deepEqual(a.starts,[0,0.7])
  a.dispatchEvent(new Event('ended'))
  const replay=playAudio('/audio/test-first.mp3');replay.ready();await flush();assert.deepEqual(replay.starts,[0])
 }finally{stopAudio();globalThis.Audio=original}
})

test('a cancelled loading recording never starts after another track is selected',async()=>{
 const original=globalThis.Audio;globalThis.Audio=FakeAudio
 try{
  const a=playAudio('/audio/test-a.mp3'),b=playAudio('/audio/test-b.mp3')
  a.ready();assert.deepEqual(a.starts,[])
  a.dispatchEvent(new Event('ended'))
  b.ready();await flush();assert.deepEqual(b.starts,[0]);assert.equal(playAudio('/audio/test-b.mp3'),b);assert.equal(b.paused,true)
 }finally{stopAudio();globalThis.Audio=original}
})

test('a second click cancels loading, and stop cancels delayed readiness',()=>{
 const original=globalThis.Audio;globalThis.Audio=FakeAudio
 try{
  const a=playAudio('/audio/test-c.mp3');playAudio('/audio/test-c.mp3');a.ready();assert.deepEqual(a.starts,[])
  const b=playAudio('/audio/test-d.mp3');stopAudio();b.ready();assert.deepEqual(b.starts,[])
 }finally{stopAudio();globalThis.Audio=original}
})
