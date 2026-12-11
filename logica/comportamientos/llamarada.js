/*
SUME DOCBLOCK

Nombre: comportamientos/llamarada
Tipo: Lógica

Entradas:
- La partida, un enemigo (pimiento pirómano) y dt.

Acciones:
- Se acerca, avisa y escupe fuego en cono (dirección fijada al avisar):
  daña al jugador dentro del cono mientras dura y deja fuego en el suelo.

Salidas:
- actualizar(partida, e, dt), ataques.llamarada, enCono(e, punto).
*/

import { ENEMIGOS } from '../datos/enemigos.js';
import { herirJugador } from '../dano.js';
import { crearPeligro } from '../peligros.js';
import { emitir } from '../eventos.js';
import { EVENTO } from '../../contratos/eventos.js';
import { distancia } from '../util.js';
import { distanciaJugador, perseguir, prepararAtaque, listoParaAtacar, danoDe } from './comun.js';

function parametros(e) {
  return ENEMIGOS[e.tipo].llamarada;
}

export function enCono(e, punto) {
  const p = parametros(e);
  const d = distancia(e, punto);
  if (d >= p.alcance) return false;
  if (d < 0.3) return true;
  const coseno = ((punto.x - e.x) * e.dirAtaque.x + (punto.y - e.y) * e.dirAtaque.y) / d;
  return coseno >= Math.cos(p.apertura);
}

function sembrarFuego(partida, e) {
  const p = parametros(e);
  for (let i = 1; i <= p.fuegos; i++) {
    const paso = (p.alcance / (p.fuegos + 0.2)) * i;
    crearPeligro(partida, {
      tipo: 'fuego', x: e.x + e.dirAtaque.x * paso, y: e.y + e.dirAtaque.y * paso,
      radio: p.radioFuego, vida: p.vidaFuego, dano: 1,
    });
  }
}

function avanzarLlamarada(partida, e, dt) {
  e.tEstado -= dt;
  if (enCono(e, partida.jugador)) herirJugador(partida, danoDe(e));
  if (e.tEstado <= 0) e.estado = 'normal';
}

export const ataques = Object.freeze({
  llamarada(partida, e) {
    const p = parametros(e);
    e.estado = 'llameando';
    e.tEstado = p.duracion;
    emitir(partida, EVENTO.LLAMARADA, { x: e.x, y: e.y, dir: { ...e.dirAtaque }, alcance: p.alcance, apertura: p.apertura });
    sembrarFuego(partida, e);
    avanzarLlamarada(partida, e, 0);
  },
});

export function actualizar(partida, e, dt) {
  if (e.estado === 'llameando') return avanzarLlamarada(partida, e, dt);
  const p = parametros(e);
  perseguir(partida, e, dt, p.distancia);
  if (listoParaAtacar(e) && distanciaJugador(partida, e) < p.alcance) prepararAtaque(partida, e, 'llamarada', p.preaviso, p.recarga);
}
