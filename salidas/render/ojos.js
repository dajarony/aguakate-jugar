/*
SUME DOCBLOCK

Nombre: ojos
Tipo: Salida

Entradas:
- Posición de la cara, separación y radio de los ojos, y el estado de ánimo
  { mirar: {x, y} en pantalla, parpadeo: 0..1, enfado: 0..1 }.

Acciones:
- Dibuja un par de ojos expresivos: blanco con contorno, pupila que mira
  hacia donde se le indica, brillo, párpado al parpadear y cejas de enfado.

Salidas:
- dibujarOjos(x, y, opciones), miradaEnPantalla(dir, alcance), parpadeo(t, semilla).
*/

import { circulo, elipse, linea } from './pincel.js';

/** Convierte una dirección del mundo a un desplazamiento de pupila en pantalla. */
export function miradaEnPantalla(dir, alcance) {
  const sx = dir.x - dir.y, sy = (dir.x + dir.y) / 2;
  const largo = Math.hypot(sx, sy) || 1;
  return { x: sx / largo * alcance, y: sy / largo * alcance };
}

/** 1 = ojo abierto, 0 = cerrado. Parpadea un instante cada ~3 s. */
export function parpadeo(t, semilla) {
  const fase = (t * 0.33 + semilla * 0.618) % 1;
  return fase < 0.04 ? Math.abs(fase - 0.02) / 0.02 : 1;
}

function dibujarOjo(cx, cy, r, mirar, abierto, pupila) {
  elipse(cx, cy, r, r * Math.max(0.12, abierto), '#fffdf2', '#2a1d1a', 1.4);
  if (abierto < 0.35) return;
  circulo(cx + mirar.x, cy + mirar.y, r * 0.55, pupila);
  circulo(cx + mirar.x - r * 0.2, cy + mirar.y - r * 0.25, r * 0.2, '#ffffff');
}

function dibujarCejas(x, y, separacion, r, enfado) {
  const alto = y - r - 2;
  const caida = 2 + enfado * 4;
  linea(x - separacion - r, alto - caida, x - separacion + r * 0.8, alto + caida * 0.3, '#2a1d1a', 2.4);
  linea(x + separacion + r, alto - caida, x + separacion - r * 0.8, alto + caida * 0.3, '#2a1d1a', 2.4);
}

export function dibujarOjos(x, y, { separacion = 7, radio = 4, mirar = { x: 0, y: 0 }, abierto = 1, enfado = 0, pupila = '#1d1720' } = {}) {
  dibujarOjo(x - separacion, y, radio, mirar, abierto, pupila);
  dibujarOjo(x + separacion, y, radio, mirar, abierto, pupila);
  if (enfado > 0) dibujarCejas(x, y, separacion, radio, enfado);
}
