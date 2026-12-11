/*
SUME DOCBLOCK

Nombre: enemigos
Tipo: Lógica

Entradas:
- La partida y dt.

Acciones:
- Cada paso, para cada enemigo vivo: enfría sus tiempos, aplica su
  retroceso y lo que le queda congelado o atrapado (al descongelarse, el
  hielo se rompe: EVENTO.DESHIELO), resuelve el ataque
  avisado cuando acaba el preaviso y, si no,
  deja actuar a su comportamiento (comportamientos/). Al final los separa
  para que no se amontonen.

Salidas:
- crearEnemigo(tipo, x, y) (reexportado de fabrica.js), actualizarEnemigos(partida, dt).
*/

import { IA } from './datos/enemigos.js';
import { comportamientoDe } from './comportamientos/indice.js';
import { desplazar, puedeOcupar } from './comportamientos/comun.js';
import { emitir } from './eventos.js';
import { EVENTO } from '../contratos/eventos.js';

export { crearEnemigo } from './fabrica.js';

function enfriar(partida, e, dt) {
  e.inv = Math.max(0, e.inv - dt);
  e.aturdido = Math.max(0, e.aturdido - dt);
  e.cdAtaque = Math.max(0, e.cdAtaque - dt);
  e.intangible = Math.max(0, e.intangible - dt);
  if (e.hechizo && (e.hechizo.t -= dt) <= 0) { // congelado, atrapado o ardiendo (combate.js)
    if (e.hechizo.tipo === 'hielo') emitir(partida, EVENTO.DESHIELO, { x: e.x, y: e.y }); // el hielo se rompe
    e.hechizo = null;
  }
  if (e.hechizo && e.hechizo.tipo !== 'fuego') e.aturdido = Math.max(e.aturdido, e.hechizo.t); // ni un golpe lo suelta antes
}

function aplicarRetroceso(partida, e, dt) {
  if (e.tRetroceso <= 0) return;
  e.tRetroceso = Math.max(0, e.tRetroceso - dt);
  desplazar(partida, e, e.retroceso.x, e.retroceso.y, dt);
}

function resolverPreaviso(partida, e, dt) {
  e.preaviso -= dt;
  if (e.preaviso > 0) return;
  const ataque = e.ataque;
  e.ataque = null;
  comportamientoDe(e).ataques[ataque]?.(partida, e);
}

function actualizarEnemigo(partida, e, dt) {
  e.moviendo = false;
  enfriar(partida, e, dt);
  aplicarRetroceso(partida, e, dt);
  if (e.preaviso > 0) return resolverPreaviso(partida, e, dt);
  comportamientoDe(e).actualizar(partida, e, dt);
}

function empujable(e) {
  return e.vivo && e.vel > 0 && e.estado !== 'oculto';
}

function separar(partida) {
  const lista = partida.enemigos.filter(empujable);
  for (let i = 0; i < lista.length; i++) {
    for (let k = i + 1; k < lista.length; k++) {
      const a = lista[i], b = lista[k];
      const d = Math.hypot(b.x - a.x, b.y - a.y);
      if (d >= IA.separacion) continue;
      const angulo = d < 0.001 ? i * 2.4 + k : Math.atan2(b.y - a.y, b.x - a.x); // encima: reparte en abanico
      const empuje = (IA.separacion - d) / 2;
      const ex = Math.cos(angulo) * empuje, ey = Math.sin(angulo) * empuje;
      if (puedeOcupar(partida, a, a.x - ex, a.y - ey)) { a.x -= ex; a.y -= ey; }
      if (puedeOcupar(partida, b, b.x + ex, b.y + ey)) { b.x += ex; b.y += ey; }
    }
  }
}

export function actualizarEnemigos(partida, dt) {
  for (const e of [...partida.enemigos]) {
    if (e.vivo && partida.activo) actualizarEnemigo(partida, e, dt);
  }
  separar(partida);
  if (partida.enemigos.length > 24) partida.enemigos = partida.enemigos.filter(e => e.vivo);
}
