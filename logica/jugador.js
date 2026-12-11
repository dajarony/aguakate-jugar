/*
SUME DOCBLOCK

Nombre: jugador
Tipo: Lógica

Entradas:
- La partida, la dirección pedida por la entrada ({ x, y } de pantalla) y dt.

Acciones:
- Crea al héroe, lo mueve en isométrico con choques (más despacio si las
  esporas le ralentizan), lo hace esquivar, enfría sus recargas y le
  devuelve energía con el tiempo.
- Vestido de mago, elige magia (o pasa a la siguiente) entre las que ya sabe;
  sin traje no hace nada.
- Aprende lo que dan las misiones del mago: el traje y cada magia (la
  recién aprendida queda elegida).

Salidas:
- crearJugador(), direccionMundo(mover), moverJugador(), esquivar(),
  avanzarEsquiva(), enfriarJugador(), regenerarEnergia(),
  elegirHechizo(partida, hechizo), cambiarHechizo(partida),
  aprender(partida, { traje?, magia? }); emite EVENTO.NUEVA_MAGIA { traje?, magia?, x, y }.
*/

import { JUGADOR, ESQUIVA, ORDEN_HECHIZOS } from './datos/jugador.js';
import { esLibre } from './mapa.js';
import { chocaVecino } from './vecinos.js';
import { emitir } from './eventos.js';
import { EVENTO } from '../contratos/eventos.js';

export function crearJugador() {
  return {
    x: JUGADOR.inicio.x, y: JUGADOR.inicio.y, dir: { x: 1, y: 0 },
    vida: JUGADOR.vida, mana: JUGADOR.mana,
    inv: 0, cdEspada: 0, cdMagia: 0, cdEsquiva: 0,
    tajo: 0, esquiva: 0, dirEsquiva: { x: 1, y: 0 },
    cargaMana: 0, moviendo: false, lento: 0,
    traje: null, magias: [], hechizo: null, // traje: null | 'mago'; magias: las que ya sabe; hechizo: la elegida
  };
}

function eje(v) {
  return Number.isFinite(v) ? v : 0;
}

/** Pasa la dirección de pantalla (cruceta) a dirección de mundo isométrico, unitaria. */
export function direccionMundo(mover) {
  const vx = eje(mover?.x), vy = eje(mover?.y);
  const mx = vx + vy, my = -vx + vy;
  const largo = Math.hypot(mx, my);
  return largo > 0 ? { x: mx / largo, y: my / largo } : null;
}

/** Desplaza por ejes separados para deslizar contra las paredes. */
function desplazar(partida, cuerpo, dir, distancia, radio) {
  const nx = cuerpo.x + dir.x * distancia;
  const ny = cuerpo.y + dir.y * distancia;
  const libre = (x, y) => esLibre(partida.mapa, x, y, radio, partida.puertaAbierta) && !chocaVecino(partida, x, y, radio);
  if (libre(nx, cuerpo.y)) cuerpo.x = nx;
  if (libre(cuerpo.x, ny)) cuerpo.y = ny;
}

export function moverJugador(partida, mover, dt) {
  const j = partida.jugador;
  const dir = direccionMundo(mover);
  j.moviendo = dir !== null;
  if (!dir) return;
  j.dir = dir;
  const freno = j.lento > 0 ? JUGADOR.ralentizado : 1;
  desplazar(partida, j, dir, JUGADOR.velocidad * freno * dt, JUGADOR.radio);
}

export function esquivar(partida) {
  const j = partida.jugador;
  if (j.cdEsquiva > 0) return;
  j.cdEsquiva = ESQUIVA.recarga;
  j.esquiva = ESQUIVA.duracion;
  j.inv = Math.max(j.inv, ESQUIVA.inv);
  j.dirEsquiva = { ...j.dir };
  emitir(partida, EVENTO.ESQUIVA, { x: j.x, y: j.y });
}

export function avanzarEsquiva(partida, dt) {
  const j = partida.jugador;
  if (j.esquiva <= 0) return;
  j.esquiva = Math.max(0, j.esquiva - dt);
  desplazar(partida, j, j.dirEsquiva, ESQUIVA.velocidad * dt, ESQUIVA.radio);
}

export function enfriarJugador(j, dt) {
  j.inv = Math.max(0, j.inv - dt);
  j.cdEspada = Math.max(0, j.cdEspada - dt);
  j.cdMagia = Math.max(0, j.cdMagia - dt);
  j.cdEsquiva = Math.max(0, j.cdEsquiva - dt);
  j.tajo = Math.max(0, j.tajo - dt);
  j.lento = Math.max(0, j.lento - dt);
}

export function regenerarEnergia(j, dt) {
  j.cargaMana += dt;
  if (j.cargaMana <= JUGADOR.regeneracion) return;
  j.cargaMana = 0;
  j.mana = Math.min(JUGADOR.mana, j.mana + 1);
}

/** El mago elige con qué magia dispara, entre las que ya sabe. */
export function elegirHechizo(partida, hechizo) {
  const j = partida.jugador;
  if (j.traje !== 'mago' || !j.magias.includes(hechizo) || j.hechizo === hechizo) return;
  j.hechizo = hechizo;
  emitir(partida, EVENTO.HECHIZO, { hechizo });
}

/** Pasa a la siguiente magia que sabe (tecla Q). */
export function cambiarHechizo(partida) {
  const sabe = ORDEN_HECHIZOS.filter(h => partida.jugador.magias.includes(h));
  if (!sabe.length) return;
  const i = sabe.indexOf(partida.jugador.hechizo);
  elegirHechizo(partida, sabe[(i + 1) % sabe.length]);
}

/** Premio de una misión del mago: vestirse de mago o aprender una magia (y elegirla). */
export function aprender(partida, { traje = null, magia = null }) {
  const j = partida.jugador;
  if (traje) j.traje = traje;
  if (magia && ORDEN_HECHIZOS.includes(magia) && !j.magias.includes(magia)) {
    j.magias = ORDEN_HECHIZOS.filter(h => h === magia || j.magias.includes(h));
    j.hechizo = magia;
  }
  emitir(partida, EVENTO.NUEVA_MAGIA, { traje, magia, x: j.x, y: j.y });
}
