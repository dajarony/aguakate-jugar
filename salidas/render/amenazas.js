/*
SUME DOCBLOCK

Nombre: amenazas
Tipo: Salida

Entradas:
- La partida (enemigos avisando o atacando, proyectiles y peligros) y el reloj.

Acciones:
- Dibuja en el suelo lo que va a hacer daño, para que el jugador pueda leerlo
  y esquivarlo: área de la onda que se llena, flecha de la embestida, cono
  de la llamarada, círculos de los pilares, fuego en el suelo.
- Dibuja por encima los proyectiles enemigos (esporas y espíritus) y los
  pilares ya activos.

Salidas:
- dibujarAvisosSuelo(partida, t), dibujarAmenazasAltas(partida, t).
*/

import { pincel, circulo, elipse, poligono } from './pincel.js';
import { iso, CASILLA } from './iso.js';
import { dibujarSprite } from './sprites.js';
import { ENEMIGOS } from '../../logica/datos/enemigos.js';

const SX = CASILLA.ancho / 2, SY = CASILLA.alto / 2;

function elipseSuelo(x, y, radio, trazo, relleno = null, grosor = 3) {
  const g = pincel();
  const c = iso(x, y);
  g.beginPath();
  g.ellipse(c.x, c.y, radio * SX * 1.414, radio * SY * 1.414, 0, 0, Math.PI * 2);
  if (relleno) { g.fillStyle = relleno; g.fill(); }
  if (trazo) { g.strokeStyle = trazo; g.lineWidth = grosor; g.stroke(); }
}

function carga(e) {
  return 1 - Math.max(0, e.preaviso) / e.preavisoTotal;
}

function avisoOnda(e) {
  const radio = ENEMIGOS[e.tipo].onda.radio;
  elipseSuelo(e.x, e.y, radio, '#ff6b5acc', '#ff6b5a22');
  elipseSuelo(e.x, e.y, radio * carga(e), null, '#ff6b5a44');
}

function avisoLinea(e, largo) {
  const g = pincel();
  const a = iso(e.x, e.y), b = iso(e.x + e.dirAtaque.x * largo, e.y + e.dirAtaque.y * largo);
  g.save();
  g.globalAlpha = 0.35 + carga(e) * 0.5;
  g.strokeStyle = '#ff6b5a';
  g.lineWidth = 14;
  g.lineCap = 'round';
  g.beginPath();
  g.moveTo(a.x, a.y);
  g.lineTo(b.x, b.y);
  g.stroke();
  const ang = Math.atan2(b.y - a.y, b.x - a.x);
  poligono([[b.x + Math.cos(ang) * 14, b.y + Math.sin(ang) * 14], [b.x + Math.cos(ang + 2.4) * 16, b.y + Math.sin(ang + 2.4) * 16], [b.x + Math.cos(ang - 2.4) * 16, b.y + Math.sin(ang - 2.4) * 16]], '#ff6b5a');
  g.restore();
}

function cono(e, relleno, trazo) {
  const p = ENEMIGOS[e.tipo].llamarada;
  const base = Math.atan2(e.dirAtaque.y, e.dirAtaque.x);
  const puntos = [[iso(e.x, e.y).x, iso(e.x, e.y).y]];
  for (let k = -4; k <= 4; k++) {
    const ang = base + (p.apertura * k) / 4;
    const q = iso(e.x + Math.cos(ang) * p.alcance, e.y + Math.sin(ang) * p.alcance);
    puntos.push([q.x, q.y]);
  }
  poligono(puntos, relleno, trazo, 3);
}

function avisoDe(e) {
  const d = ENEMIGOS[e.tipo];
  if (e.ataque === 'onda') return avisoOnda(e);
  if (e.ataque === 'embestida') return avisoLinea(e, d.embestida.velocidad * d.embestida.duracion);
  if (e.ataque === 'rodar') return avisoLinea(e, 3);
  if (e.ataque === 'llamarada') return cono(e, '#ff8a3a33', '#ff6b3acc');
}

function dibujarLlamarada(e, t) {
  const g = pincel();
  g.save();
  g.globalAlpha = 0.75 + Math.sin(t * 40) * 0.15;
  cono(e, '#ffb03acc', '#ff5a1a');
  g.restore();
}

function dibujarFuego(p, t) {
  const c = iso(p.x, p.y);
  const g = pincel();
  g.save();
  g.globalAlpha = Math.min(1, p.vida * 1.5);
  elipse(c.x, c.y, p.radio * SX * 1.3, p.radio * SY * 1.3, '#ff5a1a55');
  for (let i = 0; i < 3; i++) {
    const fx = c.x + (i - 1) * 9, alto = 14 + Math.sin(t * 12 + i * 2 + p.x) * 5;
    poligono([[fx - 6, c.y], [fx, c.y - alto], [fx + 6, c.y]], i === 1 ? '#ffd23a' : '#ff7a1a');
  }
  g.restore();
}

function dibujarAvisoPilar(p) {
  const llenado = 1 - Math.max(0, p.aviso) / 0.9;
  elipseSuelo(p.x, p.y, p.radio, '#ff6b5acc', '#ff6b5a22');
  elipseSuelo(p.x, p.y, p.radio * Math.min(1, llenado), null, '#ff6b5a55');
}

export function dibujarAvisosSuelo(partida, t) {
  for (const e of partida.enemigos) {
    if (!e.vivo) continue;
    if (e.preaviso > 0 && e.ataque) avisoDe(e);
    if (e.estado === 'llameando') dibujarLlamarada(e, t);
  }
  for (const p of partida.peligros) {
    if (p.tipo === 'fuego') dibujarFuego(p, t);
    else if (p.tipo === 'pilar' && p.aviso > 0) dibujarAvisoPilar(p);
  }
}

function dibujarProyectil(p, t) {
  const c = iso(p.x, p.y, 0.5);
  if (p.clase === 'espiritu') {
    if (dibujarSprite('enemigos-2/espiritu', c.x, c.y + 14, { alto: 30 })) return;
    circulo(c.x, c.y, 9, '#9fdcff', '#3b7bbf', 2);
    return;
  }
  if (p.clase === 'fuego') {
    // Bola de fuego del pimiento morado: su dibujo mira a la derecha; se gira hacia donde va.
    const q = iso(p.x + p.vx * 0.05, p.y + p.vy * 0.05, 0.5);
    const angulo = Math.atan2(q.y - c.y, q.x - c.x), izquierda = Math.cos(angulo) < 0;
    if (dibujarSprite('anim/pimiento-morado/bola/000', c.x, c.y, { alto: 26, ancla: 0.5, voltear: izquierda, angulo: izquierda ? Math.PI - angulo : angulo })) return;
    circulo(c.x, c.y, 10, '#ff9a2acc');
    circulo(c.x, c.y, 5, '#fff3a0');
    return;
  }
  for (let i = 0; i < 4; i++) {
    const a = t * 3 + i * 1.6;
    circulo(c.x + Math.cos(a) * 7, c.y + Math.sin(a) * 4, 7, '#b77be0aa');
  }
  circulo(c.x, c.y, 6, '#e3b8ffcc');
}

export function dibujarAmenazasAltas(partida, t) {
  for (const p of partida.peligros) {
    if (p.tipo !== 'pilar' || p.aviso > 0) continue;
    const c = iso(p.x, p.y);
    if (!dibujarSprite('colmena-guardian/guardian-pilares', c.x, c.y + 6, { alto: 74 })) poligono([[c.x - 14, c.y], [c.x, c.y - 50], [c.x + 14, c.y]], '#9a8f72', '#4a4433', 2);
  }
  for (const p of partida.proyectiles) dibujarProyectil(p, t);
}
