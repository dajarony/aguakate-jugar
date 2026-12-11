/*
SUME DOCBLOCK

Nombre: comportamientos/cuerpo-a-cuerpo
Tipo: Lógica

Entradas:
- La partida, un enemigo y dt.

Acciones:
- El comportamiento básico del prototipo: perseguir al jugador, avisar
  cuando está cerca y golpear si sigue dentro del alcance al acabar el aviso.

Salidas:
- actualizar(partida, e, dt), intentarGolpe(partida, e), ataques.golpe.
*/

import { ENEMIGOS } from '../datos/enemigos.js';
import { herirJugador } from '../dano.js';
import { emitir } from '../eventos.js';
import { EVENTO } from '../../contratos/eventos.js';
import { distanciaJugador, perseguir, prepararAtaque, listoParaAtacar, danoDe } from './comun.js';

export function intentarGolpe(partida, e) {
  const datos = ENEMIGOS[e.tipo];
  if (!listoParaAtacar(e) || distanciaJugador(partida, e) >= datos.alcanceInicio) return false;
  prepararAtaque(partida, e, 'golpe', datos.preaviso, datos.recarga);
  return true;
}

export const ataques = Object.freeze({
  golpe(partida, e) {
    const datos = ENEMIGOS[e.tipo];
    if (distanciaJugador(partida, e) >= datos.alcanceGolpe) return;
    herirJugador(partida, danoDe(e));
    if (datos.jefe) emitir(partida, EVENTO.GOLPE_JEFE, { x: e.x, y: e.y });
  },
});

export function actualizar(partida, e, dt) {
  perseguir(partida, e, dt);
  intentarGolpe(partida, e);
}
