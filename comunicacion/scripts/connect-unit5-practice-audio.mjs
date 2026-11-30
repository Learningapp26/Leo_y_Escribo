import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { unit5PracticeGroups } from '../src/data/Unit5WordPracticeData.js'

const root = path.resolve(import.meta.dirname, '..')
const publicRoot = path.join(root, 'public')
const folder = path.join(publicRoot, 'audio/lecciones/repaso-unidad-5')
const normalize = text => text.toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '')
const words = [...new Set(unit5PracticeGroups.flatMap(group => group.words.map(item => item.word)))]
const recordings = new Map()
const filenames = fs.readdirSync(folder).filter(file => file.endsWith('.mp3'))
for (const word of words) {
  const filename = filenames.find(file => normalize(file.slice(0, -4)) === normalize(word))
  if (filename) recordings.set(word, `/audio/lecciones/repaso-unidad-5/${filename}`)
}
// Add only teacher-confirmed filename corrections here.
const confirmed = { gala: 'Gal.mp3', empezar: 'Emoezar.mp3', plaza: 'Paza.mp3', ladrar: 'Ladrrar.mp3', zapato: 'Zapatos..mp3' }
for (const [word, filename] of Object.entries(confirmed)) {
  if (fs.existsSync(path.join(folder, filename))) recordings.set(word, `/audio/lecciones/repaso-unidad-5/${filename}`)
}

const modules = new Map()
for (const filename of fs.readdirSync(path.join(root, 'src/data'))) {
  if (!filename.endsWith('.js') || ['planets.js', 'stampProgress.js'].includes(filename)) continue
  modules.set(filename, await import(pathToFileURL(path.join(root, 'src/data', filename))))
}
// Existing word recordings can fill remaining practice words, without re-recording them.
function existing(value, seen = new Set()) {
  if (!value || typeof value !== 'object' || seen.has(value)) return
  seen.add(value)
  if (value.category === 'Palabras' && typeof value.text === 'string' && value.src && fs.existsSync(path.join(publicRoot, value.src))) {
    const word = words.find(word => normalize(word) === normalize(value.text))
    if (word && !recordings.has(word)) recordings.set(word, value.src)
  }
  Object.values(value).forEach(child => existing(child, seen))
}
for (const data of modules.values()) existing(data)

const copied = []
const byWord = new Map([...recordings].map(([word, src]) => [normalize(word), src]))
const owners = ['drData.js', 'gData.js', 'hData.js', 'zData.js', 'llData.js', 'grData.js', 'glData.js']
for (const filename of owners) {
  const paths = new Set()
  function collect(value) {
    if (!value || typeof value !== 'object') return
    for (const child of Object.values(value)) {
      if (typeof child === 'string' && child.startsWith('/audio/') && child.endsWith('.mp3')) paths.add(child)
      else if (child && typeof child === 'object') collect(child)
    }
  }
  collect(modules.get(filename))
  for (const destination of paths) {
    const wordKey = normalize(path.posix.basename(destination, '.mp3'))
    const source = byWord.get(wordKey)
    if (!source) continue
    const target = path.join(publicRoot, destination)
    if (fs.existsSync(target)) continue
    fs.mkdirSync(path.dirname(target), { recursive: true })
    fs.copyFileSync(path.join(publicRoot, source), target)
    copied.push({ source, destination })
  }
}

const output = '// Supplied recordings and exact filenames for Unit 5 word practice.\nexport const unit5PracticeAudio = '
  + JSON.stringify(Object.fromEntries(recordings), null, 2) + '\n'
  + 'export const unit5PracticeInstructionAudio = ' + JSON.stringify(Object.fromEntries(
    [['gr', '005'], ['gl', '006'], ['ll', '007'], ['h', '008'], ['z', '009'], ['dr', '010']]
      .map(([id, number]) => [id, `/audio/lecciones/repaso-unidad-5/Ins${number}.mp3`]),
  ), null, 2) + '\n'
fs.writeFileSync(path.join(root, 'src/data/unit5PracticeAudio.js'), output)
const report = { connectedWords: recordings.size, totalWords: words.length, missingWords: words.filter(word => !recordings.has(word)), copied }
fs.mkdirSync(path.join(root, 'output/audio'), { recursive: true })
fs.writeFileSync(path.join(root, 'output/audio/distribucion-unidad-5.json'), JSON.stringify(report, null, 2))
console.log(JSON.stringify(report, null, 2))
