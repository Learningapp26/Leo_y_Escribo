import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { pathToFileURL } from 'node:url'
import { unit6ReusedAudio } from '../src/data/unit6ReusedAudio.js'

const root = path.resolve(import.meta.dirname, '..')
const publicRoot = path.join(root, 'public')
const audioRoot = path.join(publicRoot, 'audio')
const incoming = '/audio/pendientes-unidad-6/'
const aliasFile = path.join(root, 'src/data/audioFileAliases.js')
const previous = fs.existsSync(aliasFile) ? (await import(pathToFileURL(aliasFile))).audioFileAliases : {}
const walk = dir => fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry =>
  entry.isDirectory() ? walk(path.join(dir, entry.name)) : [path.join(dir, entry.name)])
const disk = src => {
  const target = path.resolve(publicRoot, '.' + src)
  if (!target.startsWith(audioRoot + path.sep)) throw Error(`Outside audio folder: ${src}`)
  return target
}
const hash = src => crypto.createHash('sha256').update(fs.readFileSync(disk(src))).digest('hex')
const files = walk(audioRoot).filter(file => /\.(mp3|m4a|wav|ogg)$/i.test(file))
  .map(file => '/' + path.relative(publicRoot, file).split(path.sep).join('/'))
const groups = new Map()
for (const src of files) {
  const digest = hash(src)
  groups.set(digest, [...(groups.get(digest) ?? []), src])
}
const aliases = { ...previous }
const moves = []
const duplicates = []
const received = { 'B.mp3': 'letra-b', 'C.mp3': 'letra-c', 'E.mp3': 'letra-e', 'P.mp3': 'letra-p', 'T.mp3': 'letra-t', 'Coco.mp3': 'coco' }
for (const paths of groups.values()) {
  if (!paths.some(src => src.startsWith(incoming))) continue
  const existing = paths.filter(src => !src.startsWith(incoming))
  const preferred = new Set(Object.entries(unit6ReusedAudio)
    .filter(([, source]) => paths.includes(source)).map(([target]) => target))
  const rank = src => src.startsWith('/audio/instrucciones/') ? 0 : preferred.has(src) ? 1 : 2
  existing.sort((a, b) => rank(a) - rank(b) || a.localeCompare(b))
  let canonical = existing[0]
  if (!canonical) {
    const source = paths[0]
    const stem = received[path.posix.basename(source)]
    if (!stem) throw Error(`No confirmed destination: ${source}`)
    canonical = `/audio/lecciones/abecedario/${stem}-recibido.mp3`
    if (fs.existsSync(disk(canonical))) throw Error(`Destination already exists: ${canonical}`)
    moves.push({ source, destination: canonical })
    aliases[`/audio/lecciones/abecedario/${stem}.mp3`] = canonical
  }
  for (const source of paths) {
    if (source === canonical) continue
    aliases[source] = canonical
    if (!moves.some(move => move.source === source)) duplicates.push({ source, destination: canonical })
  }
}
const resolve = src => {
  const seen = new Set()
  while (aliases[src]) {
    if (seen.has(src)) throw Error(`Circular audio alias: ${src}`)
    seen.add(src)
    src = aliases[src]
  }
  return src
}
for (const key of Object.keys(aliases)) aliases[key] = resolve(key)
const registry = Object.fromEntries(Object.entries(unit6ReusedAudio).map(([key, value]) => [key, resolve(value)]))
const report = { moves, duplicates, aliases: Object.keys(aliases).length }
if (!process.argv.includes('--apply')) {
  console.log(JSON.stringify(report, null, 2))
  process.exit(0)
}
// Prepare and verify every surviving recording before removing identical copies.
for (const { source, destination } of moves) {
  fs.mkdirSync(path.dirname(disk(destination)), { recursive: true })
  fs.renameSync(disk(source), disk(destination))
}
for (const { source, destination } of duplicates) {
  if (hash(source) !== hash(destination)) throw Error(`Different recordings: ${source}`)
}
for (const destination of Object.values(aliases)) {
  if (!fs.existsSync(disk(destination))) throw Error(`Missing canonical audio: ${destination}`)
}
fs.writeFileSync(aliasFile, '// One physical recording per identical file; old lesson paths remain usable.\nexport const audioFileAliases = ' + JSON.stringify(aliases, null, 2) + '\n')
fs.writeFileSync(path.join(root, 'src/data/unit6ReusedAudio.js'), '// Recordings reused from their permanent lesson folders.\nexport const unit6ReusedAudio = ' + JSON.stringify(registry, null, 2) + '\n')
for (const { source } of duplicates) fs.unlinkSync(disk(source))
const clean = dir => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory() && entry.name !== 'unidad 5') clean(path.join(dir, entry.name))
  }
  if (dir === audioRoot) return
  const entries = fs.readdirSync(dir)
  if (entries.every(name => name === '.gitkeep')) {
    for (const name of entries) fs.unlinkSync(path.join(dir, name))
    fs.rmdirSync(dir)
  }
}
clean(audioRoot)
fs.mkdirSync(path.join(root, 'output/audio'), { recursive: true })
fs.writeFileSync(path.join(root, 'output/audio/organizacion-unidad-6.json'), JSON.stringify(report, null, 2))
console.log(JSON.stringify({ moved: moves.length, identicalCopiesRemoved: duplicates.length, aliases: report.aliases }))
