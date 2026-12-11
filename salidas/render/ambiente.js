/*
SUME DOCBLOCK

Nombre: ambiente
Tipo: Salida

Entradas:
- La partida (adornos de la zona), el reloj y un filtro visible(x, y).

Acciones:
- Da vida al escenario sin afectar al juego:
  - mariposas que revolotean alrededor de las flores;
  - humo que sube de las chimeneas de las casas;
  - hojas que caen del Árbol Gigante y de algunos árboles.
- Todo sale del reloj y de la posición del adorno (sin estado), así que no
  cuesta memoria y es igual en cada partida.

Salidas:
- dibujarAmbiente(partida, t, visible): void.
*/

import { pincel, elipse, circulo } from './pincel.js';
import { iso } from './iso.js';
import { ASPECTO_ADORNOS } from './aspecto.js';
import { ruido } from '../../logica/util.js';

const CHIMENEAS = Object.freeze({ casaRoja: [0.18, 0.92], posada: [0.2, 0.95], casita: [0.12, 0.9], granero: [0.05, 0.9], panaderia: [0.15, 0.95], carpinteria: [0.08, 0.94], botica: [0.12, 0.96], armeria: [0, 0.96], colmenar: [0.14, 0.97], cottage: [0.1, 0.9] });
const COLORES_MARIPOSA = ['#ffd23a', '#ff9ad1', '#9fdcff', '#ffffff', '#ffb04a'];
const MAX_MARIPOSAS = 14;

function mariposa(a, t, i) {
  const g = pincel();
  const fase = t * 0.6 + i * 1.7;
  const mx = a.x + Math.cos(fase) * 1.1 + Math.sin(fase * 2.3) * 0.3;
  const my = a.y + Math.sin(fase * 0.8) * 0.8;
  const p = iso(mx, my, 0.55 + Math.sin(t * 2.5 + i) * 0.15);
  const ala = 2 + Math.abs(Math.sin(t * 16 + i)) * 4;
  const color = COLORES_MARIPOSA[i % COLORES_MARIPOSA.length];
  g.globalAlpha = 0.95;
  elipse(p.x - 3, p.y, ala, 3, color, '#3a2a1a', 1);
  elipse(p.x + 3, p.y, ala, 3, color, '#3a2a1a', 1);
  g.globalAlpha = 1;
}

function humo(a, t, i) {
  const g = pincel();
  const [dx, dy] = CHIMENEAS[a.tipo];
  const alto = ASPECTO_ADORNOS[a.tipo].alto;
  const base = iso(a.x, a.y);
  const cx = base.x + (a.voltear ? -dx : dx) * alto, cy = base.y - dy * alto;
  for (let k = 0; k < 4; k++) {
    const f = (t * 0.35 + k / 4 + i * 0.13) % 1;
    g.globalAlpha = (1 - f) * 0.45;
    circulo(cx + Math.sin(f * 6 + i) * 6 + f * 10, cy - f * 46, 4 + f * 9, '#eef0ea');
  }
  g.globalAlpha = 1;
}

function hojas(a, t, i, alto) {
  const g = pincel();
  const base = iso(a.x, a.y);
  for (let k = 0; k < 3; k++) {
    const f = (t * 0.18 + k / 3 + i * 0.37) % 1;
    const x = base.x + (ruido(i, k, 3) - 0.5) * alto * 0.7 + Math.sin(f * 9 + k) * 12;
    const y = base.y - alto * 0.7 + f * alto * 0.75;
    g.globalAlpha = Math.min(1, (1 - f) * 2);
    g.save();
    g.translate(x, y);
    g.rotate(f * 8 + k);
    elipse(0, 0, 5, 2.2, k % 2 ? '#7fd04e' : '#b7e46a');
    g.restore();
  }
  g.globalAlpha = 1;
}

export function dibujarAmbiente(partida, t, visible = () => true) {
  let mariposas = 0;
  partida.adornos.forEach((a, i) => {
    if (!visible(a.x, a.y)) return;
    if (a.tipo === 'flores' && mariposas < MAX_MARIPOSAS && ruido(a.x, a.y, 33) < 0.5) mariposa(a, t, mariposas++);
    else if (CHIMENEAS[a.tipo]) humo(a, t, i);
    else if (a.tipo === 'arbolGigante') hojas(a, t, i, ASPECTO_ADORNOS.arbolGigante.alto);
    else if (a.tipo === 'arbol' && ruido(a.x, a.y, 34) < 0.25) hojas(a, t, i, ASPECTO_ADORNOS.arbol.alto);
  });
}
