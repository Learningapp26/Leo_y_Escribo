import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { vowelAudioPaths } from '../src/data/vocalesData.js'
import { unit6ReusedAudio } from '../src/data/unit6ReusedAudio.js'

const root = path.resolve(import.meta.dirname, '..')
const normalize = text => text.normalize('NFC').toLocaleLowerCase('es').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
const disk = src => path.join(root, 'public', src)
const records = []
const visit = (value, seen = new Set()) => {
  if (!value || typeof value !== 'object' || seen.has(value)) return
  seen.add(value)
  if (typeof value.src === 'string' && value.src.startsWith('/audio/') && typeof value.text === 'string') records.push(value)
  // Legacy word cards store a path alongside their printed word.
  for (const key of ['audio', 'wordAudio']) {
    const text = value.word ?? value.palabra ?? value.label ?? value.name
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
const manifestPath = path.join(root, 'output/pdf/guiones-audios-actualizados/manifest.json')
if (fs.existsSync(manifestPath)) {
  for (const lesson of JSON.parse(fs.readFileSync(manifestPath, 'utf8'))) {
    for (const track of lesson.audio) {
      if (track.confidence === 'exacto' && !track.alternatives.length) records.push({ ...track, available: !track.disabled })
    }
  }
}
const candidates = new Map()
for (const record of records) {
  if (!fs.existsSync(disk(record.src)) || record.available === false) continue
  const key = normalize(record.text)
  if (key && !candidates.has(key)) candidates.set(key, record.src)
}
const registry = { ...unit6ReusedAudio }
const targets = new Set(['x', 'y-letra', 'k', 'w', 'fr', 'fl', 'ge-gi', 'ce-ci', 'gue-con-dieresis', 'abecedario'])
const added = []
for (const record of records) {
  if (!targets.has(record.src.split('/')[3]) || fs.existsSync(disk(record.src))) continue
  const source = candidates.get(normalize(record.text))
  if (!source) continue
  fs.mkdirSync(path.dirname(disk(record.src)), { recursive: true })
  fs.copyFileSync(disk(source), disk(record.src))
  registry[record.src] = source
  added.push({ destination: record.src, source, text: record.text })
}
fs.writeFileSync(path.join(root, 'src/data/unit6ReusedAudio.js'), '// Existing recordings reused by exact spoken text; accents remain significant.\nexport const unit6ReusedAudio = ' + JSON.stringify(registry, null, 2) + '\n')
console.log(JSON.stringify({ added: added.length, total: Object.keys(registry).length, recordings: added }, null, 2))
