/*
SUME DOCBLOCK

Nombre: objetos (render)
Tipo: Salida

Entradas:
- Un objeto que recoger ({ tipo, x, y }) y el reloj.

Acciones:
- Dibuja los objetos de los encargos con un brillo que late para que se
  encuentren fácil. La caña de pescar se dibuja por código (no hay sprite).

Salidas:
- dibujarObjeto(objeto, t): void.
*/

import { pincel, elipse, circulo, linea } from './pincel.js';
import { iso } from './iso.js';

function cana(x, y, t) {
  const g = pincel();
  linea(x - 14, y - 2, x + 12, y - 30, '#8a5a2a', 4);
  linea(x - 14, y - 2, x + 12, y - 30, '#c08a4a', 1.5);
  g.save();
  g.setLineDash?.([2, 3]);
  linea(x + 12, y - 30, x + 16, y - 6 + Math.sin(t * 2) * 2, '#f4f0e0', 1);
  g.restore();
  circulo(x + 16, y - 5 + Math.sin(t * 2) * 2, 3, '#e8533a', '#ffffff', 1);
  circulo(x - 8, y - 8, 4, '#6a4a2a');
}

/** El sombrero del Mago, con la gallina que se puso a empollar dentro. */
function sombrero(x, y, t) {
  const g = pincel();
  elipse(x, y - 4, 20, 7, '#3b2a6e', '#21173f', 1.5); // ala
  g.beginPath();
  g.moveTo(x - 12, y - 6);
  g.quadraticCurveTo(x - 4, y - 26, x + 9, y - 38 + Math.sin(t * 2) * 1.5); // punta doblada
  g.quadraticCurveTo(x + 4, y - 22, x + 12, y - 6);
  g.closePath();
  g.fillStyle = '#4b3690';
  g.fill();
  g.strokeStyle = '#21173f';
  g.lineWidth = 1.5;
  g.stroke();
  linea(x - 11, y - 9, x + 11, y - 9, '#ffd23a', 3); // cinta
  circulo(x - 2, y - 20, 2, '#fff2b0');
  circulo(x + 4, y - 28, 1.5, '#fff2b0');
  // la gallina asomando
  circulo(x + 13, y - 12, 6, '#fffaf0', '#c9b9a0', 1);
  linea(x + 13, y - 18, x + 13, y - 21, '#e8533a', 3);
  circulo(x + 15, y - 13, 1.2, '#2b1a10');
  linea(x + 18, y - 12, x + 21, y - 11, '#f2a33a', 2);
}

/** El cristal de escarcha: un prisma azul que destella. */
function cristal(x, y, t) {
  const g = pincel();
  const brillo = 0.6 + Math.sin(t * 5) * 0.3;
  g.beginPath();
  g.moveTo(x, y - 34);
  g.lineTo(x + 9, y - 16);
  g.lineTo(x + 5, y - 2);
  g.lineTo(x - 5, y - 2);
  g.lineTo(x - 9, y - 16);
  g.closePath();
  g.fillStyle = '#8fd8ff';
  g.fill();
  g.strokeStyle = '#2f7fb8';
  g.lineWidth = 1.5;
  g.stroke();
  linea(x, y - 34, x, y - 2, '#e8f8ff', 1.5);
  linea(x - 9, y - 16, x + 9, y - 16, '#c8ecff', 1);
  g.globalAlpha = brillo;
  circulo(x - 3, y - 24, 2.5, '#ffffff');
  g.globalAlpha = 1;
}

const DIBUJOS = Object.freeze({ cana, sombrero, cristal });

export function dibujarObjeto(objeto, t) {
  const g = pincel();
  const { x, y } = iso(objeto.x, objeto.y);
  g.globalAlpha = 0.45 + Math.sin(t * 4) * 0.2;
  elipse(x, y, 26, 12, '#fff3a0');
  g.globalAlpha = 1;
  DIBUJOS[objeto.tipo]?.(x, y - Math.abs(Math.sin(t * 3)) * 3, t);
}
