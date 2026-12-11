/*
SUME DOCBLOCK

Nombre: mecanismos (render)
Tipo: Salida

Entradas:
- La partida (mecanismos de la zona y premios sueltos) y el reloj.

Acciones:
- Dibuja los mecanismos de mazmorra (logica/mecanismos.js) con las piezas
  del Templo de la Raíz (aspecto.js, TEMPLO); mientras una pieza no ha
  cargado, con su dibujo por código:
  losas en el suelo (se hunden y brillan; las del acertijo llevan su
  símbolo y se ponen verdes al acertar; las de tiempo, un aro que se
  vacía), pinchos (suben y bajan), bloques hundidos en el agua (puente),
  tablillas con pista, estatuas (con la cara hacia donde miran; brillan al
  acertar), troncos colgados que se balancean, palancas, puertas (verde si
  la abre una señal, con ojo de llave si es cerradura, la grande del jefe;
  al abrirse se desvanecen y queda la abierta; si no han cargado, rejas de
  raíces), bloques de piedra (aro claro
  si están agarrados), cofres
  (el mismo dibujo que el cofre secreto), hierba (el arbusto de la
  naturaleza) y los premios sueltos (corazón, moneda), que botan.

Salidas:
- dibujarLosas(partida, t): void (capa del suelo: losas, pinchos y bloques hundidos),
- mecanismosConAltura(partida, t): [{ x, y, dibujar }] para ordenar por profundidad.
*/

import { pincel, poligono, elipse, circulo, linea, texto } from './pincel.js';
import { iso, CASILLA } from './iso.js';
import { TEMPLO, PIE_TEMPLO } from './aspecto.js';
import { PIEZAS_TEMPLO } from './templo-piezas.js';
import { dibujarSprite } from './sprites.js';
import { dibujarProp } from './props.js';
import { distancia } from '../../logica/util.js';
import { SIMBOLOS } from '../ui/textos.js';

const ALTO_REJA = 54;
const ALTO_BLOQUE = 40;
const RADIO_AVISO_COFRE = 2.1;
const aperturas = new WeakMap(); // reja → 0 (cerrada) … 1 (abierta), para que baje poco a poco

const punto = (x, y, z = 0) => { const s = iso(x, y); return [s.x, s.y - z]; };

/** Dibuja una pieza del templo con su base sobre la casilla (x, y); false si aún no ha cargado. */
function pieza(p, x, y, { voltear = false, z = 0 } = {}) {
  const s = iso(x, y);
  return dibujarSprite(p.sprite, s.x, s.y + CASILLA.alto / 2 * p.casilla - z, { alto: p.alto, ancla: p.ancla, voltear });
}

const LOSA_DE_SIMBOLO = Object.freeze({ gota: TEMPLO.losaGota, brote: TEMPLO.losaBrote, olas: TEMPLO.losaOlas, hoja: TEMPLO.losaHoja });

function losaTemplo(l) {
  if (l.aceptada) return pieza(TEMPLO.losaAcertada, l.x, l.y);
  if (l.simbolo) return pieza(LOSA_DE_SIMBOLO[l.simbolo] ?? TEMPLO.losaSubida, l.x, l.y, { z: l.activa ? -3 : 0 });
  return pieza(l.activa ? TEMPLO.losaHundida : TEMPLO.losaSubida, l.x, l.y);
}

function rombo(x, y, medio, z = 0) {
  return [punto(x - medio, y - medio, z), punto(x + medio, y - medio, z), punto(x + medio, y + medio, z), punto(x - medio, y + medio, z)];
}

function losaPorCodigo(l, hundida) {
  poligono(rombo(l.x, l.y, 0.4), '#3d4a3a', '#2a3328', 2);
  poligono(rombo(l.x, l.y, 0.33, hundida), l.aceptada ? '#8fd46a' : l.activa ? '#c9b46a' : '#9aa38a', '#59624f', 2);
  const s = iso(l.x, l.y);
  if (l.simbolo) texto(SIMBOLOS[l.simbolo] ?? '?', s.x, s.y - hundida + 6, { fuente: '18px sans-serif' });
  else circulo(s.x, s.y - hundida, 5, l.activa ? '#fff2a0' : '#6f7a64');
}

function losa(l, t) {
  const hundida = l.activa ? 2 : 6;
  if (!losaTemplo(l)) losaPorCodigo(l, hundida);
  const s = iso(l.x, l.y);
  if (l.tiempo && l.resto > 0) {
    const g = pincel();
    g.beginPath();
    g.ellipse(s.x, s.y - hundida, 26, 13, 0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (l.resto / l.tiempo));
    g.strokeStyle = '#fff2a0';
    g.lineWidth = 3;
    g.stroke();
  }
  if (!l.activa) return;
  const g = pincel();
  g.globalAlpha = 0.35 + Math.sin(t * 4) * 0.15;
  elipse(s.x, s.y - hundida, 30, 15, '#fff2a066');
  g.globalAlpha = 1;
}

function pinchos(p) {
  if (pieza(p.arriba ? TEMPLO.espinasArriba : TEMPLO.espinasAbajo, p.x, p.y)) return;
  poligono(rombo(p.x, p.y, 0.42), '#4a4f47', '#2a2d28', 2);
  const alto = p.arriba ? 20 : 3;
  for (const dx of [-0.24, 0, 0.24]) {
    for (const dy of [-0.24, 0, 0.24]) {
      const [x, y] = punto(p.x + dx, p.y + dy);
      poligono([[x - 4, y], [x, y - alto], [x + 4, y]], p.arriba ? '#c9ccd4' : '#6d716a', '#3a3d44', 1);
    }
  }
}

function tablilla(m) {
  if (pieza(TEMPLO.tablilla, m.x, m.y)) return;
  const s = iso(m.x, m.y);
  elipse(s.x, s.y + 3, 22, 9, '#1d2a1c66');
  poligono([[s.x - 18, s.y], [s.x + 18, s.y], [s.x + 16, s.y - 44], [s.x, s.y - 52], [s.x - 16, s.y - 44]], '#8d9783', '#4c5747', 2);
  (m.simbolos ?? []).forEach((sim, i) => texto(SIMBOLOS[sim] ?? '?', s.x, s.y - 38 + i * 10, { fuente: '9px sans-serif' }));
}

const DIRECCIONES = Object.freeze([[1, 0], [0, 1], [-1, 0], [0, -1]]);

function brillo(x, y, radio, t) {
  const g = pincel();
  g.globalAlpha = 0.35 + Math.sin(t * 4) * 0.15;
  circulo(x, y, radio, '#c0ff6d55');
  g.globalAlpha = 1;
}

function estatua(e, t) {
  const s = iso(e.x, e.y);
  const [dx, dy] = DIRECCIONES[e.mira];
  const [px, py] = punto(e.x + dx * 0.55, e.y + dy * 0.55);
  linea(s.x, s.y, px, py, e.activa ? '#dcff69' : '#6f7a64', 3); // la flecha del suelo dice hacia dónde mira
  circulo(px, py, 3.5, e.activa ? '#dcff69' : '#6f7a64');
  if (pieza(TEMPLO.estatuas[e.mira], e.x, e.y, { voltear: e.mira === 2 })) {
    if (e.activa) brillo(s.x, s.y - 34, 30, t);
    return;
  }
  elipse(s.x, s.y + 3, 30, 12, '#1d2a1c66');
  poligono(rombo(e.x, e.y, 0.36), '#8d9783', '#4c5747', 2);
  poligono(rombo(e.x, e.y, 0.36, 10), '#a3ae95', '#4c5747', 2);
  const cara = iso(e.x + dx * 0.16, e.y + dy * 0.16);
  const deFrente = dy > 0 || dx > 0; // mira hacia la cámara
  circulo(s.x, s.y - 30, 15, '#9aa38a', '#4c5747', 2);
  circulo(s.x, s.y - 50, 12, '#a3ae95', '#4c5747', 2);
  poligono([[s.x - 4, s.y - 60], [s.x - 14, s.y - 74], [s.x - 1, s.y - 64]], '#7fbf5a', '#3f6a2e', 1.5);
  poligono([[s.x + 4, s.y - 60], [s.x + 14, s.y - 74], [s.x + 1, s.y - 64]], '#7fbf5a', '#3f6a2e', 1.5);
  if (deFrente) {
    const ox = cara.x - s.x, oy = (cara.y - s.y) * 0.5;
    circulo(s.x + ox - 4, s.y - 52 + oy, 2.4, e.activa ? '#dcff69' : '#2f3a2a');
    circulo(s.x + ox + 4, s.y - 52 + oy, 2.4, e.activa ? '#dcff69' : '#2f3a2a');
  }
  if (e.activa) brillo(s.x, s.y - 40, 26, t);
}

function tronco(tr) {
  const ejeX = tr.eje === 'x';
  const centro = ejeX ? { x: tr.x + tr.desvio, y: tr.y } : { x: tr.x, y: tr.y + tr.desvio };
  const sombra = iso(centro.x, centro.y);
  elipse(sombra.x, sombra.y, 34, 12, '#1d2a1c55');
  // El tronco de la pieza cruza ╲ (a lo largo de x): cuelga así si se balancea en y.
  if (pieza(TEMPLO.tronco, centro.x, centro.y, { voltear: ejeX, z: 28 })) return;
  const lado = (c, k) => (ejeX ? { x: c.x, y: c.y + k } : { x: c.x + k, y: c.y });
  const [ax1, ay1] = punto(lado(tr, -0.55).x, lado(tr, -0.55).y, 2.6);
  const [ax2, ay2] = punto(lado(tr, 0.55).x, lado(tr, 0.55).y, 2.6);
  const [bx1, by1] = punto(lado(centro, -0.6).x, lado(centro, -0.6).y, 0.7);
  const [bx2, by2] = punto(lado(centro, 0.6).x, lado(centro, 0.6).y, 0.7);
  linea(ax1, ay1, bx1, by1, '#4f7a2e', 3);
  linea(ax2, ay2, bx2, by2, '#4f7a2e', 3);
  linea(bx1, by1, bx2, by2, '#4a2e16', 22);
  linea(bx1, by1, bx2, by2, '#8a5a2a', 16);
  linea(bx1, by1 - 4, bx2, by2 - 4, '#a8743a', 4);
  circulo(bx2, by2, 9, '#c79d5a', '#4a2e16', 2);
}

function bloqueHundido(b) {
  if (pieza(TEMPLO.bloqueHundido, b.x, b.y)) return;
  poligono(rombo(b.x, b.y, 0.45, 2), '#7d8a76', '#3f4a3b', 2);
  poligono(rombo(b.x, b.y, 0.36, 3), '#a3ae95', '#4c5747', 1.5);
}

function bloque(b) {
  const h = 0.45;
  const [, derecha, abajo, izquierda] = rombo(b.x, b.y, h);
  const arriba = rombo(b.x, b.y, h, ALTO_BLOQUE);
  const s = iso(b.x, b.y);
  elipse(s.x, s.y + 4, 40, 16, '#1d2a1c66');
  if (b.agarrado) elipse(s.x, s.y + 4, 46, 20, '#0000', '#e3f9a6cc', 3); // aro claro: está agarrado
  if (pieza(TEMPLO.bloque, b.x, b.y)) return;
  poligono([derecha, abajo, arriba[2], arriba[1]], '#7d8a76', '#3f4a3b', 2);   // cara +x
  poligono([abajo, izquierda, arriba[3], arriba[2]], '#69765f', '#3f4a3b', 2); // cara +y
  poligono(arriba, '#a3ae95', '#4c5747', 2);
  linea(arriba[0][0] + 10, arriba[0][1] + 2, arriba[2][0] - 10, arriba[2][1] - 2, '#8a9680', 2);
  elipse(arriba[3][0] + 12, arriba[3][1] - 4, 9, 4, '#6f9a4e'); // musgo
}

function palanca(p) {
  if (pieza(p.activa ? TEMPLO.palancaEchada : TEMPLO.palancaQuieta, p.x, p.y)) return;
  const s = iso(p.x, p.y);
  elipse(s.x, s.y + 3, 20, 8, '#1d2a1c66');
  poligono([[s.x - 14, s.y - 2], [s.x, s.y + 5], [s.x + 14, s.y - 2], [s.x + 14, s.y - 12], [s.x, s.y - 19], [s.x - 14, s.y - 12]], '#7d8a76', '#3f4a3b', 2);
  const angulo = p.activa ? 0.55 : -0.55;
  const fx = s.x + Math.sin(angulo) * 30, fy = s.y - 14 - Math.cos(angulo) * 30;
  linea(s.x, s.y - 14, fx, fy, '#5a3c22', 6);
  linea(s.x, s.y - 14, fx, fy, '#9a6a3a', 2.5);
  circulo(fx, fy, 7, p.activa ? '#b6ff6a' : '#d0574a', '#3a2a1a', 2);
}

function apertura(r) {
  const objetivo = r.abierta ? 1 : 0;
  const actual = aperturas.get(r) ?? objetivo;
  const nueva = actual + Math.sign(objetivo - actual) * Math.min(Math.abs(objetivo - actual), 0.07);
  aperturas.set(r, nueva);
  return nueva;
}

/** Reja de raíces: las de pie se desvanecen al abrirse y quedan tumbadas en el suelo. La del jefe es la puerta grande. */
// Puertas de la lámina del propietario (templo-piezas.js): cerrada según cómo se abre; abierta, un arco.
// De frente (frontal) no se voltean: valen igual en un muro a lo largo de x que de y. tamano: la del jefe, algo mayor para que se note.
const PUERTAS = Object.freeze({
  senal: { cerrada: 'puerta-verde-1', abierta: 'arco-abierto-1' },
  llave: { cerrada: 'puerta-cerradura-4', abierta: 'puerta-cerradura-abierta-2', frontal: true },
  grande: { cerrada: 'puerta-jefe-5', abierta: 'puerta-jefe-abierta-1', frontal: true, tamano: 1.1 },
});

function piezaPuerta(nombre, puerta, r) {
  const p = PIEZAS_TEMPLO[nombre], s = iso(r.x, r.y), k = puerta.tamano ?? 1;
  const voltear = !puerta.frontal && r.eje === 'y'; // las de lado miran a lo largo de x
  return dibujarSprite(p.sprite, s.x, s.y + PIE_TEMPLO * k, { alto: p.alto * k, ancla: 1, voltear });
}

/** Puerta del templo: la abierta siempre, y encima la cerrada, que se desvanece al abrirse. */
function puertaTemplo(r, abierta) {
  const puerta = PUERTAS[r.llave === 'grande' ? 'grande' : r.llave ? 'llave' : 'senal'];
  if (!piezaPuerta(puerta.abierta, puerta, r)) return false;
  if (abierta >= 1) return true;
  const g = pincel();
  g.globalAlpha = 1 - abierta;
  piezaPuerta(puerta.cerrada, puerta, r);
  g.globalAlpha = 1;
  return true;
}

function rejaTemplo(r, abierta) {
  if (r.llave === 'grande') return pieza(abierta > 0.5 ? TEMPLO.puertaAbierta : TEMPLO.puertaCerrada, r.x, r.y, { voltear: r.eje === 'y' });
  if (!pieza(TEMPLO.rejaAbierta, r.x, r.y)) return false;
  if (abierta >= 1) return true;
  const g = pincel();
  g.globalAlpha = 1 - abierta;
  pieza(TEMPLO.rejaCerrada, r.x, r.y);
  g.globalAlpha = 1;
  return true;
}

function candado(r) {
  if (!r.llave || r.desbloqueada || r.llave === 'grande') return;
  const s = iso(r.x, r.y);
  poligono([[s.x - 9, s.y - 44], [s.x + 9, s.y - 44], [s.x + 9, s.y - 28], [s.x - 9, s.y - 28]], '#d9a93a', '#6b4a14', 2);
  elipse(s.x, s.y - 46, 6, 7, '#0000', '#6b4a14', 3);
  circulo(s.x, s.y - 37, 2.5, '#3a2a0a');
}

function reja(r) {
  const abierta = apertura(r);
  if (puertaTemplo(r, abierta)) return; // la cerradura ya lleva su ojo de llave
  if (rejaTemplo(r, abierta)) return candado(r);
  const alto = 6 + (ALTO_REJA - 6) * (1 - abierta);
  const barras = [-0.42, -0.21, 0, 0.21, 0.42].map(k => (r.eje === 'x' ? punto(r.x + k, r.y) : punto(r.x, r.y + k)));
  for (const [x, y] of barras) {
    elipse(x, y + 1, 4, 2, '#1a1a1a88');
    linea(x, y, x, y - alto, '#2e3036', 5);
    linea(x - 1, y, x - 1, y - alto, '#7b8290', 1.5);
    circulo(x, y - alto, 3, '#c9a04a');
  }
  const [x1, y1] = barras[0], [x2, y2] = barras[barras.length - 1];
  linea(x1, y1 - alto * 0.55, x2, y2 - alto * 0.55, '#3a3d44', 4);
  if (!r.llave || r.desbloqueada) return;
  const s = iso(r.x, r.y);
  if (r.llave === 'grande') {
    poligono([[s.x - 16, s.y - 34], [s.x + 16, s.y - 34], [s.x + 16, s.y - 6], [s.x - 16, s.y - 6]], '#e0b13a', '#6b4a14', 3);
    elipse(s.x, s.y - 38, 10, 11, '#0000', '#6b4a14', 5);
    texto('☠', s.x, s.y - 14, { fuente: 'bold 16px sans-serif', relleno: '#3a2a0a' });
    return;
  }
  poligono([[s.x - 9, s.y - 24], [s.x + 9, s.y - 24], [s.x + 9, s.y - 8], [s.x - 9, s.y - 8]], '#d9a93a', '#6b4a14', 2);
  elipse(s.x, s.y - 26, 6, 7, '#0000', '#6b4a14', 3);
  circulo(s.x, s.y - 17, 2.5, '#3a2a0a');
}

function hierba(h, t) {
  const s = iso(h.x, h.y);
  if (dibujarSprite('naturaleza/arbusto', s.x, s.y + 4, { alto: 34, voltear: (h.x + h.y) % 2 === 0 })) return;
  const vaiven = Math.sin(t * 2 + h.x) * 2;
  elipse(s.x, s.y + 2, 20, 8, '#1d2a1c66');
  circulo(s.x - 9, s.y - 9, 10, '#4f8f3a', '#2f5a24', 2);
  circulo(s.x + 9, s.y - 10, 10, '#5fa044', '#2f5a24', 2);
  circulo(s.x + vaiven, s.y - 18, 11, '#74b84e', '#2f5a24', 2);
}

function suelto(s, t) {
  const p = iso(s.x, s.y);
  const bote = Math.abs(Math.sin(t * 4 + s.x)) * 6;
  elipse(p.x, p.y + 2, 11, 5, '#1d2a1c66');
  if (s.premio === 'corazon') texto('♥', p.x, p.y - 12 - bote, { fuente: 'bold 24px sans-serif', relleno: '#ff5a6a', borde: '#7a1a24', grosor: 3 });
  else {
    circulo(p.x, p.y - 12 - bote, 8, '#ffd23a', '#9a6a10', 2);
    linea(p.x - 2, p.y - 16 - bote, p.x - 2, p.y - 8 - bote, '#fff3a0', 2);
  }
}

function cofre(c, partida, t) {
  if (pieza(c.abierto ? TEMPLO.cofreAbierto : TEMPLO.cofreCerrado, c.x, c.y)) {
    if (!c.abierto && distancia(partida.jugador, c) < RADIO_AVISO_COFRE) brillo(iso(c.x, c.y).x, iso(c.x, c.y).y - 20, 26, t);
    return;
  }
  dibujarProp({ tipo: 'chest', x: c.x, y: c.y }, {
    t, cofreAbierto: c.abierto,
    cofreCerca: !c.abierto && distancia(partida.jugador, c) < RADIO_AVISO_COFRE,
  });
}

const CON_ALTURA = Object.freeze({
  estatua: (m, partida, t) => estatua(m, t),
  tronco: m => tronco(m),
  tablilla: m => tablilla(m),
  bloque: m => { if (!m.hundido) bloque(m); },
  palanca: m => palanca(m),
  reja: m => reja(m),
  cofre: (m, partida, t) => { if (m.visible) cofre(m, partida, t); },
  hierba: (m, partida, t) => { if (!m.cortada) hierba(m, t); },
});

export function dibujarLosas(partida, t) {
  for (const m of partida.mecanismos) {
    if (m.tipo === 'losa') losa(m, t);
    else if (m.tipo === 'pinchos') pinchos(m);
    else if (m.tipo === 'bloque' && m.hundido) bloqueHundido(m);
  }
}

export function mecanismosConAltura(partida, t) {
  const piezas = partida.mecanismos
    .filter(m => CON_ALTURA[m.tipo])
    .map(m => ({ x: m.x, y: m.y, dibujar: () => CON_ALTURA[m.tipo](m, partida, t) }));
  return [...piezas, ...partida.sueltos.map(s => ({ x: s.x, y: s.y, dibujar: () => suelto(s, t) }))];
}
