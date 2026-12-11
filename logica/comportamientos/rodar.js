/*
SUME DOCBLOCK

Nombre: comportamientos/rodar
Tipo: Lógica

Entradas:
- La partida, un enemigo (espina rodante) y dt.

Acciones:
- Avisa y rueda muy rápido en línea recta rebotando en las paredes; rodando
  es inmune (lo decide combate.js por su estado). Al parar queda mareado
  y vulnerable. Entre embestidas se acerca despacio.
- Si su tipo tiene «emboscada», empieza escondido como un arbusto (no se le
  apunta ni se le daña) y, cuando el jugador se acerca, sale de un salto y
  rueda hacia él tras un aviso muy corto: un ataque sorpresa.

Salidas:
- actualizar(partida, e, dt), ataques.rodar.
*/

import { ENEMIGOS } from '../datos/enemigos.js';
import { herirJugador } from '../dano.js';
import { emitir } from '../eventos.js';
import { EVENTO } from '../../contratos/eventos.js';
import { distanciaJugador, perseguir, puedeOcupar, prepararAtaque, listoParaAtacar, danoDe } from './comun.js';

function parametros(e) {
  return ENEMIGOS[e.tipo].rodar;
}

function rebotar(partida, e, dt) {
  const nx = e.x + e.velRodar.x * dt;
  if (puedeOcupar(partida, e, nx, e.y)) e.x = nx;
  else e.velRodar.x = -e.velRodar.x;
  const ny = e.y + e.velRodar.y * dt;
  if (puedeOcupar(partida, e, e.x, ny)) e.y = ny;
  else e.velRodar.y = -e.velRodar.y;
  e.moviendo = true;
}

function avanzarRodando(partida, e, dt) {
  const p = parametros(e);
  e.tEstado -= dt;
  rebotar(partida, e, dt);
  if (distanciaJugador(partida, e) < p.alcanceGolpe) herirJugador(partida, danoDe(e));
  if (e.tEstado > 0) return;
  e.estado = 'mareado';
  e.tEstado = p.mareo;
}

export const ataques = Object.freeze({
  rodar(partida, e) {
    const p = parametros(e);
    e.estado = 'rodando';
    e.tEstado = p.duracion;
    e.velRodar = { x: e.dirAtaque.x * p.velocidad, y: e.dirAtaque.y * p.velocidad };
    emitir(partida, EVENTO.EMBESTIDA, { x: e.x, y: e.y, dir: { ...e.dirAtaque } });
  },
});

/** Escondido: cuando el jugador se acerca, sale y prepara la rodada con un aviso corto (sorpresa). */
function despertar(partida, e) {
  if (distanciaJugador(partida, e) >= ENEMIGOS[e.tipo].emboscada.despertar) return;
  e.estado = 'normal';
  emitir(partida, EVENTO.EMERGE, { x: e.x, y: e.y });
  prepararAtaque(partida, e, 'rodar', parametros(e).sorpresa, parametros(e).recarga);
}

export function actualizar(partida, e, dt) {
  if (e.estado === 'oculto') return despertar(partida, e);
  if (e.estado === 'rodando') return avanzarRodando(partida, e, dt);
  if (e.estado === 'mareado') {
    e.tEstado -= dt;
    if (e.tEstado <= 0) e.estado = 'normal';
    return;
  }
  const p = parametros(e);
  perseguir(partida, e, dt);
  if (listoParaAtacar(e) && distanciaJugador(partida, e) < p.alcance) prepararAtaque(partida, e, 'rodar', p.preaviso, p.recarga);
}
