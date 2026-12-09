import { resolveSharedAudio } from '../data/sharedInstructionAudio.js'

let current = null

function notify(src, playing) {
  try {
    window.dispatchEvent(new CustomEvent('audio:state', { detail: { src, playing } }))
  } catch { /* Playback also works without the visual state listener. */ }
}

// Missing recordings remain silent until their files are supplied.
export function playLessonAudio(audio) {
  if (!audio || audio.available === false) return null
  return playAudio(audio.src)
}

function start(session) {
  const { audio, src } = session
  if (current !== session || !session.requested || session.starting || audio.readyState < 4) return
  // Do not advance the media clock while the first playback is buffering.
  // Reset only on the first start; an intentional pause can still be resumed.
  if (!session.started) audio.currentTime = 0
  session.starting = true
  Promise.resolve(audio.play()).then(() => {
    session.starting = false
    if (current !== session || !session.requested) {
      audio.pause()
      return
    }
    session.started = true
  }).catch(error => {
    session.starting = false
    if (current !== session || !session.requested) return
    session.requested = false
    notify(src, false)
    console.error(`No se pudo reproducir el audio: ${src}`, error)
  })
}

// One click plays; another click pauses or cancels a pending start.
// The returned media element is also used by the story highlighter.
export function playAudio(source) {
  source = resolveSharedAudio(source)
  if (!source) return null

  if (current?.src === source) {
    current.requested = !current.requested
    if (current.requested) start(current)
    else {
      current.audio.pause()
      notify(source, false)
    }
    return current.audio
  }

  stopAudio()
  const audio = new Audio(source)
  audio.preload = 'auto'
  const session = { audio, src: source, requested: true, started: false, starting: false }
  current = session

  audio.addEventListener('canplaythrough', () => start(session))
  audio.addEventListener('playing', () => {
    if (current === session && session.requested) {
      session.started = true
      notify(source, true)
    } else audio.pause()
  })
  audio.addEventListener('pause', () => {
    if (current === session) notify(source, false)
  })
  audio.addEventListener('ended', () => {
    if (current !== session) return
    current = null
    notify(source, false)
  })
  audio.addEventListener('error', () => {
    if (current !== session) return
    session.requested = false
    notify(source, false)
  })

  // Wait for enough buffered data before starting, including on a cold cache.
  // Cached recordings may already be ready without another readiness event.
  start(session)
  return audio
}

export function stopAudio() {
  const session = current
  if (!session) return
  current = null
  session.requested = false
  session.audio.pause()
  try { session.audio.currentTime = 0 } catch { /* Metadata may still be loading. */ }
  notify(session.src, false)
}
