/*
SUME DOCBLOCK

Nombre: marcador
Tipo: Salida

Entradas:
- La partida (objetivo de la magia, energía del jugador, si está activa) y el reloj.

Acciones:
- Señala al enemigo al que iría la magia: anillo que gira bajo sus pies
  y un rombo que bota sobre su cabeza. Con energía es azul brillante; sin
  energía, gris apagado.

Salidas:
- dibujarAnilloObjetivo(partida, t), dibujarRomboObjetivo(partida, t).
*/

import { pincel, poligono } from './pincel.js';
import { iso } from './iso.js';
import { ENEMIGOS } from '../../logica/datos/enemigos.js';
import { MAGIA } from '../../logica/datos/jugador.js';
import { ASPECTO_ENEMIGOS, alturaEnemigo } from './aspecto.js';
import { spriteListo } from './sprites.js';

const COLOR_LISTO = '#7fe8ff';
const COLOR_SIN_ENERGIA = '#a9b7b4';

function objetivoVisible(partida) {
  return partida.activo && partida.objetivo?.vivo ? partida.objetivo : null;
}

function colorMarcador(partida) {
  return partida.jugador.mana >= MAGIA.coste ? COLOR_LISTO : COLOR_SIN_ENERGIA;
}

export function dibujarAnilloObjetivo(partida, t) {
  const e = objetivoVisible(partida);
  if (!e) return;
  const g = pincel();
  const { x, y } = iso(e.x, e.y);
  const jefe = Boolean(ENEMIGOS[e.tipo].jefe);
  const rx = jefe ? 46 : 26, ry = jefe ? 19 : 11;
  g.save();
  g.strokeStyle = colorMarcador(partida);
  g.lineWidth = 3;
  g.globalAlpha = 0.85;
  for (let i = 0; i < 4; i++) {
    const inicio = t * 2.2 + i * Math.PI / 2;
    g.beginPath();
    g.ellipse(x, y + 2, rx, ry, 0, inicio, inicio + 0.9);
    g.stroke();
  }
  g.restore();
}

export function dibujarRomboObjetivo(partida, t) {
  const e = objetivoVisible(partida);
  if (!e) return;
  const { x, y } = iso(e.x, e.y);
  const base = spriteListo(ASPECTO_ENEMIGOS[e.tipo]?.quieto) ? alturaEnemigo(e.tipo) + 36 : (ENEMIGOS[e.tipo].jefe ? 124 : 96);
  const alto = base + Math.abs(Math.sin(t * 5)) * 5;
  const cy = y - alto;
  poligono([[x, cy + 9], [x - 7, cy], [x, cy - 5], [x + 7, cy]], colorMarcador(partida), '#123b47', 2);
}
