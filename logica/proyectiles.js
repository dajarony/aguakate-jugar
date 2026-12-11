/*
SUME DOCBLOCK

Nombre: proyectiles
Tipo: Lógica

Entradas:
- La partida, la descripción de un proyectil enemigo y dt.

Acciones:
- Lanza y mueve los proyectiles enemigos (esporas, espíritus): opcionalmente
  guiados hacia el jugador, cruzan el agua pero no muros ni árboles.
  Al tocar al jugador (si no es invulnerable) le dañan y/o le ralentizan.

Salidas:
- lanzarProyectil(partida, datos), moverProyectiles(partida, dt).
*/

import { esLibre } from './mapa.js';
import { distancia } from './util.js';
import { herirJugador } from './dano.js';
import { emitir } from './eventos.js';
import { EVENTO } from '../contratos/eventos.js';

export function lanzarProyectil(partida, { clase, x, y, dir, velocidad, duracion, radio, dano = 0, lento = 0, giro = 0 }) {
  partida.proyectiles.push({ clase, x, y, vx: dir.x * velocidad, vy: dir.y * velocidad, vida: duracion, radio, dano, lento, giro });
  emitir(partida, EVENTO.PROYECTIL, { x, y, clase });
}

function guiar(p, objetivo, dt) {
  if (!p.giro) return;
  const actual = Math.atan2(p.vy, p.vx);
  const deseado = Math.atan2(objetivo.y - p.y, objetivo.x - p.x);
  const diferencia = Math.atan2(Math.sin(deseado - actual), Math.cos(deseado - actual));
  const rumbo = actual + Math.max(-p.giro * dt, Math.min(p.giro * dt, diferencia));
  const rapidez = Math.hypot(p.vx, p.vy);
  p.vx = Math.cos(rumbo) * rapidez;
  p.vy = Math.sin(rumbo) * rapidez;
}

function impactar(partida, p) {
  const j = partida.jugador;
  p.vida = 0;
  if (j.inv > 0) return;
  if (p.lento > 0) {
    j.lento = Math.max(j.lento, p.lento);
    emitir(partida, EVENTO.RALENTIZADO, { x: j.x, y: j.y });
  }
  if (p.dano > 0) herirJugador(partida, p.dano);
}

export function moverProyectiles(partida, dt) {
  for (const p of partida.proyectiles) {
    guiar(p, partida.jugador, dt);
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vida -= dt;
    if (!esLibre(partida.mapa, p.x, p.y, 0.05, partida.puertaAbierta, true)) p.vida = 0;
    else if (distancia(p, partida.jugador) < p.radio) impactar(partida, p);
  }
  partida.proyectiles = partida.proyectiles.filter(p => p.vida > 0);
}
