/*
SUME DOCBLOCK

Nombre: animacion
Tipo: Salida

Entradas:
- Una animación de la tabla ANIMACIONES (animaciones.js), qué fotograma
  dibujar o el reloj, y dónde y cómo (altura, volteo, ángulo, color de silueta).

Acciones:
- Dibuja un fotograma de una animación por fotogramas con sus pies en (x, y):
  aplica su escala (altoRel), su ancla y su desplazamiento dx (que, volteado,
  cambia de lado), para que el personaje no salte al pasar de una animación a otra.
- Dice si todos sus fotogramas están cargados y cuál toca en bucle.

Salidas:
- animacionDe(personaje, nombre), animacionLista(anim), fotogramaEnBucle(anim, t),
  dibujarFotogramaAnim(anim, i, x, y, opciones): boolean.
*/

import { ANIMACIONES } from './animaciones.js';
import { dibujarSprite, spriteListo } from './sprites.js';

export function animacionDe(personaje, nombre) {
  return ANIMACIONES[personaje]?.[nombre] ?? null;
}

export function animacionLista(anim) {
  return Boolean(anim) && anim.sprites.every(spriteListo);
}

export function fotogramaEnBucle(anim, t) {
  const n = anim.sprites.length;
  return ((Math.floor(t * anim.fps) % n) + n) % n;
}

export function dibujarFotogramaAnim(anim, i, x, y, { alto, voltear = false, angulo = 0, color = null } = {}) {
  const h = alto * anim.altoRel;
  const i0 = Math.max(0, Math.min(anim.sprites.length - 1, i));
  return dibujarSprite(anim.sprites[i0], x + anim.dx * h * (voltear ? -1 : 1), y, { alto: h, ancla: anim.ancla, voltear, angulo, color });
}
