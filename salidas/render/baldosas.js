/*
SUME DOCBLOCK

Nombre: baldosas
Tipo: Salida

Entradas:
- El mapa de la zona (su suelo por casilla y su tema) y coordenadas de casilla.

Acciones:
- Dibuja la baldosa de las láminas que le toca a cada casilla según su
  suelo (césped, tierra, camino, losa o agua). Elige la variante por ruido
  determinista y la estira al rombo isométrico, un poco más grande para
  tapar costuras. En el templo, la losa y la runa son losas gruesas de
  piedra (templo-piezas.js): se ve su canto en el borde de delante.

Salidas:
- BALDOSAS, SUELOS_TEMPLO, baldosasListas(), dibujarBaldosa(mapa, x, y): boolean (false si
  aún no cargó: usar el código).
*/

import { iso, CASILLA } from './iso.js';
import { dibujarSprite, spriteListo, imagenSprite } from './sprites.js';
import { ruido } from '../../logica/util.js';
import { sueloCasilla } from '../../logica/mapa.js';
import { PIEZAS_TEMPLO } from './templo-piezas.js';

export const BALDOSAS = Object.freeze({
  cesped: ['suelos/cesped-1', 'suelos/cesped-2', 'suelos/cesped-3'],
  tierra: ['suelos/tierra-1', 'suelos/tierra-2', 'suelos/tierra-3'],
  camino: ['suelos/camino-1', 'suelos/camino-2', 'suelos/camino-3'],
  losa: ['suelos/losa-1', 'suelos/losa-2', 'suelos/losa-3'],
  agua: ['suelos/agua-1', 'suelos/agua-1', 'suelos/agua-2', 'suelos/agua-3'],
  runa: ['suelos/losa-1', 'suelos/losa-2', 'suelos/losa-3'],
});

// Templo: losas de piedra con canto; la cara de arriba está a esta altura del dibujo (de arriba abajo).
const LOSA_TEMPLO = 0.41;
export const SUELOS_TEMPLO = Object.freeze({
  losa: ['suelo-1', 'suelo-2', 'suelo-3', 'suelo-4', 'suelo-5', 'suelo-6', 'suelo-7', 'suelo-8', 'suelo-9', 'suelo-2', 'suelo-1', 'suelo-raiz'].map(n => PIEZAS_TEMPLO[n].sprite),
  runa: ['suelo-runa-1', 'suelo-runa-2', 'suelo-runa-3', 'suelo-runa-4', 'suelo-runa-5'].map(n => PIEZAS_TEMPLO[n].sprite),
});

export function baldosasListas() {
  return [...Object.values(BALDOSAS), ...Object.values(SUELOS_TEMPLO)].flat().every(spriteListo);
}

const ANCHO = CASILLA.ancho * 1.08;
const ALTO = ANCHO / 2;

function losaTemplo(variantes, x, y) {
  const nombre = variantes[Math.floor(ruido(x, y, 21) * variantes.length)];
  const img = imagenSprite(nombre);
  if (!img) return false;
  const { x: x0, y: y0 } = iso(x, y);
  return dibujarSprite(nombre, x0, y0, { alto: ANCHO * img.naturalHeight / img.naturalWidth, ancho: ANCHO, ancla: LOSA_TEMPLO, voltear: ruido(x, y, 22) > 0.5 });
}

export function dibujarBaldosa(mapa, x, y) {
  const suelo = sueloCasilla(mapa, x, y);
  if (mapa.tema === 'templo' && SUELOS_TEMPLO[suelo]) return losaTemplo(SUELOS_TEMPLO[suelo], x, y);
  const variantes = BALDOSAS[suelo] ?? BALDOSAS.cesped;
  const nombre = variantes[Math.floor(ruido(x, y, 21) * variantes.length)];
  const { x: x0, y: y0 } = iso(x, y);
  return dibujarSprite(nombre, x0, y0, { alto: ALTO, ancho: ANCHO, ancla: 0.5, voltear: ruido(x, y, 22) > 0.5 });
}
