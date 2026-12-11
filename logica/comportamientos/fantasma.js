/*
SUME DOCBLOCK

Nombre: comportamientos/fantasma
Tipo: Lógica

Entradas:
- La partida, un enemigo (cebolla fantasma) y dt.

Acciones:
- Flota (cruza el río), mantiene la distancia y lanza espíritus que le
  persiguen un poco. Cada cierto tiempo se vuelve intangible: la espada la
  atraviesa, pero la magia sí la daña.
- Con «rafaga» en sus datos lanza varios espíritus seguidos (la cebolla:
  tres, de dos corazones cada uno).

Salidas:
- actualizar(partida, e, dt), ataques.espiritu.
*/

import { ENEMIGOS } from '../datos/enemigos.js';
import { emitir } from '../eventos.js';
import { EVENTO } from '../../contratos/eventos.js';
import { lanzarProyectil } from '../proyectiles.js';
import { distanciaJugador, mantenerDistancia, prepararAtaque, listoParaAtacar, haciaJugador } from './comun.js';

function parametros(e) {
  return ENEMIGOS[e.tipo].fantasma;
}

function cicloIntangible(partida, e, dt) {
  const p = parametros(e);
  e.cicloIntangible -= dt;
  if (e.cicloIntangible > 0) return;
  e.cicloIntangible = p.cicloIntangible;
  e.intangible = p.intangible;
  emitir(partida, EVENTO.INTANGIBLE, { x: e.x, y: e.y });
}

function lanzar(partida, e) {
  const p = parametros(e);
  lanzarProyectil(partida, {
    clase: 'espiritu', x: e.x, y: e.y, dir: haciaJugador(partida, e),
    velocidad: p.velocidad, duracion: p.duracion, radio: p.radio, dano: p.dano ?? 1, giro: p.giro,
  });
}

export const ataques = Object.freeze({
  espiritu(partida, e) {
    lanzar(partida, e);
    // Ráfaga (propietario, 2026-10-17): los espíritus que faltan salen seguidos, cada «entreDisparos» s.
    const p = parametros(e);
    if (p.rafaga > 1) { e.rafaga = p.rafaga - 1; e.tRafaga = p.entreDisparos; }
  },
});

export function actualizar(partida, e, dt) {
  const p = parametros(e);
  if (e.rafaga > 0) {
    e.tRafaga -= dt;
    if (e.tRafaga <= 0) { lanzar(partida, e); e.rafaga -= 1; e.tRafaga = p.entreDisparos; }
  }
  cicloIntangible(partida, e, dt);
  mantenerDistancia(partida, e, dt, p.distancia);
  if (listoParaAtacar(e) && distanciaJugador(partida, e) < p.alcance) prepararAtaque(partida, e, 'espiritu', p.preaviso, p.recarga);
}
