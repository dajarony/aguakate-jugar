/*
SUME DOCBLOCK

Nombre: runa
Tipo: Salida

Entradas:
- Una runa ({ x, y, encendida }) y el reloj de animación.

Acciones:
- Dibuja la losa de la runa: apagada con un "!" o encendida con un halo que late.

Salidas:
- dibujarRuna(runa, t).
*/

import { pincel, poligono, elipse, circulo, texto } from './pincel.js';
import { iso } from './iso.js';

export function dibujarRuna(runa, t) {
  const g = pincel();
  const s = iso(runa.x, runa.y);
  elipse(s.x, s.y + 4, 26, 12, '#163b246e');
  poligono([[s.x, s.y - 9], [s.x + 19, s.y], [s.x + 19, s.y - 14], [s.x, s.y - 23], [s.x - 19, s.y - 14], [s.x - 19, s.y]], '#7c936c', '#405b44', 2);
  poligono([[s.x, s.y - 23], [s.x + 19, s.y - 14], [s.x, s.y - 6], [s.x - 19, s.y - 14]], runa.encendida ? '#a7d47e' : '#849476', '#4b6f4c', 1.5);
  circulo(s.x, s.y - 16, 9, runa.encendida ? '#dcff69' : '#577d62', runa.encendida ? '#edffa2' : '#afc4a4', 2);
  if (runa.encendida) {
    g.globalAlpha = 0.5 + Math.sin(t * 3) * 0.25;
    circulo(s.x, s.y - 16, 16, '#bdff5266');
    g.globalAlpha = 1;
  } else {
    texto('!', s.x, s.y - 42 + Math.sin(t * 4) * 2, { fuente: 'bold 17px sans-serif', relleno: '#fff5bf' });
  }
}
