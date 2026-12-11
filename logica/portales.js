/*
SUME DOCBLOCK

Nombre: portales
Tipo: Lógica

Entradas:
- La partida (sus portales, abiertos por la invocación del mago en combate.js) y dt.

Acciones:
- Mientras está abierto, cada portal arrastra hacia su centro a los enemigos
  vivos que tenga a su alcance (al jefe, la mitad) y no los deja atacar.
- Al cerrarse, explota: daña a los que estén en su radio (los lanza hacia
  fuera), para el juego un instante (parón) y se va.

Salidas:
- actualizarPortales(partida, dt).
  Todo cambio se anuncia con eventos (contratos/eventos.js).
*/

import { HECHIZOS } from './datos/jugador.js';
import { ENEMIGOS } from './datos/enemigos.js';
import { desplazar } from './comportamientos/comun.js';
import { golpearEnemigo, hechizar } from './combate.js';
import { distancia } from './util.js';
import { emitir } from './eventos.js';
import { EVENTO } from '../contratos/eventos.js';

const CENTRO = 0.3;     // casillas: más cerca del centro ya no se arrastra
const SUJETA = 0.15;    // s que lo deja sin atacar en cada paso (lo renueva mientras siga dentro)

function arrastrar(partida, portal, h, dt) {
  for (const e of partida.enemigos) {
    const d = distancia(e, portal);
    if (!e.vivo || d >= h.portal.alcance || d < CENTRO) continue;
    const fuerza = h.portal.fuerza * (ENEMIGOS[e.tipo].jefe ? 0.5 : 1);
    desplazar(partida, e, (portal.x - e.x) / d * fuerza, (portal.y - e.y) / d * fuerza, dt);
    if (!e.hechizo || e.hechizo.tipo === 'fuego' || e.hechizo.tipo === 'portal') hechizar(partida, e, 'portal', SUJETA);
  }
}

function cerrar(partida, portal, h) {
  emitir(partida, EVENTO.EXPLOSION, { x: portal.x, y: portal.y, hechizo: 'invocacion', radio: h.radio });
  for (const e of [...partida.enemigos]) {
    if (e.vivo && distancia(e, portal) < h.radio) golpearEnemigo(partida, e, h.dano, portal, 'magia', 'invocacion');
  }
  partida.pausaImpacto = Math.max(partida.pausaImpacto, h.paron);
}

export function actualizarPortales(partida, dt) {
  const h = HECHIZOS.invocacion;
  for (const portal of partida.portales) {
    portal.t += dt;
    if (portal.t < h.portal.duracion) arrastrar(partida, portal, h, dt);
    else cerrar(partida, portal, h);
  }
  partida.portales = partida.portales.filter(p => p.t < h.portal.duracion);
}
