/*
SUME DOCBLOCK

Nombre: rastro
Tipo: Salida

Entradas:
- Una cosa que se arrastra ({ x, y }), cuánto ha recorrido (recorrido.js), el
  reloj y el color de su baba.

Acciones:
- Deja en el suelo un rastro de baba: una gota cada poco que avanza, que se
  aplasta y se desvanece. Es solo dibujo (la lógica no se entera) y lo
  recuerda por cosa, con un máximo de gotas.

Salidas:
- dibujarRastro(cosa, distancia, t, color): void.
*/

import { pincel, elipse } from './pincel.js';
import { iso } from './iso.js';

const GOTA_CADA = 0.32;  // casillas recorridas entre gota y gota
const VIDA = 1.6;        // segundos que tarda en secarse
const MAXIMO = 10;
const memoria = new WeakMap();

export function dibujarRastro(cosa, distancia, t, color) {
  let m = memoria.get(cosa);
  if (!m) {
    m = { ultima: distancia, gotas: [] };
    memoria.set(cosa, m);
  }
  if (distancia - m.ultima >= GOTA_CADA) {
    m.gotas.push({ x: cosa.x, y: cosa.y, t });
    m.ultima = distancia;
    if (m.gotas.length > MAXIMO) m.gotas.shift();
  }
  m.gotas = m.gotas.filter(gota => t - gota.t < VIDA && t >= gota.t);
  const g = pincel();
  for (const gota of m.gotas) {
    const f = (t - gota.t) / VIDA;
    const p = iso(gota.x, gota.y);
    g.globalAlpha = (1 - f) * 0.8;
    elipse(p.x, p.y + 2, 10 + f * 4, 4 + f * 1.5, color);
  }
  g.globalAlpha = 1;
}
