import fs from 'node:fs'
import path from 'node:path'
import { unit6ReusedAudio } from '../src/data/unit6ReusedAudio.js'

const root = path.resolve(import.meta.dirname, '..')
const folder = 'public/audio/pendientes-unidad-6/'
const guide = JSON.parse(fs.readFileSync(path.join(root, 'output/pdf/guiones-audios-actualizados/distribucion-unidad-6.json')))
const assignments = {
  1:'Araña',10:'Dedo',11:'D',13:'Elote',16:'Familia',17:'Efe',23:'H',24:'Sonido h',29:'J',35:'L.',38:'M',40:'Nariz',41:'N',43:'Ñandu',44:'Ñ',46:'Ojo',49:'Papa',56:'R',58:'Sapo',59:'S',61:'Tamal',64:'Uña',68:'V',71:'W',80:'Z',
  82:'Instruccion juego',85:'Felicitacion-final',86:'Instruccion buscar letra',87:'Instruccion buscar sonido',88:'Instruccion formar palabra',
  89:'Relato guicho',90:'Instruccion lectura.',91:'Preguntas relato',95:'Intenta otra vez',96:'Felicitacion-final.',97:'Instrcuion silabas conocidas',
  99:'Gue',100:'Gui',103:'Instruccion dieresis',104:'Guee',105:'Guii',106:'Instruccion guisqiuil',107:'Silabas guisquil',108:'Repetimos palabras',109:'Silabas vergüenza',110:'Silabas ungüento',111:'Silabas yeguita',112:'Silabas aguita',
  113:'Instruccion dibujo',114:'Cigueña',115:'Pinguino',116:'Guicoy',117:'Oracion cogueña',118:'Oracion pinguino',119:'Oracion guicoy',120:'Instruccion palabras relato',121:'Guicho',122:'Niño',123:'Travieso',124:'Unguento',125:'Tia',126:'Desagüe',127:'Vergüenza',128:'Disculpo',129:'Instruccion lista palabras',130:'Antigüedad',131:'Significado antigüedad',132:'Aguita',133:'Significado auguita',134:'Sinvergüenza',135:'Sinvergüenza significado',136:'Bilinguue',137:'Significado biligue',139:'Guisquil significado',140:'Guicoy significado',141:'Guipil',142:'Guipil significado',143:'Cigüeña significado',144:'Aguero',145:'Agüero significado',146:'Guiro',147:'Guiro significado',148:'Desagüe significado',149:'Yeguita',150:'Yeguita significado',151:'Trilingue',152:'Trilingue significado',153:'Significado vergüenza',154:'Zarigüeya',155:'Zarigüeya significado',156:'Pedigueño',157:'Pedigueño significado',158:'Instruccion tres palabras',159:'Instruccion reconocimiento',160:'Instruccion completa guipil',161:'Oracion incompleta guipil',162:'Oracion completa guipil',163:'Otra oracion guipil',164:'Incompleta biligue',165:'Completa bilingue',166:'Otra oracion bilingue',167:'U6167',
  168:'Ceci instruccion lectura',169:'Instruccion sonido ceci',170:'Instruccion dibujos ce ci',172:'Instruccion lista palabras ce ci',173:'U6 173',174:'Instruccion completar',
  177:'Gegi instruccion lectura',178:'Sonido ge gi',179:'Sonido j',180:'Instruccion dibujos ge gi',181:'Ge gi instruccion palabras relato',183:'Ge gi instruccion formar oracion',
  186:'Fl instruccion lectura',187:'Instruccion presentar fl',188:'Instruccion reconocer fl',189:'Instruccion descubrir',190:'Instruccion trabalenguas fl',191:'Instruccion dilabas fl',192:'Instruccion silabas dibujo fl',193:'Instruccion identificar silabas',194:'Instruccion relato flory',195:'Instruccion completar relato',201:'Instruccion palabras fr',
  202:'Instruccion lectura w',203:'Instruccion sonido w',204:'Oalabras w',205:'Instruccion letra y silabas',206:'Instruccion silabas dibujos w',207:'Instruccion repetir palabras w',208:'Instruccion burbujas',209:'Instruccion dibujo w',210:'Instruccion oracion w',
  215:'Instruccion lectura k',217:'Repartir palabras k',218:'Instruccion reconocer k',219:'Instruccion silabas k',220:'Seleccionar silabas k',221:'Identificar ko',222:'Indentificar ki',223:'Observar palabra k',224:'Instruccion imagne karateca',225:'Imagne koala',226:'Imagne tikal',227:'Dibujo karla',228:'Instruccion leer recuadro k',229:'Completsr kilometro',230:'Completar koala',231:'Ordenar carta k',
  235:'Instruccion lectura y',236:'Instruccion conocer y',237:'Reconocer sonido y',238:'Posicion y',239:'Instruccion y final',240:'Instruccion leer silaba y',241:'Identificar ya ye yi yo yu',242:'Instruccion identificar yi',243:'Instruccion identificar palabra y',244:'Palabra silaba y',245:'Instruccion imágen y',246:'Instruccion oracion y',251:'Sondio x ks',252:'Exacto',258:'Sonido b',260:'Sonido d',261:'Sondio f',264:'Sonido n',267:'Sonido r',269:'Sonido y',
}
const registry = { ...unit6ReusedAudio }
const consonantHint = '/audio/lecciones/abecedario/sonido-c.mp3'
fs.copyFileSync(path.join(root, 'public/audio/pendientes-unidad-6/Sonido c.mp3'), path.join(root, 'public', consonantHint))
registry[consonantHint] = '/audio/pendientes-unidad-6/Sonido c.mp3'
const hintTarget = '/audio/lecciones/abecedario/pista-e.mp3'
const hintSource = '/audio/pendientes-unidad-6/Sonido e.mp3'
fs.copyFileSync(path.join(root, 'public', hintSource), path.join(root, 'public', hintTarget))
registry[hintTarget] = hintSource
const previousPath = path.join(root, 'output/unit6-upload-distribution.json')
const previous = fs.existsSync(previousPath) ? JSON.parse(fs.readFileSync(previousPath)) : { assigned: [] }
const assigned = [...previous.assigned]
const unresolved = []
for (const [number, stem] of Object.entries(assignments)) {
  const filename = stem + '.mp3'
  const source = path.join(root, folder, filename)
  if (!fs.existsSync(source)) { unresolved.push({ number, filename, reason: 'file missing' }); continue }
  let group = guide.find(g => Number(g.id.split('-')[1]) === Number(number))
  const confirmed = { 90: 'instruccion-lectura', 108: 'instruccion-repetimos-palabras' }[number]
  if (!group && confirmed) {
    const src = '/audio/lecciones/gue-con-dieresis/' + confirmed + '.mp3'
    const all = JSON.parse(fs.readFileSync(path.join(root, 'output/pdf/guiones-audios/manifest.json')))
    const track = all.flatMap(lesson => lesson.audio).find(track => track.src === src)
    group = { id: 'U6-' + String(number).padStart(3, '0'), text: track.text, destinations: [{ path: 'public' + src, connected: true }] }
  }
  if (!group) continue // Previously distributed IDs disappear from the pending guide.
  const bytes = fs.readFileSync(source)
  if (!(bytes.subarray(0,3).toString() === 'ID3' || (bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0))) throw Error('Invalid MP3: ' + filename)
  for (const target of group.destinations) {
    if (Number(number) === 258 && target.path.endsWith('/sonido-v.mp3')) continue
    if (!target.connected && ![71, 167, 201].includes(Number(number))) { unresolved.push({ number, filename, reason: 'UI has no connected audio field', destination: target.path }); continue }
    const destination = path.join(root, target.path)
    if (fs.existsSync(destination)) continue
    fs.mkdirSync(path.dirname(destination), { recursive: true })
    fs.copyFileSync(source, destination)
    registry[target.path.replace(/^public/, '')] = '/audio/pendientes-unidad-6/' + filename
    assigned.push({ id: group.id, source: '/audio/pendientes-unidad-6/' + filename, destination: target.path.replace(/^public/, ''), text: group.text })
  }
}
fs.writeFileSync(path.join(root, 'src/data/unit6ReusedAudio.js'), '// Existing and supplied recordings distributed to their lesson destinations.\nexport const unit6ReusedAudio = ' + JSON.stringify(registry, null, 2) + '\n')
const used = new Set([...assigned.map(item => path.posix.basename(item.source)), 'Sonido e.mp3', 'Sonido c.mp3'])
const unused = fs.readdirSync(path.join(root, folder)).filter(f => /\.mp3$/i.test(f) && !used.has(f))
fs.writeFileSync(previousPath, JSON.stringify({ assigned, unresolved, unused }, null, 2))
console.log(JSON.stringify({ assigned: assigned.length, unresolved, unused }, null, 2))
