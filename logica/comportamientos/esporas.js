/*
SUME DOCBLOCK

Nombre: comportamientos/esporas
Tipo: Lógica

Entradas:
- La partida, un enemigo (hongo) y dt.

Acciones:
- Mantiene la distancia con el jugador y le lanza nubes de esporas que no
  quitan vida pero le ralentizan.
- Sirve también para otros tiradores a distancia: con «clase» y «dano» en sus
  datos (el pimiento morado lanza bolas de fuego que quitan vida) y, con
  «rafaga», varios disparos seguidos (el pimiento morado lanza dos).

Salidas:
- actualizar(partida, e, dt), ataques.esporas.
*/

import { ENEMIGOS } from '../datos/enemigos.js';
import { lanzarProyectil } from '../proyectiles.js';
import { distanciaJugador, mantenerDistancia, prepararAtaque, listoParaAtacar, haciaJugador } from './comun.js';

function parametros(e) {
  return ENEMIGOS[e.tipo].esporas;
}

function lanzar(partida, e) {
  const p = parametros(e);
  lanzarProyectil(partida, {
      clase: p.clase ?? 'esporas', x: e.x, y: e.y, dir: haciaJugador(partida, e),
      velocidad: p.velocidad, duracion: p.duracion, radio: p.radio, dano: p.dano ?? 0, lento: p.lento ?? 0,
    });
}

export const ataques = Object.freeze({
  esporas(partida, e) {
    lanzar(partida, e);
    // Ráfaga: con «rafaga» en sus datos, los disparos que faltan salen seguidos, cada «entreDisparos» s (apuntando de nuevo).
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
  mantenerDistancia(partida, e, dt, p.distancia);
  if (listoParaAtacar(e) && distanciaJugador(partida, e) < p.alcance) prepararAtaque(partida, e, 'esporas', p.preaviso, p.recarga);
}
