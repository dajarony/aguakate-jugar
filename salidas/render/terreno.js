/*
SUME DOCBLOCK

Nombre: terreno
Tipo: Salida

Entradas:
- El mapa de la zona, coordenadas de casilla y, para el agua viva, el reloj.

Acciones:
- Dibuja el suelo de una casilla con la baldosa de las láminas (baldosas.js)
  o, si aún no cargó, por código (césped, agua, muro, puerta, vado) con
  hierba, flores y brillos del agua. También las flores sueltas.
  Los puentes del mapa (letras H y V) llevan el puente de las láminas. Muro y puerta con altura los pinta
  muros.js; aquí solo su versión por código si los sprites no han cargado.

Salidas:
- dibujarCasilla(mapa, x, y): parte fija; dibujarAguaViva(x, y, t): olas;
  dibujarFlores(x, y).
*/

import { pincel, poligono, circulo, linea } from './pincel.js';
import { iso, CASILLA } from './iso.js';
import { ruido } from '../../logica/util.js';
import { tipoCasilla } from '../../logica/mapa.js';
import { dibujarSprite } from './sprites.js';
import { PUENTE } from './aspecto.js';
import { muroListo } from './muros.js';
import { dibujarBaldosa } from './baldosas.js';

const CESPED = ['#6aab49', '#75b854', '#84c259', '#77b950', '#6db653'];
const SUELO = Object.freeze({ water: '#4daeda', wall: '#a7a27a', gate: '#b8a17b' });
const W = CASILLA.ancho / 2, H = CASILLA.alto / 2;

function rombo(x0, y0) {
  return [[x0, y0 - H], [x0 + W, y0], [x0, y0 + H], [x0 - W, y0]];
}

function dibujarBrilloAgua(x, y, x0, y0) {
  if (ruido(x + 4, y) > 0.78) circulo(x0 + 4, y0 - 4, 3, '#eaffff88');
}

/** Parte animada del agua: se dibuja cada fotograma encima del suelo fijo. */
export function dibujarAguaViva(x, y, t) {
  const g = pincel();
  const { x: x0, y: y0 } = iso(x, y);
  const ola = (t * 2.4 + x) % 1;
  linea(x0 - 10 + ola * 9, y0 - 1, x0 + 8 + ola * 6, y0 + 1, '#c4f6ff90', 2);
  g.globalAlpha = 0.3 + 0.3 * Math.sin(t * 2 + x + y);
  linea(x0 - 13, y0 + 5, x0 - 2, y0 + 6, '#e8ffff', 2);
  linea(x0 + 5, y0 - 7, x0 + 17, y0 - 6, '#b2faff', 2);
  g.globalAlpha = 1;
}

function dibujarHierba(x, y, x0, y0, a) {
  if (a > 0.42) {
    for (let i = 0; i < 3; i++) {
      const dx = (ruido(x, y, 3 + i) - 0.5) * 45, dy = (ruido(x, y, 8 + i) - 0.5) * 20;
      linea(x0 + dx, y0 + dy + 2, x0 + dx - 2, y0 + dy - 2, '#407e33', 2);
    }
  }
  if (a > 0.73) {
    circulo(x0 - 10, y0 + 3, 3, '#fff4cf');
    circulo(x0 - 10, y0 + 3, 1.5, '#f4ab55');
  }
}

function dibujarMatas(x, y, x0, y0) {
  const a = ruido(x, y, 47);
  if (a <= 0.59) return;
  for (let i = 0; i < 4; i++) {
    const px = x0 + (ruido(x, y, 80 + i) - 0.5) * 52, py = y0 + (ruido(y, x, 84 + i) - 0.5) * 18;
    if (a > 0.88) {
      circulo(px, py - 2, 2.9, i % 2 ? '#ffe2dd' : '#ffffd3');
      circulo(px, py - 2, 1.2, '#e6a84e');
    } else {
      linea(px, py + 1, px - 2, py - 3, i % 2 ? '#2f7b3c' : '#9fcb5c', 1.5);
    }
  }
}

function dibujarPuerta(x0, y0) {
  poligono([[x0, y0 - 26], [x0 + 35, y0 - 9], [x0 + 35, y0 - 34], [x0, y0 - 52], [x0 - 35, y0 - 34], [x0 - 35, y0 - 9]], '#725536', '#c7a34e', 2);
  circulo(x0, y0 - 30, 11, '#a6f03f', '#e5ce69', 3);
  linea(x0, y0 - 50, x0, y0 - 12, '#e2c583', 3);
}

function dibujarMuro(x0, y0, a) {
  poligono([[x0, y0 - 40], [x0 + W, y0 - 21], [x0 + W, y0 - 3], [x0, y0 + 19], [x0 - W, y0 - 3], [x0 - W, y0 - 21]], '#878f70', '#536c4a', 1);
  poligono([[x0, y0 - 40], [x0 + W, y0 - 21], [x0, y0], [x0 - W, y0 - 21]], '#b8b68b', '#728362', 1);
  if (a > 0.3) linea(x0 - 2, y0 - 29, x0 + 7, y0 - 22, '#6aa34d', 4);
}

function dibujarPuente(x0, y0, eje) {
  const voltear = eje === 'x' ? PUENTE.voltear : !PUENTE.voltear;
  if (dibujarSprite(PUENTE.sprite, x0, y0 + 16, { alto: PUENTE.alto, voltear })) return;
  poligono(rombo(x0, y0), '#c79a5a', '#7c582e', 2);
  for (let i = -2; i <= 2; i++) linea(x0 + i * 11 - 9, y0 + i * 1.5 - 6, x0 + i * 11 + 3, y0 + i * 1.5 + 10, '#8d643b', 2);
}

/** Parte fija de la casilla (se pinta una vez en la capa del suelo). */
function dibujarSueloPorCodigo(x, y, tipo, x0, y0, a) {
  poligono(rombo(x0, y0), SUELO[tipo] ?? CESPED[Math.floor(a * 5)], tipo === 'water' ? '#86d9ef55' : '#315f3233', 1);
  if (tipo === 'water') dibujarBrilloAgua(x, y, x0, y0);
  else if (tipo === 'grass' || tipo === 'tree') dibujarHierba(x, y, x0, y0, a);
  if (tipo === 'grass') dibujarMatas(x, y, x0, y0);
}

export function dibujarCasilla(mapa, x, y) {
  const tipo = tipoCasilla(mapa, x, y, false);
  const { x: x0, y: y0 } = iso(x, y);
  const a = ruido(x, y);
  if (!dibujarBaldosa(mapa, x, y)) dibujarSueloPorCodigo(x, y, tipo, x0, y0, a);
  const conAltura = muroListo();
  if (tipo === 'gate' && !conAltura) dibujarPuerta(x0, y0);
  if (tipo === 'wall' && !conAltura) dibujarMuro(x0, y0, a);
  const puente = mapa.puentes.find(p => p.x === x && p.y === y);
  if (puente) dibujarPuente(x0, y0, puente.eje);
}

export function dibujarFlores(x, y) {
  const q = iso(x, y);
  for (let k = 0; k < 3; k++) {
    const px = q.x + ruido(x, k) * 26 - 13, py = q.y + ruido(y, k) * 9 - 4;
    circulo(px, py, 3, k % 2 ? '#f8c3d0' : '#fdf1a1');
    circulo(px, py, 1.2, '#edb74a');
  }
}
