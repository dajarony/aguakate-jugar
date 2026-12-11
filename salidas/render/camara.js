/*
SUME DOCBLOCK

Nombre: camara
Tipo: Salida

Entradas:
- La cámara, el jugador y el lienzo (tamaño y escala).

Acciones:
- Sigue al jugador suavemente (interpolación del 7,5 % por fotograma);
  al entrar en otra zona se centra de golpe. En zonas grandes no se acerca
  al borde, para no enseñar lo que hay fuera del mapa.

Salidas:
- crearCamara(): { x, y, zona }, seguirJugador(camara, jugador, lienzo, zona, mapa): void.
*/

import { iso } from './iso.js';

const SUAVIDAD = 0.075;

export function crearCamara() {
  return { x: 0, y: 0, zona: null };
}

const MARGEN_BORDE = 7;      // casillas de borde (bosque) que la cámara no pasa
const ZONA_GRANDE = 30;      // en zonas pequeñas la cámara sigue al jugador sin límite

/** Punto que mira la cámara: el jugador, sin acercarse al borde de una zona grande. */
function foco(jugador, mapa) {
  if (!mapa || mapa.ancho < ZONA_GRANDE || mapa.alto < ZONA_GRANDE) return iso(jugador.x, jugador.y);
  const x = Math.min(Math.max(jugador.x, MARGEN_BORDE), mapa.ancho - 1 - MARGEN_BORDE);
  const y = Math.min(Math.max(jugador.y, MARGEN_BORDE), mapa.alto - 1 - MARGEN_BORDE);
  return iso(x, y);
}

export function seguirJugador(camara, jugador, lienzo, zona = null, mapa = null) {
  const punto = foco(jugador, mapa);
  const objetivoX = lienzo.ancho * 0.5 - punto.x * lienzo.escala;
  const objetivoY = lienzo.alto * 0.53 - punto.y * lienzo.escala;
  const suavidad = camara.zona === zona ? SUAVIDAD : 1; // nueva zona: sin barrido
  camara.zona = zona;
  camara.x += (objetivoX - camara.x) * suavidad;
  camara.y += (objetivoY - camara.y) * suavidad;
}
