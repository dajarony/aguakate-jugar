/*
SUME DOCBLOCK

Nombre: comportamientos/embestir
Tipo: Lógica

Entradas:
- La partida, un enemigo (tomate) y dt.

Acciones:
- A media distancia avisa y embiste en línea recta (dirección fijada al
  avisar: se puede esquivar). Al acabar o chocar queda mareado y quieto.
  De cerca pelea cuerpo a cuerpo.

Salidas:
- actualizar(partida, e, dt), ataques.embestida, ataques.golpe.
*/

import { ENEMIGOS } from '../datos/enemigos.js';
import { herirJugador } from '../dano.js';
import { emitir } from '../eventos.js';
import { EVENTO } from '../../contratos/eventos.js';
import { distanciaJugador, desplazar, prepararAtaque, listoParaAtacar, danoDe } from './comun.js';
import * as cuerpoACuerpo from './cuerpo-a-cuerpo.js';

function parametros(e) {
  return ENEMIGOS[e.tipo].embestida;
}

function marear(e) {
  e.estado = 'mareado';
  e.tEstado = parametros(e).mareo;
}

function avanzarEmbestida(partida, e, dt) {
  const p = parametros(e);
  e.tEstado -= dt;
  const { chocoX, chocoY } = desplazar(partida, e, e.dirAtaque.x * p.velocidad, e.dirAtaque.y * p.velocidad, dt);
  if (distanciaJugador(partida, e) < p.alcance) herirJugador(partida, danoDe(e));
  if (chocoX || chocoY || e.tEstado <= 0) marear(e);
}

function quieroEmbestir(partida, e) {
  const p = parametros(e);
  const d = distanciaJugador(partida, e);
  return listoParaAtacar(e) && d >= p.distanciaMin && d <= p.distanciaMax;
}

export const ataques = Object.freeze({
  ...cuerpoACuerpo.ataques,
  embestida(partida, e) {
    e.estado = 'embistiendo';
    e.tEstado = parametros(e).duracion;
    emitir(partida, EVENTO.EMBESTIDA, { x: e.x, y: e.y, dir: { ...e.dirAtaque } });
  },
});

export function actualizar(partida, e, dt) {
  if (e.estado === 'embistiendo') return avanzarEmbestida(partida, e, dt);
  if (e.estado === 'mareado') {
    e.tEstado -= dt;
    if (e.tEstado <= 0) e.estado = 'normal';
    return;
  }
  if (quieroEmbestir(partida, e)) {
    const p = parametros(e);
    prepararAtaque(partida, e, 'embestida', p.preaviso, p.recarga);
    return;
  }
  cuerpoACuerpo.actualizar(partida, e, dt);
}
