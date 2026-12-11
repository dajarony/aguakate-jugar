/*
SUME DOCBLOCK

Nombre: tajo
Tipo: Salida

Entradas:
- El jugador (dirección y tiempo de tajo restante) y su posición en pantalla.

Acciones:
- Da forma visual al tajo de espada en tres tiempos (solo dibujo; el daño
  lo decide la lógica):
  1. preparación: pose de brazo arriba y el cuerpo se recoge;
  2. corte: pose de golpe, el cuerpo se lanza hacia delante y una estela en
     media luna (blanca en el centro, verde por fuera) barre el aire;
  3. remate: pose final y la estela se desvanece.
- La estela está achatada para que se vea tumbada sobre el suelo isométrico.

Salidas:
- avanceTajo(jugador): 0..1, fotogramaTajo(avance, n): fotograma de la animación,
  poseTajo(avance): { sprite, alto, ancla, dx } (si la animación no ha cargado),
  impulsoTajo(avance): px hacia delante, anguloPantalla(dir): radianes,
  dibujarEstelaTajo(jugador, x, y).
*/

import { pincel } from './pincel.js';
import { ESPADA } from '../../logica/datos/jugador.js';
import { ASPECTO_HEROE } from './aspecto.js';

const PREPARACION = 0.28;
const CORTE = 0.72;
const RADIO = 66;
const GROSOR = 26;
const BARRIDO = 2.6;          // radianes que recorre la hoja
const ACHATADO = 0.62;        // perspectiva isométrica

export function avanceTajo(jugador) {
  return Math.min(1, Math.max(0, 1 - jugador.tajo / ESPADA.duracionTajo));
}

/** Fotograma (0..n-1) de la animación del tajo para este avance: recorre sus dibujos de principio a fin. */
export function fotogramaTajo(avance, n = 4) {
  return Math.max(0, Math.min(n - 1, Math.floor(avance * n)));
}

export function poseTajo(avance) {
  const [arriba, golpe, remate] = ASPECTO_HEROE.ataques;
  return avance < PREPARACION ? arriba : avance < CORTE ? golpe : remate;
}

/** Desplazamiento del cuerpo: se recoge un poco y luego se lanza hacia delante. */
export function impulsoTajo(avance) {
  if (avance < PREPARACION) return -4 * (avance / PREPARACION);
  return Math.sin(Math.min(1, (avance - PREPARACION) / (1 - PREPARACION)) * Math.PI) * 14;
}

/** Ángulo en pantalla de una dirección del mundo isométrico. */
export function anguloPantalla(dir) {
  return Math.atan2((dir.x + dir.y) / 2, dir.x - dir.y);
}

/** Puntos de una media luna entre los ángulos a0 y a1, más gruesa en la cabeza (a1). */
function mediaLuna(a0, a1, radio, grosor) {
  const n = 18, fuera = [], dentro = [];
  for (let i = 0; i <= n; i++) {
    const f = i / n, a = a0 + (a1 - a0) * f;
    const g = grosor * Math.sin(f * Math.PI * 0.5) ** 1.5;
    fuera.push([Math.cos(a) * (radio + g / 2), Math.sin(a) * (radio + g / 2)]);
    dentro.push([Math.cos(a) * (radio - g / 2), Math.sin(a) * (radio - g / 2)]);
  }
  return [...fuera, ...dentro.reverse()];
}

function trazar(g, puntos, relleno) {
  g.beginPath();
  g.moveTo(puntos[0][0], puntos[0][1]);
  for (const [px, py] of puntos.slice(1)) g.lineTo(px, py);
  g.closePath();
  g.fillStyle = relleno;
  g.fill();
}

export function dibujarEstelaTajo(jugador, x, y) {
  const avance = avanceTajo(jugador);
  if (avance < PREPARACION * 0.6) return;
  const g = pincel();
  const base = anguloPantalla(jugador.dir);
  const f = Math.min(1, (avance - PREPARACION * 0.6) / (CORTE - PREPARACION * 0.6));
  const cabeza = base - BARRIDO / 2 + BARRIDO * f;
  const cola = Math.max(base - BARRIDO / 2, cabeza - BARRIDO * 0.75);
  const desvanecer = avance < CORTE ? 1 : 1 - (avance - CORTE) / (1 - CORTE);
  g.save();
  g.translate(x, y - 26);
  g.scale(1, ACHATADO);
  g.globalAlpha = 0.55 * desvanecer;
  trazar(g, mediaLuna(cola, cabeza, RADIO, GROSOR * 1.6), '#7fe86a');
  g.globalAlpha = 0.95 * desvanecer;
  trazar(g, mediaLuna(cola + 0.2, cabeza, RADIO, GROSOR), '#d8ffb0');
  trazar(g, mediaLuna(cola + 0.3, cabeza, RADIO + 2, GROSOR * 0.6), '#ffffff');
  g.globalAlpha = desvanecer;
  g.fillStyle = '#ffffff';
  g.beginPath();
  g.arc(Math.cos(cabeza) * RADIO, Math.sin(cabeza) * RADIO, 5 * desvanecer + 2, 0, Math.PI * 2);
  g.fill();
  g.restore();
}
