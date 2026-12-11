/*
SUME DOCBLOCK

Nombre: jefe
Tipo: Lógica

Entradas:
- La partida.

Acciones:
- Localiza al Guardián. Al bajar al umbral de vida pasa a su segunda fase
  (una sola vez) y se acelera; al bajar al umbral final entra en su fase
  final (una sola vez) y llama refuerzos.

Salidas:
- buscarJefe(partida): Enemigo | undefined.
- revisarFaseJefe(partida): void; emite EVENTO.FASE_JEFE y EVENTO.REFUERZOS.
*/

import { ENEMIGOS, FASE_JEFE } from './datos/enemigos.js';
import { emitir } from './eventos.js';
import { crearEnemigo } from './fabrica.js';
import { esLibre } from './mapa.js';
import { EVENTO } from '../contratos/eventos.js';

export function buscarJefe(partida) {
  return partida.enemigos.find(e => ENEMIGOS[e.tipo].jefe);
}

function llamarRefuerzos(partida, jefe) {
  const { tipo, cantidad } = ENEMIGOS[jefe.tipo].refuerzos;
  for (let i = 0; i < cantidad; i++) {
    const lado = i % 2 ? 1 : -1;
    const x = jefe.x + lado * 0.9, y = jefe.y + 0.4;
    const libre = esLibre(partida.mapa, x, y, 0.2, partida.puertaAbierta);
    partida.enemigos.push(crearEnemigo(tipo, libre ? x : jefe.x, libre ? y : jefe.y));
  }
  emitir(partida, EVENTO.REFUERZOS, { x: jefe.x, y: jefe.y });
}

export function revisarFaseJefe(partida) {
  const jefe = buscarJefe(partida);
  if (!jefe?.vivo) return;
  if (!partida.faseJefe && jefe.vida <= FASE_JEFE.umbral) {
    partida.faseJefe = true;
    jefe.vel = FASE_JEFE.vel;
    emitir(partida, EVENTO.FASE_JEFE, { x: jefe.x, y: jefe.y });
  }
  if (!partida.faseFinal && jefe.vida <= FASE_JEFE.umbralFinal) {
    partida.faseFinal = true;
    llamarRefuerzos(partida, jefe);
  }
}
