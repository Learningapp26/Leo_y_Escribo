import fs from 'node:fs'
import path from 'node:path'
import { sharedInstructionSources, sharedInstructionTracks } from '../src/data/sharedInstructionAudio.js'
import { unit6ReusedAudio } from '../src/data/unit6ReusedAudio.js'

const root = path.resolve(import.meta.dirname, '..')
const upload = path.join(root, 'public/audio/pendientes-unidad-6')
const guide = path.join(root, 'output/pdf/guias-audio-vigentes')
const groups = ['distribucion-instrucciones.json', 'distribucion-unidad-6.json'].flatMap(file => JSON.parse(fs.readFileSync(path.join(guide, file))))
const aliases = { ...sharedInstructionSources }
const tracks = new Map(sharedInstructionTracks.map(track => [track.id, track]))
const registry = { ...unit6ReusedAudio }
const assigned = [], unmatched = []
for (const filename of fs.readdirSync(upload)) {
  const match = filename.match(/^(ins|u6)[ -]?(\d+)\.mp3$/i)
  if (!match) continue
  const id = match[1].toLowerCase() === 'ins' ? 'INS-' + match[2].padStart(3,'0') : 'U6-' + match[2].padStart(3,'0')
  const group = groups.find(group => group.id === id)
  if (!group) { if (!tracks.has(id) && !Object.values(registry).some(src => src.endsWith('/' + filename))) unmatched.push({ id, filename }); continue }
  const bytes = fs.readFileSync(path.join(upload, filename))
  if (!(bytes.subarray(0,3).toString() === 'ID3' || (bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0))) throw Error('Invalid MP3: ' + filename)
  if (id.startsWith('INS-')) {
    const src = '/audio/instrucciones/' + id + '.mp3'
    fs.mkdirSync(path.join(root, 'public/audio/instrucciones'), { recursive:true })
    fs.copyFileSync(path.join(upload, filename), path.join(root, 'public', src))
    tracks.set(id, { id, src, text: group.text, category:'Instrucciones', available:true })
    for (const destination of group.destinations) aliases[destination.path.replace(/^public/,'')] = src
    assigned.push({ id, src, destinations: group.destinations.length })
  } else {
    for (const destination of group.destinations) {
      const src = destination.path.replace(/^public/, '')
      if (fs.existsSync(path.join(root, 'public', src))) continue
      fs.mkdirSync(path.dirname(path.join(root, 'public', src)), { recursive:true })
      fs.copyFileSync(path.join(upload, filename), path.join(root, 'public', src))
      registry[src] = '/audio/pendientes-unidad-6/' + filename
      assigned.push({ id, src, destinations:1 })
    }
  }
}
const code = 'export const sharedInstructionSources = ' + JSON.stringify(aliases,null,2) + '\nexport const sharedInstructionTracks = ' + JSON.stringify([...tracks.values()],null,2) + '\n\nexport const resolveSharedAudio = src => sharedInstructionSources[src] ?? src\nexport const isSharedAudio = src => sharedInstructionTracks.some(track => track.src === resolveSharedAudio(src))\nexport const findSharedInstruction = text => sharedInstructionTracks.find(track => track.text === text)\n'
fs.writeFileSync(path.join(root,'src/data/sharedInstructionAudio.js'),code)
fs.writeFileSync(path.join(root,'src/data/unit6ReusedAudio.js'),'export const unit6ReusedAudio = '+JSON.stringify(registry,null,2)+'\n')
fs.writeFileSync(path.join(root,'output/coded-audio-distribution.json'),JSON.stringify({ assigned, unmatched },null,2))
console.log(JSON.stringify({ recordings:assigned.length, destinations:assigned.reduce((n,a)=>n+a.destinations,0), unmatched }))
