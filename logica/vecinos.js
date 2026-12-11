/*
SUME DOCBLOCK

Nombre: vecinos
Tipo: Lógica

Entradas:
- La partida (jugador, mapa y vecinos de la zona actual) y dt.

Acciones:
- Crea los vecinos de una zona con su casa (punto de partida).
- Los hace pasear: eligen un punto libre cerca de su casa, andan hasta él,
  esperan un rato y vuelven a elegir. Los «quietos» (el conejo pescando, el
  granjero en su tienda) no se mueven. Todos se paran y miran al jugador
  cuando se acerca.
- Con la acción «usar» cerca de un vecino abre una charla (charla.js): primero
  sus encargos (encargos.js) y, si no tiene, la siguiente línea de su charla.
- Cuerpo sólido: el jugador no los atraviesa.

Salidas:
- crearVecinos(zona), moverVecinos(partida, dt), vecinoCercano(partida),
  hablar(partida): boolean, chocaVecino(partida, x, y, radio): boolean;
  emite EVENTO.HABLAR.
*/

import { VECINOS } from './datos/mundo.js';
import { esLibre } from './mapa.js';
import { distancia } from './util.js';
import { emitir } from './eventos.js';
import { hablarEncargo } from './encargos.js';
import { abrirCharla } from './charla.js';
import { EVENTO } from '../contratos/eventos.js';

export function crearVecinos(zona) {
  return zona.vecinos.map((v, i) => ({
    id: v.id, x: v.x, y: v.y, casa: { x: v.x, y: v.y }, quieto: Boolean(v.quieto),
    destino: null, espera: 0.5 + (i % 4) * 0.7, dir: { x: 0, y: 1 }, moviendo: false,
    voltear: typeof v.voltear === 'boolean' ? v.voltear : null,
  }));
}

function mirarAlJugador(v, jugador) {
  const d = Math.max(0.001, distancia(v, jugador));
  v.dir = { x: (jugador.x - v.x) / d, y: (jugador.y - v.y) / d };
}

function elegirDestino(partida, v) {
  const angulo = partida.azar() * Math.PI * 2;
  const radio = 0.6 + partida.azar() * VECINOS.paseo;
  const destino = { x: v.casa.x + Math.cos(angulo) * radio, y: v.casa.y + Math.sin(angulo) * radio };
  if (esLibre(partida.mapa, destino.x, destino.y, VECINOS.radio, partida.puertaAbierta)) v.destino = destino;
  else v.espera = 0.4;
}

function andar(partida, v, dt) {
  const d = distancia(v, v.destino);
  const paso = Math.min(d, VECINOS.vel * dt);
  const nx = v.x + (v.destino.x - v.x) / d * paso, ny = v.y + (v.destino.y - v.y) / d * paso;
  const libre = esLibre(partida.mapa, nx, ny, VECINOS.radio, partida.puertaAbierta) && distancia({ x: nx, y: ny }, partida.jugador) > VECINOS.radio + 0.3;
  if (!libre || d < 0.05) {
    v.destino = null;
    v.espera = VECINOS.esperaMin + partida.azar() * (VECINOS.esperaMax - VECINOS.esperaMin);
    return;
  }
  v.dir = { x: (v.destino.x - v.x) / d, y: (v.destino.y - v.y) / d };
  v.x = nx;
  v.y = ny;
  v.moviendo = true;
}

function moverVecino(partida, v, dt) {
  v.moviendo = false;
  if (distancia(v, partida.jugador) < VECINOS.pararCerca) return mirarAlJugador(v, partida.jugador);
  if (v.quieto) return;
  if (v.espera > 0) {
    v.espera -= dt;
    return;
  }
  if (!v.destino) return elegirDestino(partida, v);
  andar(partida, v, dt);
}

export function moverVecinos(partida, dt) {
  for (const v of partida.vecinos) moverVecino(partida, v, dt);
}

export function chocaVecino(partida, x, y, radio) {
  return partida.vecinos.some(v => Math.hypot(v.x - x, v.y - y) < VECINOS.radio + radio);
}

export function vecinoCercano(partida) {
  let mejor = null, dMejor = VECINOS.radioHablar;
  for (const v of partida.vecinos) {
    const d = distancia(partida.jugador, v);
    if (d < dMejor) { mejor = v; dMejor = d; }
  }
  return mejor;
}

export function hablar(partida) {
  const vecino = vecinoCercano(partida);
  if (!vecino) return false;
  abrirCharla(partida, vecino.id);
  if (hablarEncargo(partida, vecino.id)) return true;
  const linea = partida.charlas[vecino.id] ?? 0;
  partida.charlas[vecino.id] = linea + 1;
  emitir(partida, EVENTO.HABLAR, { x: vecino.x, y: vecino.y, vecino: vecino.id, linea, charla: true });
  return true;
}
