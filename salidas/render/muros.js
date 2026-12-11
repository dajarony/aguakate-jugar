/*
SUME DOCBLOCK

Nombre: muros
Tipo: Salida

Entradas:
- Coordenadas de una casilla de muro (y el tema de la zona) o de la puerta, si está abierta y el reloj.

Acciones:
- Dibuja el muro (en ruinas en el pueblo; de piedra con runas en el templo,
  si su pieza ya cargó) y el arco de la puerta como objetos con altura
  (se ordenan por profundidad con el resto). La puerta cerrada lleva un
  sello de luz que late; abierta, queda el arco para pasar por debajo.
  Sin sprite cargado no dibuja nada: terreno.js pinta la versión por código.

Salidas:
- muroListo(), dibujarMuro(x, y, tema), dibujarPuerta(x, y, abierta, t).
*/

import { pincel, circulo, elipse } from './pincel.js';
import { iso } from './iso.js';
import { dibujarSprite, spriteListo } from './sprites.js';
import { MURO, PUERTA, TEMPLO } from './aspecto.js';
import { CASILLA } from './iso.js';
import { ruido } from '../../logica/util.js';

export function muroListo() {
  return spriteListo(MURO.sprite) && spriteListo(PUERTA.sprite);
}

export function dibujarMuro(x, y, tema) {
  const s = iso(x, y);
  const m = TEMPLO.muro;
  if (tema === 'templo' && dibujarSprite(m.sprite, s.x, s.y + CASILLA.alto / 2, { alto: m.alto, ancla: m.ancla, voltear: ruido(x, y, 4) > 0.5 })) return;
  dibujarSprite(MURO.sprite, s.x, s.y + 10, { alto: MURO.alto * (0.9 + ruido(x, y, 9) * 0.2), voltear: ruido(x, y, 4) > 0.5 });
}

function dibujarSello(s, t) {
  const g = pincel();
  g.globalAlpha = 0.55 + 0.25 * Math.sin(t * 3);
  elipse(s.x, s.y - 38, 22, 34, '#b6ff6a66');
  circulo(s.x, s.y - 44, 11, '#e9ffb0cc', '#a6f03f', 3);
  g.globalAlpha = 1;
}

export function dibujarPuerta(x, y, abierta, t) {
  const s = iso(x, y);
  dibujarSprite(PUERTA.sprite, s.x, s.y + 12, { alto: PUERTA.alto });
  if (!abierta) dibujarSello(s, t);
}
