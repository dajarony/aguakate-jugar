/*
SUME DOCBLOCK

Nombre: dibujo-efectos
Tipo: Salida

Entradas:
- El estado de efectos (efectos.js), los disparos de la partida y el tamaño de pantalla.

Acciones:
- Dibuja esquirlas de hielo (al romperse el de un congelado), los rayos en
  zigzag que saltan de enemigo en enemigo o caen del cielo, las marcas de
  las explosiones en el suelo (con grietas) y las columnas de luz.
- Dibuja disparos mágicos (la bola de hojas dibujada, efectos-dibujados.js; las
  del mago, una bola de su color con estela y chispitas), partículas (puntos y hojas), ondas, números de
  daño, despedidas de enemigos derrotados y el destello de pantalla completa.

Salidas:
- dibujarDisparos(disparos, t), dibujarParticulas(ef), dibujarOndas(ef), dibujarRayos(ef),
  dibujarMarcas(ef) (en el suelo), dibujarColumnas(ef),
  dibujarNumeros(ef), dibujarCortes(ef), dibujarDespedidas(ef), dibujarDestello(ef, ancho, alto), dibujarFundido(ef, ancho, alto).
*/

import { pincel, elipse, circulo, texto } from './pincel.js';
import { iso, CASILLA } from './iso.js';
import { limitar } from '../../logica/util.js';
import { ASPECTO_ENEMIGOS, COLOR_HECHIZO } from './aspecto.js';
import { animacionDe, animacionLista, dibujarFotogramaAnim } from './animacion.js';
import { dibujarBola, dibujarBolaHechizo } from './efectos-dibujados.js';

/** Bola del mago: estela, halo que late, núcleo claro y chispitas que giran, del color de su magia. */
function dibujarOrbe(s, t) {
  const c = COLOR_HECHIZO[s.hechizo];
  const v = iso(s.x, s.y, s.z);
  for (let k = 3; k >= 1; k--) {
    const cola = iso(s.x - s.vx * 0.03 * k, s.y - s.vy * 0.03 * k, s.z);
    circulo(cola.x, cola.y, 12 - k * 2.5, c.brasa + '77');
  }
  circulo(v.x, v.y, 16 + Math.sin(t * 20) * 2, c.onda + '77');
  circulo(v.x, v.y, 10, c.brasa);
  circulo(v.x, v.y, 5.5, c.chispa);
  for (let i = 0; i < 3; i++) {
    const a = t * 9 + i * 2.1;
    circulo(v.x + Math.cos(a) * 15, v.y + Math.sin(a) * 8, 2.4, c.chispa);
  }
}

export function dibujarDisparos(disparos, t = 0) {
  for (const s of disparos) {
    if (s.hechizo && COLOR_HECHIZO[s.hechizo]) { if (!dibujarBolaHechizo(s)) dibujarOrbe(s, t); continue; } // su dibujo; si no ha cargado, la de código
    if (dibujarBola(s, t)) continue; // la bola de hojas dibujada; si no ha cargado, la de código
    const v = iso(s.x, s.y, s.z);
    const cola = iso(s.x - s.vx * 0.05, s.y - s.vy * 0.05, s.z);
    circulo(cola.x, cola.y, 7, '#84ff6855');
    circulo(v.x, v.y, 10, '#84ff68aa');
    circulo(v.x, v.y, 6, '#eaffb7');
    circulo(v.x, v.y, 3, '#fff');
  }
}

function dibujarHoja(v, q) {
  const g = pincel();
  g.save();
  g.translate(v.x, v.y);
  g.rotate(q.giro);
  elipse(0, 0, 5, 2.4, q.color);
  g.restore();
}

/** Terrón de tierra: un trozo irregular que gira, con borde oscuro. */
function dibujarTerron(v, q) {
  const g = pincel();
  const r = 3.2 + q.z * 0.9;
  g.save();
  g.translate(v.x, v.y);
  g.rotate(q.giro);
  g.beginPath();
  g.moveTo(-r, -r * 0.4); g.lineTo(-r * 0.2, -r); g.lineTo(r, -r * 0.5); g.lineTo(r * 0.7, r * 0.7); g.lineTo(-r * 0.6, r * 0.8);
  g.closePath();
  g.fillStyle = q.color; g.fill();
  g.lineWidth = 1.2; g.strokeStyle = '#3b2a16'; g.stroke();
  g.restore();
}

/** Esquirla de hielo: un rombo alargado que gira, con borde claro. */
function dibujarEsquirla(v, q) {
  const g = pincel();
  const r = 3 + q.z * 1.1;
  g.save();
  g.translate(v.x, v.y);
  g.rotate(q.giro);
  g.beginPath();
  g.moveTo(0, -r * 1.6); g.lineTo(r * 0.6, 0); g.lineTo(0, r * 1.6); g.lineTo(-r * 0.6, 0);
  g.closePath();
  g.fillStyle = q.color; g.fill();
  g.lineWidth = 1; g.strokeStyle = '#ffffff'; g.stroke();
  g.restore();
}

/** Rayos en zigzag: un trazo azul ancho, uno amarillo y otro blanco fino encima, que tiemblan y se apagan. */
export function dibujarRayos(ef) {
  const g = pincel();
  for (const r of ef.rayos) {
    const tramo = [];
    for (let i = 0; i < r.puntos.length - 1; i++) {
      const a = iso(r.puntos[i].x, r.puntos[i].y, r.puntos[i].z ?? 0.6), b = iso(r.puntos[i + 1].x, r.puntos[i + 1].y, r.puntos[i + 1].z ?? 0.6);
      const n = Math.max(6, Math.round(Math.hypot(b.x - a.x, b.y - a.y) / 28)); // más quiebros cuanto más largo
      for (let k = 0; k <= n; k++) {
        const f = k / n, desvio = k % n ? (Math.random() - 0.5) * 26 : 0;
        tramo.push([a.x + (b.x - a.x) * f + desvio, a.y + (b.y - a.y) * f + desvio * 0.5]);
      }
    }
    g.globalAlpha = limitar(r.vida / r.max * 1.5, 0, 1);
    for (const [ancho, color] of [[12, '#3aa0ff77'], [4.5, '#fff6a8'], [1.8, '#ffffff']]) {
      g.beginPath();
      tramo.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
      g.lineWidth = ancho;
      g.lineJoin = 'round';
      g.strokeStyle = color;
      g.stroke();
    }
  }
  g.globalAlpha = 1;
}

/** Marcas de las explosiones en el suelo: mancha, grietas que salen del centro y, si tiene, un aro. */
export function dibujarMarcas(ef) {
  const g = pincel();
  for (const m of ef.marcas) {
    const c = iso(m.x, m.y);
    const rx = m.radio * CASILLA.ancho / 2, ry = m.radio * CASILLA.alto / 2;
    g.globalAlpha = limitar(m.vida / m.max * 2, 0, 1) * 0.75;
    elipse(c.x, c.y, rx * 0.8, ry * 0.8, m.color);
    g.lineWidth = 2;
    g.strokeStyle = m.color;
    for (let i = 0; i < 7; i++) {
      const a = m.giro + i * 0.9;
      g.beginPath();
      g.moveTo(c.x + Math.cos(a) * rx * 0.5, c.y + Math.sin(a) * ry * 0.5);
      g.lineTo(c.x + Math.cos(a + 0.2) * rx * 0.85, c.y + Math.sin(a + 0.2) * ry * 0.85);
      g.lineTo(c.x + Math.cos(a - 0.1) * rx * 1.2, c.y + Math.sin(a - 0.1) * ry * 1.2);
      g.stroke();
    }
    if (m.borde) {
      g.beginPath();
      g.ellipse(c.x, c.y, rx, ry, 0, 0, Math.PI * 2);
      g.strokeStyle = m.borde;
      g.stroke();
    }
  }
  g.globalAlpha = 1;
}

const TRAMOS_COLUMNA = 8; // franjas de abajo arriba, cada una más transparente: la luz se pierde por arriba

/** Columnas de luz: un haz que sale del suelo hacia arriba, en capas suaves (halo, franja y núcleo blanco) que se estrechan y se apagan. */
export function dibujarColumnas(ef) {
  const g = pincel();
  for (const col of ef.columnas) {
    const c = iso(col.x, col.y);
    const vida = col.vida / col.max, alto = 300;
    const brillo = limitar(vida * 1.6, 0, 1);
    for (const [parte, color, fuerza] of [[1, col.color, '66'], [0.5, col.color, 'bb'], [0.16, '#ffffff', 'ff']]) {
      const ancho = col.ancho * parte * (0.4 + vida * 0.6);
      const luz = g.createLinearGradient(c.x - ancho / 2, 0, c.x + ancho / 2, 0); // borrosa por los lados
      luz.addColorStop(0, color + '00');
      luz.addColorStop(0.5, color + fuerza);
      luz.addColorStop(1, color + '00');
      g.fillStyle = luz;
      for (let j = 0; j < TRAMOS_COLUMNA; j++) {
        const abajo = c.y - alto * j / TRAMOS_COLUMNA, arriba = c.y - alto * (j + 1) / TRAMOS_COLUMNA;
        g.globalAlpha = brillo * (1 - j / TRAMOS_COLUMNA);
        g.fillRect(c.x - ancho / 2, arriba, ancho, abajo - arriba + 0.5);
      }
    }
    g.globalAlpha = brillo;
    elipse(c.x, c.y, col.ancho * 0.9, col.ancho * 0.32, '#ffffffaa');
  }
  g.globalAlpha = 1;
}

export function dibujarParticulas(ef) {
  const g = pincel();
  for (const q of ef.particulas) {
    const v = iso(q.x, q.y, q.z);
    g.globalAlpha = limitar(q.vida / q.max, 0, 1);
    if (q.forma === 'hoja') dibujarHoja(v, q);
    else if (q.forma === 'terron') dibujarTerron(v, q);
    else if (q.forma === 'esquirla') dibujarEsquirla(v, q);
    else circulo(v.x, v.y, 3 + q.z * 1.3, q.color);
  }
  g.globalAlpha = 1;
}

export function dibujarOndas(ef) {
  const g = pincel();
  for (const o of ef.ondas) {
    const avance = 1 - o.vida / o.max;
    const c = iso(o.x, o.y);
    g.globalAlpha = 1 - avance;
    g.beginPath();
    g.ellipse(c.x, c.y, o.radio * avance * CASILLA.ancho / 2, o.radio * avance * CASILLA.alto / 2, 0, 0, Math.PI * 2);
    if (o.relleno) {
      g.globalAlpha = (1 - avance) * 0.35;
      g.fillStyle = o.color;
      g.fill();
      g.globalAlpha = 1 - avance;
    }
    g.strokeStyle = o.color;
    g.lineWidth = (o.grosor ?? 4) * (1 - avance * 0.6);
    g.stroke();
  }
  g.globalAlpha = 1;
}

export function dibujarNumeros(ef) {
  const g = pincel();
  for (const n of ef.numeros) {
    const v = iso(n.x, n.y, n.z);
    const vida = n.vida / n.max;
    const tamano = 18 + (vida > 0.8 ? (vida - 0.8) * 60 : 0);
    g.globalAlpha = limitar(vida * 2, 0, 1);
    texto(n.contenido, v.x, v.y, { fuente: `900 ${tamano}px system-ui`, relleno: n.color, borde: '#2a1a12', grosor: 4 });
  }
  g.globalAlpha = 1;
}

/** Animación de derrota de cada enemigo recién vencido, una sola vez, donde cayó. */
export function dibujarDespedidas(ef) {
  for (const d of ef.despedidas) {
    const aspecto = ASPECTO_ENEMIGOS[d.tipo];
    const anim = animacionDe(aspecto?.anim, 'derrota');
    if (!animacionLista(anim)) continue;
    const p = iso(d.x, d.y);
    dibujarFotogramaAnim(anim, Math.floor(d.t * anim.fps), p.x, p.y, { alto: aspecto.altoAnim });
  }
}

export function dibujarCortes(ef) {
  const g = pincel();
  for (const c of ef.cortes) {
    const f = 1 - c.vida / c.max;
    const p = iso(c.x, c.y, 0.55);
    const largo = 26 + f * 34, grosor = 9 * (1 - f) + 1;
    g.save();
    g.translate(p.x, p.y);
    g.rotate(c.angulo);
    g.globalAlpha = 1 - f * 0.9;
    g.fillStyle = '#ffffff';
    g.beginPath();
    g.moveTo(-largo, 0);
    g.quadraticCurveTo(0, -grosor, largo, 0);
    g.quadraticCurveTo(0, grosor * 0.4, -largo, 0);
    g.fill();
    g.restore();
  }
  g.globalAlpha = 1;
}

export function dibujarFundido(ef, ancho, alto) {
  if (!ef.fundido) return;
  const g = pincel();
  g.globalAlpha = limitar(ef.fundido.vida / ef.fundido.max, 0, 1);
  g.fillStyle = '#0b1a10';
  g.fillRect(0, 0, ancho, alto);
  g.globalAlpha = 1;
}

export function dibujarDestello(ef, ancho, alto) {
  if (!ef.destello) return;
  const g = pincel();
  g.globalAlpha = limitar(ef.destello.vida / ef.destello.max, 0, 1) * 0.35;
  g.fillStyle = ef.destello.color;
  g.fillRect(0, 0, ancho, alto);
  g.globalAlpha = 1;
}
