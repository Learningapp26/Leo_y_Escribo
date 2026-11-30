import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import crypto from 'node:crypto'
import { audioFileAliases } from '../src/data/audioFileAliases.js'
import { resolveSharedAudio } from '../src/data/sharedInstructionAudio.js'
import { suppliedAudioFiles } from '../src/data/suppliedAudioFiles.js'

const root = path.resolve(import.meta.dirname, '..')
const publicRoot = path.join(root, 'public')
const input = path.join(publicRoot, 'audio/unidad 5')
const disk = src => {
  const target = path.resolve(publicRoot, '.' + src)
  if (!target.startsWith(path.join(publicRoot, 'audio') + path.sep)) throw Error(src)
  return target
}
const key = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '')
const records = []
const visit = (value, seen = new Set()) => {
  if (!value || typeof value !== 'object' || seen.has(value)) return
  seen.add(value)
  if (value.src?.startsWith('/audio/') && value.text) records.push(value)
  for (const field of ['audio', 'wordAudio']) {
    if (typeof value[field] === 'string' && value[field].startsWith('/audio/')) {
      const text = value.word ?? value.name ?? value.label ?? value.palabra
      if (typeof text === 'string') records.push({ src: value[field], text })
    }
  }
  Object.values(value).forEach(child => visit(child, seen))
}
for (const filename of fs.readdirSync(path.join(root, 'src/data'))) {
  if (filename.endsWith('.js') && !['planets.js', 'stampProgress.js'].includes(filename)) {
    visit(await import(pathToFileURL(path.join(root, 'src/data', filename))))
  }
}
const distribution = JSON.parse(fs.readFileSync(path.join(root, 'output/pdf/guias-audio-vigentes/distribucion-instrucciones.json')))
const special = {
  'Escena corre': 'gr/escena-correr', 'Escena caer': 'gr/escena-caer', 'Escena rodilla': 'gr/escena-rodilla',
  'Felicitacion-final gr': 'gr/felicitacion-final', 'Felicitacion-final ll': 'll/felicitacion-final',
  'Gr sonido': 'gr/sonido-gr', 'Sonidos granos': 'gr/sonidos-granos',
  'Sonido gl': 'gl/sonido-gl', 'Sonido globo': 'gl/sonidos-globo',
  'Sonido ll': 'll/sonido-ll', 'Lli': 'll/silaba-lli',
  'Sondio f': 'f/sonido-f', 'Jarilla': 'll/jarrilla',
  'Silanaspellejo': 'll/silabas-pellejo',
  'Jugador 1': 'gato-raton/jugador-1', 'Jugador 2': 'gato-raton/jugador-2',
  'Jugador3': 'gato-raton/jugador-3', 'Jugador4': 'gato-raton/jugador-4',
  'Descubierta grado': 'gr/descubierta-grado', 'Descubierto alegre': 'gr/descubierta-alegre', 'Descubierto grupo': 'gr/descubierta-grupo',
  'Gran silaba': 'gr/silaba-gran',
  'Felicitacion-final h': 'h/felicitacion-final', 'Felicitacion-final z': 'z/felicitacion-final',
  'Felicitacion-final unidad 5': 'repaso-unidad-5/felicitacion-final',
  'Erzi': 'z/erizo', 'Jugaba cln una lechuza': 'z/jugaba-con-una-lechuza',
  'Llego a la zapatera de zoe': 'z/llego-a-la-zapateria-de-zoe',
  'Oracion hectic hitel': 'h/oracion-hector-hotel', 'Oracion Hugo habas': 'h/oracion-hugo-habas',
  'Oracion hymo hormigas': 'h/oracion-humo-hormigas',
  'Sonido zanco': 'z/sonidos-zanco', 'Sonido zona': 'z/sonidos-zona', 'Sonido zumbido': 'z/sonidos-zumbido',
  'Zeppelin': 'z/zepelin', 'Zipet': 'z/ziper',
  // The user confirmed that this recording says the singular "zancudo".
  'Zancudos': 'z/zancudo',
}
const aliases = { ...audioFileAliases }
const assigned = [], review = []
const owners = new Set(['gr', 'll', 'gl', 'dr', 'g', 'h', 'z', 'repaso-unidad-5'])
const hash = file => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex')
const planned = new Map()
for (const filename of fs.readdirSync(input).filter(name => /\.mp3$/i.test(name))) {
  const stem = filename.slice(0, -4)
  let targets = [], transcript
  const ins = /^Ins(\d+)$/i.exec(stem)
  if (stem === 'Felicitacion-final') {
    review.push({ filename, reason: 'Confirmar a qué lección corresponde la felicitación.' })
    continue
  } else if (ins) {
    const group = distribution.find(group => group.id === 'INS-' + ins[1])
    if (group && ins[1] !== '023') {
      targets = group.destinations.map(dest => dest.path.replace(/^public/, ''))
      transcript = group.text
    }
  } else if (special[stem]) {
    targets = ['/audio/lecciones/' + special[stem] + '.mp3']
  } else {
    const normal = key(stem)
    let candidates = records.filter(record => owners.has(record.src.split('/')[3]) && (
      key(record.text) === normal || key(path.posix.basename(record.src, '.mp3')) === normal ||
      (/silabas/i.test(stem) && key(path.posix.basename(record.src, '.mp3')) === 'silabas' + key(stem.replace(/silabas/ig, '')))))
    if (!candidates.length) candidates = records.filter(record => key(record.text) === normal)
    targets = [...new Set(candidates.map(record => record.src))]
  }
  if (!targets.length) {
    review.push({ filename, obsolete: ins?.[1] === '023', reason: ins?.[1] === '023' ? 'La usuaria confirmó que corresponde a la instrucción anterior.' : 'Confirmar contenido antes de conectar.' })
    continue
  }
  targets.sort((a, b) => Number(!owners.has(a.split('/')[3])) - Number(!owners.has(b.split('/')[3])) || a.localeCompare(b))
  let destination = ins ? `/audio/instrucciones/INS-${ins[1]}.mp3` : targets[0]
  // Preserve different previous takes and share only the supplied recording.
  const source = path.join(input, filename)
  const matches = targets.map(resolveSharedAudio).find(src => fs.existsSync(disk(src)) && hash(source) === hash(disk(src)))
  if (matches) destination = matches
  else if (fs.existsSync(disk(destination))) destination = destination.replace(/\.mp3$/, '-recibido.mp3')
  if (planned.has(destination) && planned.get(destination) !== hash(source)) destination = destination.replace(/\.mp3$/, '-otra-toma.mp3')
  if (fs.existsSync(disk(destination)) && hash(source) !== hash(disk(destination))) throw Error(`Different existing recording: ${destination}`)
  planned.set(destination, hash(source))
  delete aliases[destination]
  for (const target of targets) if (target !== destination) aliases[target] = destination
  assigned.push({ filename, destination, targets, transcript })
}
const report = { assigned, review }
if (process.argv.includes('--apply')) {
  for (const item of assigned) {
    const source = path.join(input, item.filename), destination = disk(item.destination)
    fs.mkdirSync(path.dirname(destination), { recursive: true })
    if (fs.existsSync(destination)) {
      if (hash(source) !== hash(destination)) throw Error(item.filename)
      fs.unlinkSync(source)
    } else fs.renameSync(source, destination)
  }
  // Keep uncertain uploads in the incoming folder until the user finishes.
  fs.writeFileSync(path.join(root, 'src/data/audioFileAliases.js'), '// Shared physical recordings; compatible paths for every activity.\nexport const audioFileAliases = ' + JSON.stringify(aliases, null, 2) + '\n')
  fs.writeFileSync(path.join(root, 'src/data/suppliedAudioFiles.js'), '// Supplied recordings verified on disk.\nexport const suppliedAudioFiles = ' + JSON.stringify([...new Set([...suppliedAudioFiles, ...assigned.map(item => item.destination)])], null, 2) + '\n')
  const reportFile = path.join(root, 'output/audio/organizacion-unidad-5.json')
  const previous = fs.existsSync(reportFile) ? JSON.parse(fs.readFileSync(reportFile)) : { assigned: [], review: [] }
  fs.writeFileSync(reportFile, JSON.stringify({ assigned: [...previous.assigned, ...assigned], review: [...previous.review, ...review], lastBatch: report }, null, 2))
}
console.log(JSON.stringify(report, null, 2))
