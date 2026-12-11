/*
SUME DOCBLOCK

Nombre: marioneta
Tipo: Salida

Entradas:
- El nombre de un sprite, dónde y cómo dibujarlo (como dibujarSprite) y su
  movimiento { fase, andar, t }: fase del ciclo de pasos (radianes), cuánto
  anda (0 quieto … 1 andando) y el reloj.

Acciones:
- Si el sprite tiene rig (rigs.js), lo dibuja por piezas, como una marioneta
  de recortes: recorta pies y brazos de la copia reducida del sprite y los
  mueve. Al andar, los pies dan pasos alternos (se levantan y avanzan un
  poco) y los brazos se balancean al revés que los pies; quieto, los brazos
  se mecen apenas. Las piezas van detrás del cuerpo, así nunca se ve el corte.
- La sombra que trae pintada el dibujo se queda en el suelo: al recortar un
  pie, lo semitransparente (sombra) se queda en el cuerpo y lo opaco va al pie.
- Las piezas se recortan una vez por copia reducida y se guardan.
- Sin rig, sin lienzo o si el navegador no deja leer píxeles, dibuja el
  sprite entero con dibujarSprite: nunca se ve un hueco.

Salidas:
- dibujarMarioneta(nombre, x, y, opciones, movimiento): boolean.
*/

import { pincel } from './pincel.js';
import { dibujarSprite, copiaSprite } from './sprites.js';
import { RIGS } from './rigs.js';

const UMBRAL_SOMBRA = 190;   // alfa: por debajo es sombra pintada (se queda en el suelo)
const ALZAR = 0.07;          // cuánto sube un pie al dar el paso (fracción de la altura)
const ZANCADA = 0.035;       // cuánto avanza/retrocede un pie (fracción de la altura)
const GIRO_BRAZO = 0.5;      // balanceo de los brazos al andar (radianes)
const MECER_BRAZO = 0.06;    // balanceo de los brazos quieto (radianes)

const piezasPorCopia = new WeakMap();

function caja(rect, w, h) {
  const x = Math.floor(rect[0] * w), y = Math.floor(rect[1] * h);
  return { x, y, w: Math.max(1, Math.ceil(rect[2] * w) - x), h: Math.max(1, Math.ceil(rect[3] * h) - y) };
}

function lienzo(documento, w, h) {
  const c = documento.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

/** Copia la región de `origen` en un lienzo nuevo. */
function recorte(documento, origen, r) {
  const c = lienzo(documento, r.w, r.h);
  c.getContext('2d').drawImage(origen, r.x, r.y, r.w, r.h, 0, 0, r.w, r.h);
  return c;
}

/** Deja en `c` solo los píxeles cuyo alfa cumpla `quedarse(alfa)`. */
function filtrarAlfa(c, x, y, w, h, quedarse) {
  const ctx = c.getContext('2d');
  const datos = ctx.getImageData(x, y, w, h);
  const p = datos.data;
  for (let i = 3; i < p.length; i += 4) if (!quedarse(p[i])) p[i] = 0;
  ctx.putImageData(datos, x, y);
}

function construirPiezas(copia, rig) {
  const documento = copia.ownerDocument;
  const { width: w, height: h } = copia;
  const cuerpo = lienzo(documento, w, h);
  const ctx = cuerpo.getContext('2d');
  ctx.drawImage(copia, 0, 0);
  const pies = (rig.pies ?? []).map(rect => {
    const r = caja(rect, w, h);
    const pieza = recorte(documento, copia, r);
    filtrarAlfa(pieza, 0, 0, r.w, r.h, a => a >= UMBRAL_SOMBRA);
    filtrarAlfa(cuerpo, r.x, r.y, r.w, r.h, a => a < UMBRAL_SOMBRA);
    return { r, pieza };
  });
  const brazos = (rig.brazos ?? []).map(({ caja: rect, hombro }) => {
    const r = caja(rect, w, h);
    const pieza = recorte(documento, copia, r);
    ctx.clearRect(r.x, r.y, r.w, r.h);
    return { r, pieza, hx: hombro[0] * w, hy: hombro[1] * h, lado: hombro[0] < 0.5 ? -1 : 1 };
  });
  return { cuerpo, pies, brazos };
}

function piezasDe(copia, rig) {
  if (typeof copia?.getContext !== 'function' || !copia.ownerDocument) return null;
  if (!piezasPorCopia.has(copia)) {
    let piezas = null;
    try { piezas = construirPiezas(copia, rig); } catch { piezas = null; } // lienzo protegido: sprite entero
    piezasPorCopia.set(copia, piezas);
  }
  return piezasPorCopia.get(copia);
}

function dibujarPies(g, pies, h, fase, andar) {
  pies.forEach(({ r, pieza }, i) => {
    const s = Math.sin(fase + i * Math.PI);
    const sube = Math.max(0, s) * ALZAR * h * andar;
    const avanza = Math.cos(fase + i * Math.PI) * ZANCADA * h * andar;
    g.drawImage(pieza, r.x + avanza, r.y - sube);
  });
}

function dibujarBrazos(g, brazos, fase, andar, t) {
  brazos.forEach(({ r, pieza, hx, hy, lado }, i) => {
    const giro = Math.sin(fase + (i + 1) * Math.PI) * GIRO_BRAZO * andar
      + Math.sin(t * 2.2 + i * Math.PI) * MECER_BRAZO * (1 - andar);
    g.save();
    g.translate(hx, hy);
    g.rotate(giro * lado);
    g.drawImage(pieza, r.x - hx, r.y - hy);
    g.restore();
  });
}

export function dibujarMarioneta(nombre, x, y, opciones = {}, { fase = 0, andar = 0, t = 0 } = {}) {
  const rig = RIGS[nombre];
  const { alto, voltear = false, ancla = 0.96, color = null, angulo = 0 } = opciones;
  const copia = rig ? copiaSprite(nombre, alto, color) : null;
  const piezas = copia ? piezasDe(copia, rig) : null;
  if (!piezas) return dibujarSprite(nombre, x, y, opciones);
  const g = pincel();
  const escala = alto / copia.height;
  g.save();
  g.translate(x, y);
  if (voltear) g.scale(-1, 1);
  if (angulo) g.rotate(angulo);
  g.translate(-copia.width * escala / 2, -alto * ancla);
  g.scale(escala, escala);
  dibujarBrazos(g, piezas.brazos, fase, andar, t);
  dibujarPies(g, piezas.pies, copia.height, fase, andar);
  g.drawImage(piezas.cuerpo, 0, 0);
  g.restore();
  return true;
}
