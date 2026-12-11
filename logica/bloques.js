/*
SUME DOCBLOCK

Nombre: bloques
Tipo: Lógica

Entradas:
- La partida (sus mecanismos de tipo «bloque»), la dirección pedida y dt.

Acciones:
- Bloques de piedra de los puzles (una pieza de mecanismos.js):
  · ✋ a su lado lo agarra por la cara que el aguacate tiene delante;
    entonces solo se anda en ese eje y cada paso lo empuja o tira de él una
    casilla, con el aguacate pegado. ✋ otra vez (o esquivar) lo suelta.
  · Sin agarrarlo, andar contra una cara un momento también lo empuja.
  · Solo entra en casillas libres: sin pared, otra pieza sólida, reja,
    cofre, estatua, enemigo ni el aguacate. Al llegar aplasta la hierba.
  · Si entra en el agua se hunde: queda como puente (la casilla pasa a ser
    suelo) y ya no se mueve más.

Salidas:
- moverBloques(partida, dt), moverAgarrado(partida, mover): boolean (true si
  lleva un bloque: el aguacate no anda por su cuenta), bloqueAgarrado(partida),
  agarrar(partida, b), soltar(partida, b).
*/

import { MECANISMOS as M } from './datos/mecanismos.js';
import { JUGADOR } from './datos/jugador.js';
import { tipoCasilla, esLibre, rellenarAgua } from './mapa.js';
import { direccionMundo } from './jugador.js';
import { distancia } from './util.js';
import { emitir } from './eventos.js';
import { EVENTO } from '../contratos/eventos.js';

const ESTORBAN = new Set(['reja', 'cofre', 'palanca', 'bloque', 'tablilla', 'estatua']);
const ENTRA = new Set(['grass', 'water']);
const enCasilla = (m, x, y) => Math.abs(m.x - x) < 0.5 && Math.abs(m.y - y) < 0.5;
const bloques = partida => partida.mecanismos.filter(m => m.tipo === 'bloque' && !m.hundido);

function cabeBloque(partida, bloque, d, tirando = false) {
  const { mapa, jugador } = partida;
  if (!ENTRA.has(tipoCasilla(mapa, d.x, d.y, partida.puertaAbierta))) return false;
  if (mapa.obstaculos.some(o => Math.hypot(d.x - o.x, d.y - o.y) < o.r + M.medio.bloque)) return false;
  if (partida.mecanismos.some(m => m !== bloque && !m.hundido && ESTORBAN.has(m.tipo) && enCasilla(m, d.x, d.y))) return false;
  if (partida.enemigos.some(e => e.vivo && distancia(e, d) < M.medio.bloque + 0.3)) return false;
  return tirando || distancia(jugador, d) >= M.medio.bloque + JUGADOR.radio; // al tirar, el aguacate se aparta a la vez
}

function aplastarHierba(partida, b) {
  for (const h of partida.mecanismos) if (h.tipo === 'hierba' && !h.cortada && enCasilla(h, b.x, b.y)) h.cortada = true;
}

/** Mueve el bloque hacia su destino; si está agarrado, el aguacate va pegado a él. */
function deslizar(partida, b, dt) {
  const d = distancia(b, b.destino);
  const paso = Math.min(d, M.velBloque * dt);
  const mx = (b.destino.x - b.x) / d * paso, my = (b.destino.y - b.y) / d * paso;
  b.x += mx;
  b.y += my;
  if (b.agarrado) {
    partida.jugador.x += mx;
    partida.jugador.y += my;
  }
  if (d > paso) return;
  b.x = b.destino.x;
  b.y = b.destino.y;
  b.destino = null;
  aplastarHierba(partida, b);
  if (tipoCasilla(partida.mapa, b.x, b.y, partida.puertaAbierta) === 'water') hundir(partida, b);
}

function hundir(partida, b) {
  b.hundido = true;
  rellenarAgua(partida.mapa, b.x, b.y);
  if (b.agarrado) soltar(partida, b);
  emitir(partida, EVENTO.HUNDIDO, { x: b.x, y: b.y });
}

/** El eje y el sentido en que el aguacate empuja el bloque: hacia el lado contrario a él. */
function haciaDonde(j, b) {
  const dx = b.x - j.x, dy = b.y - j.y;
  const ejeX = Math.abs(dx) >= Math.abs(dy);
  return { ejeX, sentido: Math.sign(ejeX ? dx : dy) || 1 };
}

const vecina = (b, ejeX, paso) => (ejeX ? { x: b.x + paso, y: b.y } : { x: b.x, y: b.y + paso });

function lanzarBloque(partida, b, destino, tirando = false) {
  if (!cabeBloque(partida, b, destino, tirando)) return;
  b.destino = destino;
  emitir(partida, EVENTO.EMPUJE, { x: b.x, y: b.y });
}

/** Andar contra una cara del bloque un momento lo mueve una casilla en ese eje. */
function empujar(partida, b, dt) {
  const j = partida.jugador;
  const { ejeX, sentido } = haciaDonde(j, b);
  const lejos = Math.abs(ejeX ? b.x - j.x : b.y - j.y), lado = Math.abs(ejeX ? b.y - j.y : b.x - j.x);
  const contacto = M.medio.bloque + JUGADOR.radio;
  const fuerza = (ejeX ? j.dir.x : j.dir.y) * sentido;
  if (!j.moviendo || lejos > contacto + 0.12 || lado > contacto || fuerza < M.fuerzaEmpuje) {
    b.empuje = 0;
    return;
  }
  b.empuje += dt;
  if (b.empuje < M.esperaEmpuje) return;
  b.empuje = 0;
  lanzarBloque(partida, b, vecina(b, ejeX, sentido));
}

export function moverBloques(partida, dt) {
  for (const b of bloques(partida)) {
    if (b.destino) deslizar(partida, b, dt);
    else if (!b.agarrado) empujar(partida, b, dt);
  }
}

export const bloqueAgarrado = partida => partida.mecanismos.find(m => m.tipo === 'bloque' && m.agarrado);

export function soltar(partida, b) {
  b.agarrado = false;
  emitir(partida, EVENTO.AGARRE, { x: b.x, y: b.y, agarrado: false });
}

/** ✋ junto al bloque: el aguacate lo agarra por la cara que tiene delante. */
export function agarrar(partida, b) {
  const { ejeX, sentido } = haciaDonde(partida.jugador, b);
  Object.assign(b, { agarrado: true, ejeX, sentido });
  partida.jugador.dir = ejeX ? { x: sentido, y: 0 } : { x: 0, y: sentido };
  emitir(partida, EVENTO.AGARRE, { x: b.x, y: b.y, agarrado: true });
}

/**
 * Con un bloque agarrado, la dirección pedida solo cuenta en su eje: hacia el
 * bloque lo empuja, hacia atrás tira de él (si el aguacate cabe detrás).
 */
export function moverAgarrado(partida, mover) {
  const b = bloqueAgarrado(partida);
  if (!b) return false;
  const j = partida.jugador;
  if (j.esquiva > 0 || distancia(j, b) > M.radioUso + 0.3) {
    soltar(partida, b);
    return false;
  }
  j.moviendo = Boolean(b.destino);
  const dir = direccionMundo(mover);
  if (b.destino || !dir) return true;
  const fuerza = b.ejeX ? dir.x : dir.y;
  if (Math.abs(fuerza) < M.fuerzaEmpuje) return true;
  const paso = Math.sign(fuerza), tirando = paso !== b.sentido;
  const atras = b.ejeX ? { x: j.x + paso, y: j.y } : { x: j.x, y: j.y + paso };
  if (tirando && !esLibre(partida.mapa, atras.x, atras.y, JUGADOR.radio, partida.puertaAbierta)) return true;
  lanzarBloque(partida, b, vecina(b, b.ejeX, paso), tirando);
  return true;
}
