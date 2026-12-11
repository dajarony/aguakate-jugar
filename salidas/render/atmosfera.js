/*
SUME DOCBLOCK

Nombre: atmosfera
Tipo: Salida

Entradas:
- Ancho y alto de la pantalla en píxeles CSS.

Acciones:
- Fondo de cielo con sol, nubes y colinas, y viñeta final que separa lo
  jugable del fondo. Se dibujan sin la transformación de cámara.

Salidas:
- dibujarCielo(ancho, alto), dibujarVineta(ancho, alto).
*/

import { pincel, elipse } from './pincel.js';
import { ruido } from '../../logica/util.js';

const COLINAS = ['#8cc1adbb', '#6ba68cb0', '#568568b7'];

function dibujarDegradado(ancho, alto) {
  const g = pincel();
  const cielo = g.createLinearGradient(0, 0, 0, alto);
  cielo.addColorStop(0, '#76bdd0');
  cielo.addColorStop(0.44, '#cff0ce');
  cielo.addColorStop(1, '#3b714c');
  g.fillStyle = cielo;
  g.fillRect(0, 0, ancho, alto);
}

function dibujarSol(ancho, alto) {
  const g = pincel();
  const sx = ancho * 0.8, sy = alto * 0.16;
  const brillo = g.createRadialGradient(sx, sy, 3, sx, sy, ancho * 0.35);
  brillo.addColorStop(0, '#fff4ba9e');
  brillo.addColorStop(0.45, '#eaffd536');
  brillo.addColorStop(1, '#d6eec600');
  g.fillStyle = brillo;
  g.fillRect(0, 0, ancho, alto);
}

function dibujarNubes(ancho, alto) {
  for (let i = 0; i < 12; i++) {
    const cx = (i * 187 + 35) % Math.max(ancho, 1);
    const cy = alto * (0.13 + ruido(i, 29) * 0.23);
    elipse(cx, cy, 58, 13, '#f1ffeb4f');
    elipse(cx - 23, cy - 6, 37, 15, '#ffffff42');
  }
}

function dibujarColinas(ancho, alto) {
  const g = pincel();
  COLINAS.forEach((color, capa) => {
    const base = alto * (0.45 + capa * 0.17);
    g.fillStyle = color;
    g.beginPath();
    g.moveTo(0, alto);
    for (let x = -60; x <= ancho + 80; x += 45) g.lineTo(x, base - (30 + ruido(x, capa) * 70));
    g.lineTo(ancho, alto);
    g.closePath();
    g.fill();
  });
}

export function dibujarCielo(ancho, alto) {
  dibujarDegradado(ancho, alto);
  dibujarSol(ancho, alto);
  dibujarNubes(ancho, alto);
  dibujarColinas(ancho, alto);
}

export function dibujarVineta(ancho, alto) {
  const g = pincel();
  const v = g.createRadialGradient(ancho * 0.5, alto * 0.47, Math.min(ancho, alto) * 0.15, ancho * 0.5, alto * 0.48, Math.max(ancho, alto) * 0.79);
  v.addColorStop(0, '#1a381800');
  v.addColorStop(1, '#06190d6e');
  g.fillStyle = v;
  g.fillRect(0, 0, ancho, alto);
}
