import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { parse } from '@babel/parser'
import { units } from '../src/data/units.js'
import { isSyllablePresentation } from '../src/lib/syllablePractice.js'

const root = path.resolve(import.meta.dirname, '..')
const modules = new Map()
for (const name of fs.readdirSync(path.join(root, 'src/data'))) {
  if (!name.endsWith('.js') || ['planets.js', 'stampProgress.js'].includes(name)) continue
  modules.set(name, await import(pathToFileURL(path.join(root, 'src/data', name))))
}
const sources = {
  vocales: ['vocalesData'], m: ['mData'], l: ['lLectura', 'lImagenes', 'lSilabas', 'lCompletar', 'lFinal'],
  s: ['sData'], 'y-conjuncion': ['yConjunctionData'], r: ['rLessonData'], p: ['pData'], t: ['tData'],
  n: ['nData'], c: ['cData'], q: ['qData'],
  d: ['dLectura', 'dActivities'], 'silabas-inversas': ['silabasInversasData'], pl: ['plData'], pr: ['prData'],
  b: ['bData'], j: ['jLectura', 'jActivities'], tr: ['trData'], bl: ['blData'], br: ['brData'], ch: ['chData'],
  cl: ['clData'], cr: ['crData'], f: ['fData'], v: ['vData'], rr: ['rrData'], enie: ['enieData'], dr: ['drData'],
  g: ['gData'], h: ['hData'], z: ['zData'], ll: ['llData'], gr: ['grData'], gl: ['glData'], x: ['xData'],
  'y-letra': ['yLetterData'], k: ['kData'], w: ['wData'], fr: ['frData'], fl: ['flData'],
  'ge-gi': ['geGiData'], 'ce-ci': ['ceCIData'], 'gue-con-dieresis': ['gueGuiData'], abecedario: ['abecedarioData'],
  'escritura-vocales-juntas': ['writingVocalesJuntasData'], 'escritura-otras-vocales-juntas': ['writingOtrasVocalesData'],
  'escritura-mp-mb': ['writingMpMbData'], 'escritura-je-ji-ge-gi': ['writingJeJiGeGiData'],
  'escritura-ll-y': ['writingLlYData'], 'escritura-q-c': ['writingQcData'], 'escritura-h': ['writingHData'],
  'juguemos-palabras': ['juguemosPalabrasData'], 'subidas-resbalones': ['subidasResbalonesData'],
  'domino-palabras': ['dominoPalabrasData'], 'gato-raton': ['gatoRatonData'], 'juego-memoria': ['memoria'],
  'repaso-unidad-2': ['unit2WordPracticeData'], 'repaso-unidad-5': ['Unit5WordPracticeData'],
}
const tracks = new Map()
const excludeWriting = process.argv.includes('--exclude-unit-7')
const lessons = units.filter(unit => !excludeWriting || unit.id !== 7).flatMap(unit => unit.lessons.filter(l => l.available).map(l => ({ ...l, unit: unit.id, audio: new Set(), disconnected: [] })))
const looksAudio = v => typeof v === 'string' && /^\/audio\/.+\.(mp3|wav|ogg)$/i.test(v)
function add(lesson, src, text, source, confidence = 'exacto', disabled = false) {
  if (!looksAudio(src)) return
  if (typeof text !== 'string') text = undefined
  else text = text.trim()
  lesson.audio.add(src)
  let record = tracks.get(src)
  if (!record) tracks.set(src, record = { src, text: '', confidence: 'pendiente', sources: [], disabled: false, alternatives: [] })
  if (text && (record.confidence !== 'exacto' || confidence === 'exacto')) {
    if (record.text && record.text !== text && record.confidence === 'exacto' && confidence === 'exacto') record.alternatives.push(text)
    else { record.text = text.trim(); record.confidence = confidence }
  }
  if (!record.sources.includes(source)) record.sources.push(source)
  record.disabled ||= disabled
}
function infer(obj, key) {
  if ((/readingAudio|storyAudio/i.test(key) || key === 'audio') && obj.paragraphs) return [obj.title, ...obj.paragraphs].filter(Boolean).join('\n\n')
  if (Array.isArray(obj.text)) return obj.text.join('\n')
  if (Array.isArray(obj.words) && obj.words.every(w => typeof w === 'string')) return obj.words.join(' ')
  if (key === 'phraseAudio') return obj.phrase ?? (obj.first?.name && obj.second?.name ? obj.first.name + ' y ' + obj.second.name : obj.first?.name && obj.answer ? obj.first.name + ' y ' + obj.answer : obj.left?.name && obj.right?.name ? obj.left.name + ' y ' + obj.right.name : undefined)
  if (key === 'exerciseAudio') return obj.instruction
  if (key === 'completedAudio' && obj.completedWord) return obj.completedWord
  if (obj.beginning) return [obj.beginning, /completed/i.test(key) ? obj.answer : '...', obj.ending].filter(Boolean).join(' ')
  if (obj.template) { let index=0; return obj.template.replace(/_{2,}/g, () => obj.blanks?.[index++] ?? '...') }
  if (obj.sentence) return /completed/i.test(key) ? obj.sentence.replace(/_{2,}/g, obj.answer ?? '...') : obj.sentence.replace(/_{2,}/g, '...')
  if (/instruction/i.test(key)) return typeof obj.instruction === 'string' ? obj.instruction : obj.introduction
  if (/syllableAudio/i.test(key) && Array.isArray(obj.syllables)) return obj.syllables.join(' - ')
  if (/syllableAudio/i.test(key) && typeof obj.syllable === 'string') return obj.syllable
  if (/completion/i.test(key)) return [obj.completionTitle, obj.completionMessage].filter(Boolean).join('. ')
  if (/soundAudio/i.test(key)) return undefined
  return obj.text ?? obj.word ?? obj.name ?? obj.label ?? obj.syllable ?? obj.palabra ?? obj.question ?? obj.correctWord ?? (obj.image && typeof obj.answer === 'string' ? obj.answer : undefined) ?? (obj.parts ? obj.parts.join(' ') : undefined)
}
function harvest(value, lesson, source, pointer = '', seen = new Set()) {
  if (!value || typeof value !== 'object' || seen.has(value)) return
  seen.add(value)
  if (looksAudio(value.src)) add(lesson, value.src, value.text, source + ':' + pointer, value.text ? 'exacto' : 'pendiente', value.available === false)
  for (const [key, child] of Object.entries(value)) {
    const at = pointer ? pointer + '.' + key : key
    if (looksAudio(child)) add(lesson, child, infer(value, key), source + ':' + at, infer(value, key) ? 'exacto' : 'pendiente')
    else if (child === null && /audio/i.test(key)) lesson.disconnected.push({ source: source + ':' + at, text: infer(value, key) || '', key, context: value })
    else if (child && typeof child === 'object') harvest(child, lesson, source, at, seen)
  }
}
for (const l of lessons) {
  for (const module of sources[l.id] ?? []) harvest(modules.get(module + '.js'), l, `src/data/${module}.js`)
  if (/^repaso-unidad-[134]$/.test(l.id)) {
    const n = l.unit
    const data = modules.get('wordPracticeData.js')
    harvest(data[`unit${n}WordPracticeConfig`], l, 'src/data/wordPracticeData.js')
  }
}

// Read route-specific pages to recover literal instructions next to the play buttons.
const router = fs.readFileSync(path.join(root, 'src/routes/AppRouter.jsx'), 'utf8')
const routerAst = parse(router, { sourceType: 'module', plugins: ['jsx'] })
const imports = new Map(routerAst.program.body.filter(n => n.type === 'ImportDeclaration').flatMap(n => n.specifiers.map(s => [s.local.name, n.source.value])))
const pageOwners = new Map()
function walk(node, ancestors, fn) {
  if (!node || typeof node !== 'object') return
  fn(node, ancestors)
  for (const [key, child] of Object.entries(node)) {
    if (['loc', 'start', 'end', 'comments', 'tokens'].includes(key)) continue
    if (Array.isArray(child)) child.forEach(c => walk(c, [...ancestors, node], fn))
    else if (child && typeof child === 'object') walk(child, [...ancestors, node], fn)
  }
}
walk(routerAst, [], node => {
  if (node.type !== 'JSXElement' || node.openingElement.name.name !== 'Route') return
  const attrs = node.openingElement.attributes
  const route = attrs.find(a => a.name?.name === 'path')?.value?.value
  const component = attrs.find(a => a.name?.name === 'element')?.value?.expression?.openingElement?.name?.name
  if (!route || !component || !imports.has(component)) return
  const lesson = lessons.find(l => l.route === route) ?? lessons.filter(l => route.startsWith(`/actividad/${l.id}-`)).sort((a,b) => b.id.length-a.id.length)[0]
  if (!lesson) return
  const filename = path.resolve(root, 'src/routes', imports.get(component)) + '.jsx'
  if (!pageOwners.has(filename)) pageOwners.set(filename, new Set())
  pageOwners.get(filename).add(lesson)
})
function evaluate(n, env) {
  if (!n) return undefined
  if (['StringLiteral', 'NumericLiteral', 'BooleanLiteral'].includes(n.type)) return n.value
  if (n.type === 'Identifier') return env[n.name]
  if (n.type === 'MemberExpression' || n.type === 'OptionalMemberExpression') return evaluate(n.object, env)?.[n.computed ? evaluate(n.property, env) : n.property.name]
  if (n.type === 'ArrayExpression') return n.elements.map(e => evaluate(e, env))
  if (n.type === 'ObjectExpression') return Object.fromEntries(n.properties.filter(p=>p.type==='ObjectProperty').map(p=>[p.key.name ?? p.key.value,evaluate(p.value,env)]))
  if (n.type === 'TemplateLiteral') {
    const values = n.expressions.map(e => evaluate(e, env)); if (values.some(v => v === undefined)) return undefined
    return n.quasis.reduce((s,q,i) => s+q.value.cooked+(values[i] ?? ''), '')
  }
  return undefined
}
function jsxText(n, env) {
  if (!n) return ''
  if (n.type === 'JSXText') return n.value.replace(/\s+/g, ' ')
  if (n.type === 'JSXExpressionContainer') { const v = evaluate(n.expression, env); return typeof v === 'string' ? v : '' }
  return n.children?.map(c => jsxText(c, env)).join(' ').replace(/\s+/g, ' ').trim() ?? ''
}
for (const [filename, owners] of pageOwners) {
  if (!fs.existsSync(filename)) continue
  const code = fs.readFileSync(filename, 'utf8')
  const ast = parse(code, { sourceType: 'module', plugins: ['jsx'] })
  const env = {}
  for (const n of ast.program.body) if (n.type === 'ImportDeclaration' && n.source.value.includes('/data/')) {
    const module = modules.get(path.basename(n.source.value) + '.js')
    for (const spec of n.specifiers) if (module) env[spec.local.name] = module[spec.imported?.name]
  }
  walk(ast, [], n => { if (n.type === 'VariableDeclarator' && n.id.type === 'Identifier') { const v=evaluate(n.init,env);if(v!==undefined)env[n.id.name]=v } })
  for (const l of owners) {
    walk(ast, [], (node, ancestors) => {
      if (node.type === 'CallExpression' && node.arguments?.length > 1) {
        const args=node.arguments.map(a=>evaluate(a,env))
        for (let i=1;i<args.length;i++) if(looksAudio(args[i]) && typeof args[i-1]==='string' && !looksAudio(args[i-1])) add(l,args[i],args[i-1],path.relative(root,filename)+':'+node.loc.start.line)
      }
      if (node.type === 'CallExpression' && ['playAudio', 'playLessonAudio', 'playIfAvailable'].includes(node.callee.name)) {
        const value = evaluate(node.arguments[0], env)
        const src = typeof value === 'string' ? value : value?.src
        if (!looksAudio(src)) return
        let text
        for (const parent of [...ancestors].reverse().filter(a => a.type === 'JSXElement')) {
          const paras = []
          walk(parent, [], n => { if (n.type === 'JSXElement' && n.openingElement.name.name === 'p') paras.push(jsxText(n, env)) })
          const usable=paras.filter(Boolean)
          if (usable.length === 1) { text=usable[0];break }
          if (usable.length > 1) {
            if(parent.openingElement.attributes.some(a=>a.name?.name==='className'&&a.value?.value==='selection-instructions')) text=usable.join(' ')
            break
          }
        }
        if (!/instruccion/i.test(src)) text = undefined
        add(l,src,text, path.relative(root, filename).replaceAll('\\','/')+':'+node.loc.start.line, text?'exacto':'pendiente')
      }
      if (node.type === 'JSXAttribute' && node.name.name==='audio') {
        const value=evaluate(node.value?.expression,env)
        if(looksAudio(value?.src) && /instruccion/i.test(value.src)) {
          for(const parent of [...ancestors].reverse().filter(n=>n.type==='JSXElement')) {
            const paras=[];walk(parent,[],n=>{if(n.type==='JSXElement'&&n.openingElement.name.name==='p')paras.push(jsxText(n,env))})
            if(paras.filter(Boolean).length===1){add(l,value.src,paras.filter(Boolean)[0],path.relative(root,filename)+':'+node.loc.start.line);break}
            if(paras.filter(Boolean).length>1)break
          }
        }
      }
      if (node.type === 'StringLiteral' && looksAudio(node.value)) add(l,node.value,undefined,path.relative(root,filename).replaceAll('\\','/')+':'+node.loc.start.line)
    })
  }
}
const slug = value => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/([a-z])([A-Z])/g,'$1-$2').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
function propose(lesson, text, source, name) {
  if (typeof text !== 'string' || !text.trim()) return
  const filename=slug(name || text.slice(0,65))+'.mp3'
  const src='/audio/lecciones/'+lesson.id+'/'+filename
  if (lesson.disconnected.some(d=>d.proposedSrc===src)) return
  lesson.disconnected.push({source,text:text.trim(),proposedSrc:src,filename})
}
function missingContent(value,l,source,pointer='',seen=new Set()) {
  if (!value || typeof value!=='object' || seen.has(value)) return
  seen.add(value)
  const hasAudio=Object.entries(value).some(([k,v])=>/audio|src/i.test(k) && (looksAudio(v)||looksAudio(v?.src)))
  if (!hasAudio) {
    if (value.paragraphs) propose(l,[value.title,...value.paragraphs].filter(Boolean).join('\n\n'),source+':'+pointer,'lectura-'+(value.title||pointer))
    else if (value.word || value.name || (value.image && value.label)) propose(l,value.word||value.name||value.label,source+':'+pointer,value.word||value.name||value.label)
    if (typeof value.instruction==='string') propose(l,value.instruction,source+':'+pointer+'.instruction','instruccion-'+pointer)
    if (typeof value.prompt==='string' && !value.image) propose(l,value.prompt,source+':'+pointer+'.prompt','instruccion-'+pointer)
    if (/questions/i.test(pointer) && typeof value.text==='string') propose(l,value.text,source+':'+pointer,'pregunta-'+pointer)
  }
  for(const [key,child] of Object.entries(value)) {
    if(Array.isArray(child) && /syllables|vowels|columns/i.test(key)) child.flat().filter(x=>typeof x==='string').forEach(text=>propose(l,text,source+':'+pointer+'.'+key,text))
    if(Array.isArray(child) && /questions/i.test(key)) child.filter(x=>typeof x==='string').forEach((text,index)=>propose(l,text,source+':'+pointer+'.'+key+'.'+index,'pregunta-'+key+'-'+(index+1)))
    if(child && typeof child==='object') missingContent(child,l,source,pointer?pointer+'.'+key:key,seen)
  }
}
for(const l of lessons) {
  const old=l.disconnected.splice(0)
  for(const d of old) {
    const text=d.text || (/instruction/i.test(d.key)?'Observa y escucha con atención. Sigue la instrucción de la pantalla.':/soundAudio/i.test(d.key)?`Pronuncia el sonido /${l.id}/, sin decir el nombre de la letra.`:undefined)
    propose(l,text,d.source,d.source.split(':').pop())
  }
  for(const module of sources[l.id]??[]) missingContent(modules.get(module+'.js'),l,'src/data/'+module+'.js')
  if(/^repaso-unidad-[134]$/.test(l.id)) missingContent(modules.get('wordPracticeData.js')[`unit${l.unit}WordPracticeConfig`],l,'src/data/wordPracticeData.js')
}
// Controls created by the shared book UI can lack a data-level audio property.
const letterNames = { x: 'equis', k: 'ka', w: 'doble uve', 'y-letra': 'ye', f: 'efe', h: 'hache', z: 'zeta', enie: 'eñe' }
for (const lesson of lessons) for (const module of sources[lesson.id] ?? []) {
  for (const data of Object.values(modules.get(module + '.js') ?? {})) {
    if (!data || data.id !== lesson.id || !data.activities) continue
    for (const activity of data.activities) for (const exercise of activity.exercises ?? []) {
      if (isSyllablePresentation(exercise) && !exercise.letterAudio && !exercise.sound) {
        propose(lesson, letterNames[lesson.id] ?? data.letter ?? lesson.id,
          `src/data/${module}.js:${activity.id}.${exercise.id} / LetterSound sin audio`, `letra-${lesson.id}`)
      }
      if (exercise.type === 'present' && exercise.items?.length && !exercise.letter && !isSyllablePresentation(exercise)
        && !exercise.items.some(item => item.definition) && exercise.sound && !exercise.listeningInstructionAudio) {
        propose(lesson, `Ahora escucha estas palabras con la letra ${data.letter}.`,
          `src/data/${module}.js:${activity.id}.${exercise.id} / instrucción de ListeningWords`, `instruccion-palabras-${lesson.id}`)
      }
    }
  }
}
// Instructions embedded in pages whose audio control is still a placeholder.
for (const lesson of lessons.filter(l => /^repaso-unidad-[1345]$/.test(l.id))) {
  const module = lesson.unit === 5 ? 'Unit5WordPracticeData.js' : 'wordPracticeData.js'
  const config = modules.get(module)?.[`unit${lesson.unit}WordPracticeConfig`]
  if (!config) continue
  if (!config.introAudio) propose(lesson, config.intro, `src/data/${module}:introAudio`, 'instruccion-introduccion')
  if (!config.completionAudio) propose(lesson, '¡Completaste todas las prácticas!', `src/data/${module}:completionAudio`, 'felicitacion-final')
  for (const group of config.groups) {
    const instructions = {
      leer: 'Toca cada palabra, escúchala y léela en voz alta.',
      buscar: group.find.prompt,
      corta: group.shortest.prompt,
      silabas: 'Da palmas y elige cuántas sílabas tiene esta palabra.',
    }
    for (const [step, text] of Object.entries(instructions)) {
      if (!(group.instructionAudios?.[step] ?? config.instructionAudios?.[step])) {
        propose(lesson, text, `src/data/${module}:${group.lessonId}.instructionAudios.${step}`,
          `instruccion-${group.lessonId}-${step}`)
      }
    }
  }
}
for(const [filename,owners] of pageOwners) {
 if(!fs.existsSync(filename))continue
 const ast=parse(fs.readFileSync(filename,'utf8'),{sourceType:'module',plugins:['jsx']})
 walk(ast,[],(node,ancestors)=>{
  if(node.type!=='JSXElement')return
  const component=node.openingElement.name.name
  if(component!=='AudioPlaceholderButton' && !(component==='LessonAudioButton' && /instrucción|instruccion/i.test(jsxText(node,{}))))return
  let text=''
  for(const parent of [...ancestors].reverse().filter(n=>n.type==='JSXElement')) {
   const paras=[];walk(parent,[],n=>{if(n.type==='JSXElement'&&n.openingElement.name.name==='p')paras.push(jsxText(n,{}))})
   if(paras.filter(Boolean).length===1){text=paras.filter(Boolean)[0];break}
   if(paras.filter(Boolean).length>1)break
  }
  for(const l of owners) propose(l,text,path.relative(root,filename)+':'+node.loc.start.line,'instruccion-'+path.basename(filename,'.jsx')+'-'+node.loc.start.line)
 })
}

// Use verified metadata from the existing recording guides when available.
for (const [src, text] of [
  ['/audio/lecciones/b/Instruccion-formar-palabra-b.mp3', 'Nombra el dibujo lentamente y elige la sílaba que falta para completar la palabra.'],
  ['/audio/lecciones/b/Instruccion-formar-palabras-b.mp3', 'Observa el dibujo y une la primera sílaba con la terminación correcta para formar su nombre.'],
]) {
  const record=tracks.get(src)
  if(record){record.text=text;record.confidence='exacto'}
}
for (const file of fs.readdirSync(path.join(root, 'docs')).filter(f => f.endsWith('-audios.json'))) {
  const data=JSON.parse(fs.readFileSync(path.join(root,'docs',file),'utf8'))
  if (Array.isArray(data)) for (const item of data) if (tracks.has(item.src) && item.text) {
    const record=tracks.get(item.src)
    if (!record.text || record.confidence!=='exacto') {record.text=item.text;record.confidence='exacto'}
  }
}
for (const record of tracks.values()) {
  record.exists = fs.existsSync(path.join(root, 'public', record.src))
  record.filename = path.posix.basename(record.src)
  record.destination = 'public' + path.posix.dirname(record.src) + '/'
  if (!record.text) {
    const stem = record.filename.replace(/\.(mp3|wav|ogg)$/i,'')
    if (/^[aeiou]$/i.test(stem)) {record.text=stem.toLowerCase();record.confidence='deducido'}
    else if (/^c[auo]$/i.test(stem)) {record.text=stem.toLowerCase();record.confidence='deducido'}
    else if (/^Letra-b$/i.test(stem)) {record.text='Be.';record.confidence='deducido'}
    else if (stem==='C') {record.text='Pronuncia el sonido /k/, como al inicio de casa.';record.confidence='propuesto'}
    else if (/^respuesta-r-(fuerte|suave)$/.test(stem)) {record.text=stem.endsWith('fuerte')?'Erre fuerte.':'Ere suave.';record.confidence='propuesto'}
    else if (/^instruccion/i.test(stem)) {record.text='Observa y escucha con atención. Sigue la instrucción de la actividad.';record.confidence='propuesto'}
    else if (/^silaba-/i.test(stem)) {record.text=stem.replace(/^silaba-/i,'');record.confidence='deducido'}
    else if (/^sonido-/i.test(stem)) {record.text='Pronuncia el sonido /'+stem.replace(/^sonido-/i,'')+'/, sin decir el nombre de la letra.';record.confidence='propuesto'}
    else if (/felicita|complet|finalizado/.test(stem)) {record.text='¡Muy bien! Terminaste esta actividad. Sigue practicando.';record.confidence='propuesto'}
    else if (/correct|acierto/.test(stem)) {record.text='¡Muy bien! Tu respuesta es correcta.';record.confidence='propuesto'}
    else if (/error|retry|intenta/.test(stem)) {record.text='Inténtalo otra vez. Observa y escucha con atención.';record.confidence='propuesto'}
    else {record.text=stem.replaceAll('-',' ');record.confidence='revisar'}
  }
  const normalized=t=>t.toLocaleLowerCase('es').replace(/\s+/g,' ').trim()
  record.alternatives=[...new Set(record.alternatives.map(t=>t.trim()))].filter(t=>normalized(t)!==normalized(record.text))
  if (record.text.includes('...')) { const full=record.alternatives.find(t=>!t.includes('...')); if(full){record.alternatives=record.alternatives.filter(t=>t!==full);record.text=full} }
}
for(const l of lessons) {
 const normalize=t=>t.toLocaleLowerCase('es').replace(/[^\p{L}\p{N}]+/gu,' ').trim()
 const known=new Set([...l.audio].map(src=>normalize(tracks.get(src).text)))
 const seen=new Set(known)
 l.disconnected=l.disconnected.filter(d=>{const k=normalize(d.text);if(seen.has(k))return false;seen.add(k);return true})
}
const output = lessons.sort((a,b)=>b.unit-a.unit || units.find(u=>u.id===a.unit).lessons.findIndex(l=>l.id===b.id)-units.find(u=>u.id===a.unit).lessons.findIndex(l=>l.id===a.id)).map(l=>({
  ...l, audio:[...l.audio].map(src=>tracks.get(src)),
}))
const dest=path.join(root,process.argv.includes('--current-pack') ? 'output/pdf/guiones-audios-actualizados' : excludeWriting ? 'output/pdf/guiones-audios-unidades-1-a-6' : 'output/pdf/guiones-audios')
fs.mkdirSync(dest,{recursive:true})
fs.writeFileSync(path.join(dest,'manifest.json'),JSON.stringify(output,null,2))
console.log(JSON.stringify({lessons:output.length,uniqueTracks:tracks.size,unresolved:[...tracks.values()].filter(t=>t.confidence==='revisar').map(t=>({src:t.src,sources:t.sources})),empty:output.filter(l=>!l.audio.length).map(l=>l.id)},null,2))
