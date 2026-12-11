/*
SUME DOCBLOCK

Nombre: sprites
Tipo: Salida

Entradas:
- El documento y la ventana (para crear imágenes y lienzos auxiliares) y la
  lista de sprites a cargar (rutas relativas a assets/sprites/, sin extensión).

Acciones:
- Carga los sprites WebP en segundo plano y los dibuja anclados por los pies,
  a una altura en píxeles de escena, con volteo opcional. Guarda copias ya
  reducidas al tamaño real en pantalla (alturas redondeadas a 8 px), y
  siluetas de un color (destello blanco), para no escalar imágenes grandes
  en cada fotograma.
  Si un sprite no está listo, dibujarSprite devuelve false y quien llama usa
  su dibujo por código: nunca se ve un hueco.

Salidas:
- cargarSprites(documento, ventana, nombres), fijarResolucion(px por unidad),
  spriteListo(nombre), imagenSprite(nombre), copiaSprite(nombre, alto, color), dibujarSprite(nombre, x, y, opciones): boolean.
*/

import { pincel } from './pincel.js';

const RUTA = './assets/sprites/';
const PASO_ALTURA = 8;
const imagenes = new Map();
const copias = new Map();
let documentoActual = null;
let resolucion = 1;

/** Píxeles reales por píxel de escena (escala de cámara × densidad). Vacía la caché si cambia. */
export function fijarResolucion(r) {
  if (Math.abs(r - resolucion) < 0.001) return;
  resolucion = r;
  copias.clear();
}

export function cargarSprites(documento, ventana, nombres) {
  if (typeof ventana.Image !== 'function') return; // sin navegador (pruebas): solo dibujo por código
  documentoActual = documento;
  for (const nombre of nombres) {
    if (imagenes.has(nombre)) continue;
    const img = new ventana.Image();
    img.decoding = 'async';
    img.src = `${RUTA}${nombre}.webp`;
    imagenes.set(nombre, img);
  }
}

export function spriteListo(nombre) {
  const img = imagenes.get(nombre);
  return Boolean(img && img.complete && img.naturalWidth > 0);
}

function copiaReducida(nombre, alto, color) {
  const img = imagenes.get(nombre);
  if (typeof documentoActual?.createElement !== 'function') return img;
  const altoPx = Math.max(PASO_ALTURA, Math.round(alto * resolucion / PASO_ALTURA) * PASO_ALTURA);
  const clave = `${nombre}|${altoPx}|${color ?? ''}`;
  if (copias.has(clave)) return copias.get(clave);
  const lienzo = documentoActual.createElement('canvas');
  lienzo.height = altoPx;
  lienzo.width = Math.max(1, Math.round(img.naturalWidth * altoPx / img.naturalHeight));
  const ctx = lienzo.getContext('2d');
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, 0, 0, lienzo.width, lienzo.height);
  if (color) {
    ctx.globalCompositeOperation = 'source-in';
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, lienzo.width, lienzo.height);
  }
  copias.set(clave, lienzo);
  return lienzo;
}

/** La imagen original del sprite (para medir su lámina), o null si no está lista. */
export function imagenSprite(nombre) {
  return spriteListo(nombre) ? imagenes.get(nombre) : null;
}

/** La copia reducida del sprite para esa altura (y color de silueta), o null si no está lista. La marioneta recorta de ella sus piezas. */
export function copiaSprite(nombre, alto, color = null) {
  return spriteListo(nombre) ? copiaReducida(nombre, alto, color) : null;
}

/**
 * Dibuja el sprite con sus pies en (x, y).
 * @param {object} o  { alto (px de escena), ancho (opcional: estira), voltear, ancla (0..1 de la altura donde están los pies), color (silueta),
 *                     angulo (gira alrededor del ancla), aplanar (estrecha en horizontal, para perspectiva) }
 */
export function dibujarSprite(nombre, x, y, { alto, ancho: anchoFijo = null, voltear = false, ancla = 0.96, color = null, angulo = 0, aplanar = 1 } = {}) {
  if (!spriteListo(nombre)) return false;
  const img = imagenes.get(nombre);
  const ancho = anchoFijo ?? img.naturalWidth * alto / img.naturalHeight;
  const g = pincel();
  g.save();
  g.translate(x, y);
  if (voltear) g.scale(-1, 1);
  if (aplanar !== 1) g.scale(aplanar, 1);
  if (angulo) g.rotate(angulo);
  g.drawImage(copiaReducida(nombre, alto, color), -ancho / 2, -alto * ancla, ancho, alto);
  g.restore();
  return true;
}
