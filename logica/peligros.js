/*
SUME DOCBLOCK

Nombre: peligros
Tipo: Lógica

Entradas:
- La partida, la descripción de un peligro de suelo y dt.

Acciones:
- Gestiona zonas dañinas del suelo: fuego (activo al momento, dura unos
  segundos) y pilares del Guardián (avisan antes de activarse). Mientras
  están activas dañan al jugador que las pisa (respetando su invulnerabilidad).

Salidas:
- crearPeligro(partida, datos), actualizarPeligros(partida, dt).
*/

import { distancia } from './util.js';
import { herirJugador } from './dano.js';

const MAXIMO = 30;

export function crearPeligro(partida, { tipo, x, y, radio, aviso = 0, vida, dano = 1 }) {
  if (partida.peligros.length >= MAXIMO) partida.peligros.shift();
  partida.peligros.push({ tipo, x, y, radio, aviso, vida, dano });
}

export function actualizarPeligros(partida, dt) {
  for (const p of partida.peligros) {
    if (p.aviso > 0) {
      p.aviso -= dt;
      continue;
    }
    if (distancia(p, partida.jugador) < p.radio) herirJugador(partida, p.dano);
    p.vida -= dt;
  }
  partida.peligros = partida.peligros.filter(p => p.vida > 0);
}
