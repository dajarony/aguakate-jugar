/*
SUME DOCBLOCK

Nombre: comportamientos/colmena
Tipo: Lógica

Entradas:
- La partida, un enemigo (colmena silvestre) y dt.

Acciones:
- No se mueve. Si el jugador está cerca, suelta una abeja cada cierto tiempo
  hasta un máximo vivo a la vez. Las abejas recuerdan su colmena (padre):
  al romperla mueren con ella (lo hace combate.js).

Salidas:
- actualizar(partida, e, dt), ataques (ninguno).
*/

import { ENEMIGOS } from '../datos/enemigos.js';
import { crearEnemigo } from '../fabrica.js';
import { emitir } from '../eventos.js';
import { EVENTO } from '../../contratos/eventos.js';
import { distanciaJugador } from './comun.js';

const ANILLO = 0.7;

export const ataques = Object.freeze({});

function hijosVivos(partida, e) {
  return partida.enemigos.filter(h => h.vivo && h.padre === e).length;
}

function soltarAbeja(partida, e, p) {
  const angulo = partida.enemigos.length * 2.4;
  const abeja = crearEnemigo(p.hijo, e.x + Math.cos(angulo) * ANILLO, e.y + Math.sin(angulo) * ANILLO);
  abeja.padre = e;
  abeja.cdAtaque = 0.6;
  partida.enemigos.push(abeja);
  emitir(partida, EVENTO.ABEJA, { x: abeja.x, y: abeja.y });
}

export function actualizar(partida, e, dt) {
  const p = ENEMIGOS[e.tipo].colmena;
  e.tGenerar -= dt;
  if (e.tGenerar > 0 || distanciaJugador(partida, e) >= p.despertar) return;
  e.tGenerar = p.cada;
  if (hijosVivos(partida, e) < p.maximo) soltarAbeja(partida, e, p);
}
