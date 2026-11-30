import { audioFileAliases } from './audioFileAliases.js'
import { suppliedAudioFiles } from './suppliedAudioFiles.js'

export const sharedInstructionSources = {
  "/audio/lecciones/repaso-unidad-5/instruccion-unit5practice-groups-0-shortest.mp3": "/audio/instrucciones/INS-002.mp3",
  "/audio/lecciones/repaso-unidad-4/instruccion-groups-0-shortest.mp3": "/audio/instrucciones/INS-002.mp3",
  "/audio/lecciones/repaso-unidad-3/instruccion-groups-0-shortest.mp3": "/audio/instrucciones/INS-002.mp3",
  "/audio/lecciones/repaso-unidad-2/instruccion-unit2practice-groups-0-shortest.mp3": "/audio/instrucciones/INS-002.mp3",
  "/audio/lecciones/repaso-unidad-1/instruccion-groups-0-shortest.mp3": "/audio/instrucciones/INS-002.mp3",
  "/audio/lecciones/repaso-unidad-5/instruccion-introduccion.mp3": "/audio/instrucciones/INS-003.mp3",
  "/audio/lecciones/repaso-unidad-4/instruccion-introduccion.mp3": "/audio/instrucciones/INS-003.mp3",
  "/audio/lecciones/repaso-unidad-3/instruccion-introduccion.mp3": "/audio/instrucciones/INS-003.mp3",
  "/audio/lecciones/repaso-unidad-5/instruccion-g-leer.mp3": "/audio/instrucciones/INS-004.mp3",
  "/audio/lecciones/repaso-unidad-4/instruccion-f-leer.mp3": "/audio/instrucciones/INS-004.mp3",
  "/audio/lecciones/repaso-unidad-3/instruccion-b-leer.mp3": "/audio/instrucciones/INS-004.mp3",
  "/audio/lecciones/repaso-unidad-1/instruccion-m-leer.mp3": "/audio/instrucciones/INS-004.mp3",
  "/audio/lecciones/repaso-unidad-5/instruccion-g-silabas.mp3": "/audio/instrucciones/INS-005.mp3",
  "/audio/lecciones/repaso-unidad-4/instruccion-f-silabas.mp3": "/audio/instrucciones/INS-005.mp3",
  "/audio/lecciones/repaso-unidad-3/instruccion-b-silabas.mp3": "/audio/instrucciones/INS-005.mp3",
  "/audio/lecciones/repaso-unidad-1/instruccion-m-silabas.mp3": "/audio/instrucciones/INS-005.mp3",
  "/audio/lecciones/gl/instruccion-combinacion-gloton.mp3": "/audio/instrucciones/INS-014.mp3",
  "/audio/lecciones/gl/instruccion-combinacion-aglutinar.mp3": "/audio/instrucciones/INS-014.mp3",
  "/audio/lecciones/gl/instruccion-combinacion-manglares.mp3": "/audio/instrucciones/INS-014.mp3",
  "/audio/lecciones/gl/instruccion-combinacion-glenda.mp3": "/audio/instrucciones/INS-014.mp3",
  "/audio/lecciones/gl/instruccion-combinacion-jungla.mp3": "/audio/instrucciones/INS-014.mp3",
  "/audio/lecciones/gl/instruccion-sustituir-gloton.mp3": "/audio/instrucciones/INS-017.mp3",
  "/audio/lecciones/gl/instruccion-sustituir-jungla.mp3": "/audio/instrucciones/INS-017.mp3",
  "/audio/lecciones/gl/instruccion-oracion-jungla.mp3": "/audio/instrucciones/INS-018.mp3",
  "/audio/lecciones/gl/instruccion-oracion-regla.mp3": "/audio/instrucciones/INS-018.mp3",
  "/audio/lecciones/gl/instruccion-oracion-globo.mp3": "/audio/instrucciones/INS-018.mp3",
  "/audio/lecciones/gl/instruccion-oracion-gladiolas.mp3": "/audio/instrucciones/INS-018.mp3",
  "/audio/lecciones/z/instruccion-rectangulo-zeta.mp3": "/audio/instrucciones/INS-054.mp3",
  "/audio/lecciones/z/instruccion-rectangulo-zona.mp3": "/audio/instrucciones/INS-054.mp3",
  "/audio/lecciones/z/instruccion-rectangulo-pezunia.mp3": "/audio/instrucciones/INS-054.mp3",
  "/audio/lecciones/z/instruccion-rectangulo-chorizo.mp3": "/audio/instrucciones/INS-054.mp3",
  "/audio/lecciones/z/instruccion-rectangulo-pereza.mp3": "/audio/instrucciones/INS-054.mp3",
  "/audio/lecciones/z/instruccion-rectangulo-lechuza.mp3": "/audio/instrucciones/INS-054.mp3",
  "/audio/lecciones/z/instruccion-imagen-cabeza.mp3": "/audio/instrucciones/INS-055.mp3",
  "/audio/lecciones/z/instruccion-imagen-pozo.mp3": "/audio/instrucciones/INS-055.mp3",
  "/audio/lecciones/z/instruccion-imagen-taza.mp3": "/audio/instrucciones/INS-055.mp3",
  "/audio/lecciones/z/instruccion-imagen-zancudo.mp3": "/audio/instrucciones/INS-055.mp3",
  "/audio/lecciones/z/instruccion-imagen-zeta.mp3": "/audio/instrucciones/INS-055.mp3",
  "/audio/lecciones/z/instruccion-imagen-erizo.mp3": "/audio/instrucciones/INS-055.mp3",
  "/audio/lecciones/z/instruccion-ejemplo-azul.mp3": "/audio/instrucciones/INS-056.mp3",
  "/audio/lecciones/z/instruccion-formar-letras.mp3": "/audio/instrucciones/INS-056.mp3",
  "/audio/lecciones/h/instruccion-silaba-buho.mp3": "/audio/instrucciones/INS-063.mp3",
  "/audio/lecciones/h/instruccion-silaba-hacha.mp3": "/audio/instrucciones/INS-063.mp3",
  "/audio/lecciones/h/instruccion-silaba-hamaca.mp3": "/audio/instrucciones/INS-063.mp3",
  "/audio/lecciones/h/instruccion-silaba-cohete.mp3": "/audio/instrucciones/INS-063.mp3",
  "/audio/lecciones/h/instruccion-imagen-huevo.mp3": "/audio/instrucciones/INS-066.mp3",
  "/audio/lecciones/h/instruccion-imagen-hoja.mp3": "/audio/instrucciones/INS-066.mp3",
  "/audio/lecciones/enie/instruccion-posicion-punio.mp3": "/audio/instrucciones/INS-109.mp3",
  "/audio/lecciones/enie/instruccion-posicion-pinia.mp3": "/audio/instrucciones/INS-109.mp3",
  "/audio/lecciones/enie/instruccion-posicion-cania.mp3": "/audio/instrucciones/INS-109.mp3",
  "/audio/lecciones/enie/instruccion-posicion-lenia.mp3": "/audio/instrucciones/INS-109.mp3",
  "/audio/lecciones/enie/instruccion-posicion-monio.mp3": "/audio/instrucciones/INS-109.mp3",
  "/audio/lecciones/enie/instruccion-posicion-arania.mp3": "/audio/instrucciones/INS-109.mp3",
  "/audio/lecciones/enie/instruccion-rima-pestania.mp3": "/audio/instrucciones/INS-110.mp3",
  "/audio/lecciones/enie/instruccion-rima-panial.mp3": "/audio/instrucciones/INS-110.mp3",
  "/audio/lecciones/enie/instruccion-rima-pinia.mp3": "/audio/instrucciones/INS-110.mp3",
  "/audio/lecciones/enie/instruccion-quitar-arania.mp3": "/audio/instrucciones/INS-114.mp3",
  "/audio/lecciones/enie/instruccion-quitar-piniata.mp3": "/audio/instrucciones/INS-114.mp3",
  "/audio/lecciones/enie/instruccion-quitar-montania.mp3": "/audio/instrucciones/INS-114.mp3",
  "/audio/lecciones/enie/instruccion-silaba-otonio.mp3": "/audio/instrucciones/INS-118.mp3",
  "/audio/lecciones/enie/instruccion-silaba-meniique.mp3": "/audio/instrucciones/INS-118.mp3",
  "/audio/lecciones/enie/instruccion-silaba-munieca.mp3": "/audio/instrucciones/INS-118.mp3",
  "/audio/lecciones/enie/instruccion-silaba-piniata.mp3": "/audio/instrucciones/INS-118.mp3",
  "/audio/lecciones/enie/instruccion-completar-lenia.mp3": "/audio/instrucciones/INS-124.mp3",
  "/audio/lecciones/enie/instruccion-completar-ninio.mp3": "/audio/instrucciones/INS-124.mp3",
  "/audio/lecciones/enie/instruccion-completar-piniata.mp3": "/audio/instrucciones/INS-124.mp3",
  "/audio/lecciones/enie/instruccion-completar-cabania.mp3": "/audio/instrucciones/INS-124.mp3",
  "/audio/lecciones/rr/instruccion-silaba-barro.mp3": "/audio/instrucciones/INS-133.mp3",
  "/audio/lecciones/rr/instruccion-silaba-jarra.mp3": "/audio/instrucciones/INS-133.mp3",
  "/audio/lecciones/rr/instruccion-silaba-barrido.mp3": "/audio/instrucciones/INS-133.mp3",
  "/audio/lecciones/rr/instruccion-silaba-corre.mp3": "/audio/instrucciones/INS-133.mp3",
  "/audio/lecciones/rr/instruccion-silaba-serrucho.mp3": "/audio/instrucciones/INS-133.mp3",
  "/audio/lecciones/rr/instruccion-silaba-furrito.mp3": "/audio/instrucciones/INS-133.mp3",
  "/audio/lecciones/rr/instruccion-silaba-sorre.mp3": "/audio/instrucciones/INS-133.mp3",
  "/audio/lecciones/rr/instruccion-silaba-lerro.mp3": "/audio/instrucciones/INS-133.mp3",
  "/audio/lecciones/rr/instruccion-silaba-darra.mp3": "/audio/instrucciones/INS-133.mp3",
  "/audio/lecciones/rr/instruccion-silaba-burru.mp3": "/audio/instrucciones/INS-133.mp3",
  "/audio/lecciones/rr/instruccion-completar-carreta.mp3": "/audio/instrucciones/INS-135.mp3",
  "/audio/lecciones/rr/instruccion-completar-perrita.mp3": "/audio/instrucciones/INS-135.mp3",
  "/audio/lecciones/rr/instruccion-completar-carrera.mp3": "/audio/instrucciones/INS-135.mp3",
  "/audio/lecciones/rr/instruccion-completar-burro.mp3": "/audio/instrucciones/INS-135.mp3",
  "/audio/lecciones/rr/instruccion-completar-carro.mp3": "/audio/instrucciones/INS-135.mp3",
  "/audio/lecciones/rr/instruccion-completar-jarra.mp3": "/audio/instrucciones/INS-135.mp3",
  "/audio/lecciones/rr/instruccion-nombre-carro.mp3": "/audio/instrucciones/INS-137.mp3",
  "/audio/lecciones/rr/instruccion-nombre-chorro.mp3": "/audio/instrucciones/INS-137.mp3",
  "/audio/lecciones/rr/instruccion-nombre-barrer.mp3": "/audio/instrucciones/INS-137.mp3",
  "/audio/lecciones/rr/instruccion-nombre-carreta.mp3": "/audio/instrucciones/INS-137.mp3",
  "/audio/lecciones/v/instruccion-silabas-v.mp3": "/audio/instrucciones/INS-152.mp3",
  "/audio/lecciones/ch/instruccion-silabas-ch.mp3": "/audio/instrucciones/INS-152.mp3",
  "/audio/lecciones/tr/instruccion-silabas-tr.mp3": "/audio/instrucciones/INS-152.mp3",
  "/audio/lecciones/f/instruccion-pareja-foca.mp3": "/audio/instrucciones/INS-158.mp3",
  "/audio/lecciones/f/instruccion-pareja-faro.mp3": "/audio/instrucciones/INS-158.mp3",
  "/audio/lecciones/f/instruccion-pareja-fideos.mp3": "/audio/instrucciones/INS-158.mp3",
  "/audio/lecciones/f/instruccion-clasificar-perfume.mp3": "/audio/instrucciones/INS-162.mp3",
  "/audio/lecciones/f/instruccion-clasificar-flauta.mp3": "/audio/instrucciones/INS-162.mp3",
  "/audio/lecciones/f/instruccion-clasificar-elefante.mp3": "/audio/instrucciones/INS-162.mp3",
  "/audio/lecciones/f/instruccion-clasificar-fiebre.mp3": "/audio/instrucciones/INS-162.mp3",
  "/audio/lecciones/f/instruccion-clasificar-fogata.mp3": "/audio/instrucciones/INS-162.mp3",
  "/audio/lecciones/f/instruccion-posicion-foco.mp3": "/audio/instrucciones/INS-163.mp3",
  "/audio/lecciones/f/instruccion-posicion-sofa.mp3": "/audio/instrucciones/INS-163.mp3",
  "/audio/lecciones/f/instruccion-posicion-cafe.mp3": "/audio/instrucciones/INS-163.mp3",
  "/audio/lecciones/f/instruccion-posicion-faro.mp3": "/audio/instrucciones/INS-163.mp3",
  "/audio/lecciones/f/instruccion-silaba-farol.mp3": "/audio/instrucciones/INS-168.mp3",
  "/audio/lecciones/f/instruccion-silaba-feria.mp3": "/audio/instrucciones/INS-168.mp3",
  "/audio/lecciones/f/instruccion-silaba-firma.mp3": "/audio/instrucciones/INS-168.mp3",
  "/audio/lecciones/f/instruccion-silaba-fuente.mp3": "/audio/instrucciones/INS-168.mp3",
  "/audio/lecciones/f/instruccion-reconocer-jefa.mp3": "/audio/instrucciones/INS-168.mp3",
  "/audio/lecciones/f/instruccion-reconocer-futuro.mp3": "/audio/instrucciones/INS-168.mp3",
  "/audio/lecciones/f/instruccion-reconocer-fino.mp3": "/audio/instrucciones/INS-168.mp3",
  "/audio/lecciones/f/instruccion-reconocer-profe.mp3": "/audio/instrucciones/INS-168.mp3",
  "/audio/lecciones/f/instruccion-reconocer-foco.mp3": "/audio/instrucciones/INS-168.mp3",
  "/audio/lecciones/f/instruccion-reconocer-feo.mp3": "/audio/instrucciones/INS-168.mp3",
  "/audio/lecciones/f/instruccion-reconocer-fama.mp3": "/audio/instrucciones/INS-168.mp3",
  "/audio/lecciones/f/instruccion-reconocer-fosforo.mp3": "/audio/instrucciones/INS-168.mp3",
  "/audio/lecciones/f/instruccion-reconocer-fibra.mp3": "/audio/instrucciones/INS-168.mp3",
  "/audio/lecciones/f/instruccion-reconocer-fuerte.mp3": "/audio/instrucciones/INS-168.mp3",
  "/audio/lecciones/f/instruccion-nombre-faro.mp3": "/audio/instrucciones/INS-170.mp3",
  "/audio/lecciones/f/instruccion-nombre-fila.mp3": "/audio/instrucciones/INS-170.mp3",
  "/audio/lecciones/f/instruccion-nombre-fabi.mp3": "/audio/instrucciones/INS-170.mp3",
  "/audio/lecciones/f/instruccion-nombre-felipe.mp3": "/audio/instrucciones/INS-170.mp3",
  "/audio/lecciones/f/instruccion-nombre-foca.mp3": "/audio/instrucciones/INS-170.mp3",
  "/audio/lecciones/f/instruccion-nombre-firma.mp3": "/audio/instrucciones/INS-170.mp3",
  "/audio/lecciones/cr/instruccion-formar-oraciones-cr.mp3": "/audio/instrucciones/INS-181.mp3",
  "/audio/lecciones/br/instruccion-formar-oraciones-br.mp3": "/audio/instrucciones/INS-181.mp3",
  "/audio/lecciones/bl/instruccion-formar-oraciones-bl.mp3": "/audio/instrucciones/INS-181.mp3",
  "/audio/lecciones/pr/instruccion-formar-oraciones-pr.mp3": "/audio/instrucciones/INS-181.mp3",
  "/audio/lecciones/t/instruccion-formar-oraciones-t.mp3": "/audio/instrucciones/INS-181.mp3"
}
export const sharedInstructionTracks = [
  {
    "id": "INS-002",
    "src": "/audio/instrucciones/INS-002.mp3",
    "text": "¿Cuál es la palabra más corta?",
    "category": "Instrucciones",
    "available": true
  },
  {
    "id": "INS-003",
    "src": "/audio/instrucciones/INS-003.mp3",
    "text": "Elige un grupo. Lee las palabras y completa los retos.",
    "category": "Instrucciones",
    "available": true
  },
  {
    "id": "INS-004",
    "src": "/audio/instrucciones/INS-004.mp3",
    "text": "Toca cada palabra, escúchala y léela en voz alta.",
    "category": "Instrucciones",
    "available": true
  },
  {
    "id": "INS-005",
    "src": "/audio/instrucciones/INS-005.mp3",
    "text": "Da palmas y elige cuántas sílabas tiene esta palabra.",
    "category": "Instrucciones",
    "available": true
  },
  {
    "id": "INS-014",
    "src": "/audio/instrucciones/INS-014.mp3",
    "text": "Lee la palabra. Selecciona la combinación glo, gle, gla o glu que contiene. Mira el ejemplo.",
    "category": "Instrucciones",
    "available": true
  },
  {
    "id": "INS-017",
    "src": "/audio/instrucciones/INS-017.mp3",
    "text": "Cambia la sílaba con gl por otra y forma una nueva palabra. Selecciona la palabra nueva.",
    "category": "Instrucciones",
    "available": true
  },
  {
    "id": "INS-018",
    "src": "/audio/instrucciones/INS-018.mp3",
    "text": "Lee y escucha la oración. Complétala con una de las palabras del recuadro.",
    "category": "Instrucciones",
    "available": true
  },
  {
    "id": "INS-054",
    "src": "/audio/instrucciones/INS-054.mp3",
    "text": "Lee las palabras de los rectángulos. Selecciona la sílaba con z que aparezca en cada palabra.",
    "category": "Instrucciones",
    "available": true
  },
  {
    "id": "INS-055",
    "src": "/audio/instrucciones/INS-055.mp3",
    "text": "Observa el dibujo. Lee cada palabra y selecciona la que lo representa.",
    "category": "Instrucciones",
    "available": true
  },
  {
    "id": "INS-056",
    "src": "/audio/instrucciones/INS-056.mp3",
    "text": "Nombra cada dibujo lentamente. Repite e identifica cada uno de los sonidos que la forman. Selecciona, en orden, la letra que representa cada sonido. Practica con el ejemplo.",
    "category": "Instrucciones",
    "available": true
  },
  {
    "id": "INS-063",
    "src": "/audio/instrucciones/INS-063.mp3",
    "text": "Lee la palabra y selecciona la sílaba que contiene la letra h.",
    "category": "Instrucciones",
    "available": true
  },
  {
    "id": "INS-066",
    "src": "/audio/instrucciones/INS-066.mp3",
    "text": "Observa la imagen y selecciona la palabra que le corresponde.",
    "category": "Instrucciones",
    "available": true
  },
  {
    "id": "INS-109",
    "src": "/audio/instrucciones/INS-109.mp3",
    "text": "Escucha y pronuncia despacio la palabra. Cada casilla representa un sonido. Selecciona dónde escuchas el sonido de la letra ñ.",
    "category": "Instrucciones",
    "available": true
  },
  {
    "id": "INS-110",
    "src": "/audio/instrucciones/INS-110.mp3",
    "text": "Escucha los nombres. Selecciona el dibujo cuyo nombre rima con el de arriba.",
    "category": "Instrucciones",
    "available": true
  },
  {
    "id": "INS-114",
    "src": "/audio/instrucciones/INS-114.mp3",
    "text": "Escucha la palabra. Selecciona las sílabas que quedan al quitar la sílaba que contiene Ñ. Léelas en orden.",
    "category": "Instrucciones",
    "available": true
  },
  {
    "id": "INS-118",
    "src": "/audio/instrucciones/INS-118.mp3",
    "text": "Lee y escucha la palabra. Selecciona la combinación de Ñ con una vocal que encuentres.",
    "category": "Instrucciones",
    "available": true
  },
  {
    "id": "INS-124",
    "src": "/audio/instrucciones/INS-124.mp3",
    "text": "Escucha el nombre del dibujo y selecciona la sílaba que falta para completar la palabra.",
    "category": "Instrucciones",
    "available": true
  },
  {
    "id": "INS-133",
    "src": "/audio/instrucciones/INS-133.mp3",
    "text": "Lee la palabra. Selecciona la sílaba con rr que aparece en ella.",
    "category": "Instrucciones",
    "available": true
  },
  {
    "id": "INS-135",
    "src": "/audio/instrucciones/INS-135.mp3",
    "text": "Nombra el dibujo lentamente. Identifica la sílaba con rr y selecciona la que falta para completar la palabra.",
    "category": "Instrucciones",
    "available": true
  },
  {
    "id": "INS-137",
    "src": "/audio/instrucciones/INS-137.mp3",
    "text": "Observa el dibujo y selecciona la palabra que le corresponde.",
    "category": "Instrucciones",
    "available": true
  },
  {
    "id": "INS-152",
    "src": "/audio/instrucciones/INS-152.mp3",
    "text": "Observa la imagen, escucha la palabra y selecciona la sílaba con la que comienza.",
    "category": "Instrucciones",
    "available": true
  },
  {
    "id": "INS-158",
    "src": "/audio/instrucciones/INS-158.mp3",
    "text": "Escucha los nombres y elige el dibujo que comienza con los mismos dos sonidos.",
    "category": "Instrucciones",
    "available": true
  },
  {
    "id": "INS-162",
    "src": "/audio/instrucciones/INS-162.mp3",
    "text": "Escucha la palabra. ¿El sonido de F está al inicio o en medio?",
    "category": "Instrucciones",
    "available": true
  },
  {
    "id": "INS-163",
    "src": "/audio/instrucciones/INS-163.mp3",
    "text": "Escucha y pronuncia despacio la palabra. Cada casilla representa un sonido. Selecciona dónde escuchas el sonido de la letra f.",
    "category": "Instrucciones",
    "available": true
  },
  {
    "id": "INS-168",
    "src": "/audio/instrucciones/INS-168.mp3",
    "text": "Lee y escucha la palabra. Selecciona la combinación de F con una vocal que encuentres.",
    "category": "Instrucciones",
    "available": true
  },
  {
    "id": "INS-170",
    "src": "/audio/instrucciones/INS-170.mp3",
    "text": "Escucha los nombres y selecciona la palabra que corresponde al dibujo.",
    "category": "Instrucciones",
    "available": true
  },
  {
    "id": "INS-181",
    "src": "/audio/instrucciones/INS-181.mp3",
    "text": "Toca las palabras en orden para formar la oración correcta.",
    "category": "Instrucciones",
    "available": true
  }
]

export const resolveSharedAudio = src => {
  const seen = new Set()
  while (!seen.has(src)) {
    seen.add(src)
    const next = audioFileAliases[src] ?? sharedInstructionSources[src]
    if (!next) break
    src = next
  }
  return src
}
export const isSharedAudio = src => sharedInstructionTracks.some(track => track.src === resolveSharedAudio(src))
export const isSuppliedAudio = src => suppliedAudioFiles.includes(resolveSharedAudio(src))
export const findSharedInstruction = text => sharedInstructionTracks.find(track => track.text === text)
