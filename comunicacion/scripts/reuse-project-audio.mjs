import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { vowelAudioPaths } from '../src/data/vocalesData.js'
import { parse } from '@babel/parser'
import { projectReusedAudio } from '../src/data/reusedLessonAudio.js'

const root = path.resolve(import.meta.dirname, '..')
const normalize = text => text.normalize('NFC').toLocaleLowerCase('es').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
const disk = src => path.join(root, 'public', src)
const records = []
const visit = (value, seen = new Set()) => {
  if (!value || typeof value !== 'object' || seen.has(value)) return
  seen.add(value)
  if (typeof value.src === 'string' && value.src.startsWith('/audio/') && typeof value.text === 'string') records.push(value)
  // Legacy word cards store a path alongside their printed word.
  for (const key of ['audio', 'wordAudio', 'syllableAudio']) {
    const text = key === 'syllableAudio' ? value.syllable : value.word ?? value.palabra ?? value.syllable ?? value.label ?? value.name
    if (typeof value[key] === 'string' && value[key].startsWith('/audio/') && typeof text === 'string' && !value.paragraphs) {
      records.push({ src: value[key], text })
    }
  }
  Object.values(value).forEach(child => visit(child, seen))
}
for (const name of fs.readdirSync(path.join(root, 'src/data'))) {
  if (!name.endsWith('.js') || ['planets.js', 'stampProgress.js'].includes(name)) continue
  visit(await import(pathToFileURL(path.join(root, 'src/data', name))))
}
for (const [text, src] of Object.entries(vowelAudioPaths)) records.unshift({ text, src })
// This phoneme recording was explicitly confirmed when moved out of ge-gi.
records.unshift({ text: 'g', src: '/audio/lecciones/g/sonido-g.mp3' })
const manifestPath = path.join(root, 'output/pdf/guiones-audios/manifest.json')
if (fs.existsSync(manifestPath)) {
  for (const lesson of JSON.parse(fs.readFileSync(manifestPath, 'utf8'))) {
    for (const track of lesson.audio) {
      if (track.confidence === 'exacto' && !track.alternatives.length) records.push({ ...track, available: !track.disabled })
    }
  }
}
const candidates = new Map()
const transcripts = new Map()
for (const record of records) {
  if (!transcripts.has(record.src)) transcripts.set(record.src, new Set())
  transcripts.get(record.src).add(normalize(record.text))
}
for (const record of records) {
  if (!fs.existsSync(disk(record.src)) || record.available === false) continue
  if (transcripts.get(record.src).size !== 1) continue
  const key = normalize(record.text)
  if (key && !candidates.has(key)) candidates.set(key, record.src)
}
const registry = { ...projectReusedAudio }
const added = []
for (const record of records) {
  if (fs.existsSync(disk(record.src))) continue
  const source = candidates.get(normalize(record.text))
  if (!source) continue
  // Written conjunction y sounds like i, unlike the consonant sound of ye.
  if (normalize(record.text) === 'y' && record.category !== 'Sonidos' && source.includes('/sonido-y.mp3')) continue
  fs.mkdirSync(path.dirname(disk(record.src)), { recursive: true })
  fs.copyFileSync(disk(source), disk(record.src))
  registry[record.src] = source
  added.push({ destination: record.src, source, text: record.text })
}
// Connect explicit empty word/syllable slots, without guessing instructions or sounds.
const connected = []
function walk(node, fn) {
  if (!node || typeof node !== 'object') return
  fn(node)
  for (const [key, child] of Object.entries(node)) {
    if (['loc', 'comments', 'tokens'].includes(key)) continue
    if (Array.isArray(child)) child.forEach(value => walk(value, fn))
    else if (child && typeof child === 'object') walk(child, fn)
  }
}
for (const filename of fs.readdirSync(path.join(root, 'src/data'))) {
  if (!filename.endsWith('.js')) continue
  const file = path.join(root, 'src/data', filename)
  let code = fs.readFileSync(file, 'utf8')
  const ast = parse(code, { sourceType: 'module' })
  const edits = []
  walk(ast, node => {
    if (node.type !== 'ObjectExpression') return
    const props = node.properties.filter(p => p.type === 'ObjectProperty')
    const get = key => props.find(p => (p.key.name ?? p.key.value) === key)
    if (get('paragraphs')) return
    for (const key of ['audio', 'wordAudio', 'syllableAudio']) {
      const slot = get(key)
      if (slot?.value.type !== 'NullLiteral') continue
      const labels = key === 'syllableAudio' ? ['syllable', 'highlighted'] : ['word', 'palabra', 'name', 'syllable', 'label']
      const label = labels.map(get).find(p => p?.value.type === 'StringLiteral')
      if (!label) continue
      const source = candidates.get(normalize(label.value.value))
      if (!source) continue
      edits.push({ start: slot.value.start, end: slot.value.end, value: JSON.stringify(source) })
      connected.push({ file: 'src/data/' + filename, text: label.value.value, source })
    }
  })
  for (const edit of edits.sort((a, b) => b.start - a.start)) code = code.slice(0, edit.start) + edit.value + code.slice(edit.end)
  if (edits.length) fs.writeFileSync(file, code)
}
fs.writeFileSync(path.join(root, 'src/data/reusedLessonAudio.js'), "import { unit6ReusedAudio } from './unit6ReusedAudio.js'\n\n// Copies matched by complete spoken text, retaining accents.\nexport const projectReusedAudio = " + JSON.stringify(registry, null, 2) + '\nexport const reusedLessonAudio = { ...unit6ReusedAudio, ...projectReusedAudio }\n')
const reportPath = path.join(root, 'output/project-audio-reuse.json')
const previous = fs.existsSync(reportPath) ? JSON.parse(fs.readFileSync(reportPath, 'utf8')) : { recordings: [], slots: [] }
const report = { copied: added.length, connected: connected.length, totalCopies: Object.keys(registry).length, recordings: [...previous.recordings, ...added], slots: [...previous.slots, ...connected] }
fs.writeFileSync(reportPath, JSON.stringify(report, null, 2))
console.log(JSON.stringify({ copied: added.length, connected: connected.length, totalCopies: Object.keys(registry).length }))
