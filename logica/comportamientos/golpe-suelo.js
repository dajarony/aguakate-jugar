/*
SUME DOCBLOCK

Nombre: comportamientos/golpe-suelo
Tipo: Lógica

Entradas:
- La partida, un enemigo (gólem) y dt.

Acciones:
- Persigue despacio y, cerca, avisa y golpea el suelo: una onda que daña
  a todo lo que esté dentro de su radio, también por detrás.

Salidas:
- actualizar(partida, e, dt), ataques.onda, golpearSuelo(partida, e, radio).
*/

import { ENEMIGOS } from '../datos/enemigos.js';
import { herirJugador } from '../dano.js';
import { emitir } from '../eventos.js';
import { EVENTO } from '../../contratos/eventos.js';
import { distanciaJugador, perseguir, prepararAtaque, listoParaAtacar, danoDe } from './comun.js';

export function golpearSuelo(partida, e, radio) {
  emitir(partida, EVENTO.ONDA, { x: e.x, y: e.y, radio, jefe: Boolean(ENEMIGOS[e.tipo].jefe) });
  if (distanciaJugador(partida, e) < radio) herirJugador(partida, danoDe(e));
}

export const ataques = Object.freeze({
  onda(partida, e) {
    golpearSuelo(partida, e, ENEMIGOS[e.tipo].onda.radio);
  },
});

export function actualizar(partida, e, dt) {
  const p = ENEMIGOS[e.tipo].onda;
  perseguir(partida, e, dt);
  if (listoParaAtacar(e) && distanciaJugador(partida, e) < p.distancia) prepararAtaque(partida, e, 'onda', p.preaviso, p.recarga);
}
