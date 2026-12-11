/*
SUME DOCBLOCK

Nombre: apuntado
Tipo: Lógica

Entradas:
- La partida (jugador, enemigos, mapa) y, para guiar, un disparo con su objetivo y dt.

Acciones:
- Elige el objetivo de la magia: el enemigo vivo más cercano que esté
  delante del jugador, dentro del alcance, a la vista (sin muro, árbol
  ni río en medio) y no oculto. Gira el disparo hacia su objetivo mientras vuela.

Salidas:
- buscarObjetivo(partida): Enemigo | null.
- direccionHacia(origen, destino): vector unitario.
- guiarDisparo(disparo, dt): void (mantiene la velocidad, cambia el rumbo).
*/

import { MAGIA } from './datos/jugador.js';
import { esLibre } from './mapa.js';
import { distancia } from './util.js';

const PASO_VISION = 0.25;

export function direccionHacia(origen, destino) {
  const d = Math.max(0.0001, distancia(origen, destino));
  return { x: (destino.x - origen.x) / d, y: (destino.y - origen.y) / d };
}

function hayVision(partida, a, b) {
  const d = distancia(a, b);
  for (let t = PASO_VISION; t < d; t += PASO_VISION) {
    const x = a.x + (b.x - a.x) * t / d, y = a.y + (b.y - a.y) * t / d;
    if (!esLibre(partida.mapa, x, y, MAGIA.radioChoque, partida.puertaAbierta)) return false;
  }
  return true;
}

function esApuntable(partida, e) {
  const j = partida.jugador;
  const d = distancia(j, e);
  if (!e.vivo || e.estado === 'oculto' || d >= MAGIA.alcanceApuntado) return false;
  const frente = ((e.x - j.x) * j.dir.x + (e.y - j.y) * j.dir.y) / Math.max(0.01, d);
  return frente >= MAGIA.conoApuntado && hayVision(partida, j, e);
}

export function buscarObjetivo(partida) {
  let mejor = null, dMejor = Infinity;
  for (const e of partida.enemigos) {
    if (!esApuntable(partida, e)) continue;
    const d = distancia(partida.jugador, e);
    if (d < dMejor) { mejor = e; dMejor = d; }
  }
  return mejor;
}

export function guiarDisparo(disparo, dt) {
  if (!disparo.objetivo?.vivo) {
    disparo.objetivo = null;
    return;
  }
  const actual = Math.atan2(disparo.vy, disparo.vx);
  const deseado = Math.atan2(disparo.objetivo.y - disparo.y, disparo.objetivo.x - disparo.x);
  const diferencia = Math.atan2(Math.sin(deseado - actual), Math.cos(deseado - actual));
  const giro = Math.max(-MAGIA.giro * dt, Math.min(MAGIA.giro * dt, diferencia));
  const rumbo = actual + giro;
  const rapidez = Math.hypot(disparo.vx, disparo.vy);
  disparo.vx = Math.cos(rumbo) * rapidez;
  disparo.vy = Math.sin(rumbo) * rapidez;
}
