/*
SUME DOCBLOCK

Nombre: comportamientos/emboscada
Tipo: Lógica

Entradas:
- La partida, un enemigo (bicho zarzal) y dt.

Acciones:
- Espera oculto como un arbusto (no se le apunta ni se le daña). Cuando el
  jugador se acerca, emerge y pelea cuerpo a cuerpo con su látigo de espinas.

Salidas:
- actualizar(partida, e, dt), ataques.golpe.
*/

import { ENEMIGOS } from '../datos/enemigos.js';
import { emitir } from '../eventos.js';
import { EVENTO } from '../../contratos/eventos.js';
import { distanciaJugador } from './comun.js';
import * as cuerpoACuerpo from './cuerpo-a-cuerpo.js';

export const ataques = cuerpoACuerpo.ataques;

export function actualizar(partida, e, dt) {
  const p = ENEMIGOS[e.tipo].emboscada;
  if (e.estado === 'oculto') {
    if (distanciaJugador(partida, e) >= p.despertar) return;
    e.estado = 'emergiendo';
    e.tEstado = p.emerger;
    emitir(partida, EVENTO.EMERGE, { x: e.x, y: e.y });
    return;
  }
  if (e.estado === 'emergiendo') {
    e.tEstado -= dt;
    if (e.tEstado <= 0) e.estado = 'normal';
    return;
  }
  cuerpoACuerpo.actualizar(partida, e, dt);
}
