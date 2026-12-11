/*
SUME DOCBLOCK

Nombre: comportamientos/comun
Tipo: Lógica

Entradas:
- La partida, un enemigo y dt.

Acciones:
- Piezas que comparten los comportamientos: medir y apuntar al jugador,
  moverse con choques (los voladores cruzan el agua), perseguir, mantener
  una distancia y preparar un ataque con su aviso (preaviso).

Salidas:
- distanciaJugador, haciaJugador, puedeOcupar, desplazar, perseguir,
  mantenerDistancia, prepararAtaque, listoParaAtacar, danoDe (corazones que quita
  su golpe: 1, o el «dano» de su tabla).
*/

import { ENEMIGOS, IA, FASE_JEFE } from '../datos/enemigos.js';
import { esLibre } from '../mapa.js';
import { distancia } from '../util.js';
import { emitir } from '../eventos.js';
import { EVENTO } from '../../contratos/eventos.js';

const BANDA_DISTANCIA = 0.3;

/** Corazones que quita el golpe de este enemigo (1 si su tabla no dice otra cosa). */
export function danoDe(e) {
  return ENEMIGOS[e.tipo].dano ?? 1;
}

export function distanciaJugador(partida, e) {
  return distancia(e, partida.jugador);
}

export function haciaJugador(partida, e) {
  const d = Math.max(0.0001, distanciaJugador(partida, e));
  return { x: (partida.jugador.x - e.x) / d, y: (partida.jugador.y - e.y) / d };
}

export function puedeOcupar(partida, e, x, y) {
  const datos = ENEMIGOS[e.tipo];
  if (!datos.jefe && x > partida.mapa.limiteMenores) return false;
  return esLibre(partida.mapa, x, y, IA.radio, partida.puertaAbierta, Boolean(datos.vuela));
}

/** Mueve por ejes separados. Devuelve en qué ejes chocó. */
export function desplazar(partida, e, vx, vy, dt) {
  const nx = e.x + vx * dt;
  const chocoX = !puedeOcupar(partida, e, nx, e.y);
  if (!chocoX) e.x = nx;
  const ny = e.y + vy * dt;
  const chocoY = !puedeOcupar(partida, e, e.x, ny);
  if (!chocoY) e.y = ny;
  if (!chocoX || !chocoY) e.moviendo = true;
  return { chocoX, chocoY };
}

function puedeMoverse(partida, e) {
  const d = distanciaJugador(partida, e);
  return e.vel > 0 && d < IA.vision && d > IA.distanciaMinima && e.aturdido <= 0;
}

/** Va hacia el jugador y se para a `parada` (el jefe nunca se para). */
export function perseguir(partida, e, dt, parada = IA.distanciaParada) {
  if (!puedeMoverse(partida, e)) return;
  const dir = haciaJugador(partida, e);
  e.dir = dir;
  if (distanciaJugador(partida, e) <= parada && !ENEMIGOS[e.tipo].jefe) return;
  desplazar(partida, e, dir.x * e.vel, dir.y * e.vel, dt);
}

/** Se acerca o se aleja para quedarse a `ideal` del jugador. */
export function mantenerDistancia(partida, e, dt, ideal) {
  const d = distanciaJugador(partida, e);
  if (e.vel <= 0 || e.aturdido > 0 || d >= IA.vision) return;
  const dir = haciaJugador(partida, e);
  e.dir = dir;
  if (d > ideal + BANDA_DISTANCIA) desplazar(partida, e, dir.x * e.vel, dir.y * e.vel, dt);
  else if (d < ideal - BANDA_DISTANCIA) desplazar(partida, e, -dir.x * e.vel, -dir.y * e.vel, dt);
}

export function listoParaAtacar(e) {
  return e.cdAtaque <= 0 && e.aturdido <= 0;
}

/** Empieza el aviso de un ataque; la dirección queda fijada ahora (se puede esquivar). */
export function prepararAtaque(partida, e, ataque, preaviso, recarga) {
  const ritmo = ENEMIGOS[e.tipo].jefe && partida.faseFinal ? FASE_JEFE.ritmoFinal : 1;
  e.ataque = ataque;
  e.preaviso = preaviso;
  e.preavisoTotal = preaviso;
  e.cdAtaque = recarga * ritmo;
  e.dirAtaque = haciaJugador(partida, e);
  e.dir = e.dirAtaque;
  emitir(partida, EVENTO.PREAVISO, { x: e.x, y: e.y, enemigo: e.tipo, ataque });
}
