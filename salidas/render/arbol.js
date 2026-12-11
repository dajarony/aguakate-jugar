/*
SUME DOCBLOCK

Nombre: arbol
Tipo: Salida

Entradas:
- Coordenadas de la casilla del árbol.

Acciones:
- Dibuja un árbol de las láminas (frondoso, pequeño, frutal, en flor, pino),
  elegido por ruido determinista: cada casilla tiene siempre el mismo árbol.
  Sin sprite cargado, dibuja la versión por código (tronco, copa y motas).

Salidas:
- dibujarArbol(x, y).
*/

import { elipse, circulo, linea } from './pincel.js';
import { iso } from './iso.js';
import { ruido } from '../../logica/util.js';
import { dibujarSprite } from './sprites.js';
import { ARBOLES } from './aspecto.js';

function dibujarTronco(p) {
  elipse(p.x, p.y + 4, 20, 9, '#315b2b88');
  linea(p.x, p.y - 2, p.x - 6, p.y - 44, '#755139', 12);
  linea(p.x - 6, p.y - 44, p.x + 2, p.y - 58, '#9d703c', 5);
}

function dibujarCopa(p, x, a) {
  const color = a > 0.58 ? '#76b947' : '#3a914b';
  for (let i = 0; i < 5; i++) {
    const dx = Math.cos(i * 2.45) * 17, dy = Math.sin(i * 2.45) * 9;
    circulo(p.x + dx, p.y - 66 + dy, 20 + ruido(i, x) * 4, i % 2 ? '#4da744' : color, '#35783b', 2);
  }
  circulo(p.x + 1, p.y - 77, 23, '#68b853', '#448a3c', 2);
  if (a > 0.7) {
    circulo(p.x - 14, p.y - 68, 4, '#ffe8a3');
    circulo(p.x + 10, p.y - 74, 4, '#ffd0b2');
  }
}

function dibujarMotas(p, x, y) {
  const a = ruido(x, y, 12);
  for (let i = 0; i < 8; i++) {
    const dx = (ruido(x, y, 17 + i) - 0.5) * 62, dy = (ruido(y, x, 35 + i) - 0.5) * 27 - 66;
    circulo(p.x + dx, p.y + dy, a > 0.53 ? 2.7 : 1.7, i % 3 === 0 ? '#f0eda2' : '#b9db67');
  }
  if (a > 0.83) {
    circulo(p.x + 16, p.y - 61, 4.5, '#f5a459', '#a85d30');
    circulo(p.x - 16, p.y - 72, 4, '#fdcc72', '#ae7b3a');
  }
}

function dibujarArbolSprite(p, x, y) {
  const arbol = ARBOLES[Math.floor(ruido(x, y, 5) * ARBOLES.length)];
  const alto = arbol.alto * (0.88 + ruido(x, y, 6) * 0.24);
  return dibujarSprite(arbol.sprite, p.x, p.y + 8, { alto, voltear: ruido(x, y, 7) > 0.5 });
}

export function dibujarArbol(x, y) {
  const p = iso(x, y);
  if (dibujarArbolSprite(p, x, y)) return;
  dibujarTronco(p);
  dibujarCopa(p, x, ruido(x, y));
  dibujarMotas(p, x, y);
}
