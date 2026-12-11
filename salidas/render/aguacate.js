/*
SUME DOCBLOCK

Nombre: aguacate
Tipo: Salida

Entradas:
- El jugador (posición, dirección, tajo, esquiva, invulnerabilidad,
  si se mueve), si la partida está activa, el reloj de animación y la
  vista { ganado, perdido, charla }.

Acciones:
- Dibuja al héroe con sus animaciones por fotogramas (pose-heroe.js decide
  cuál y en qué dibujo): quieto respirando, andando (de espaldas si sube),
  combo de tajos con su remolino, golpe recibido, esquiva rodando, magia,
  victoria y derrota. Al andar añade bote, estiramiento, inclinación y polvo;
  en el tajo, el impulso hacia delante (vestido de mago, sin la media luna
  de la espada: pega con el bastón).
- Si una animación aún no ha cargado, usa sus sprites sueltos de antes
  (quieto, correr, poses del tajo) o la marioneta (marioneta.js).
  Mira hacia donde se mueve. Parpadea al ser invulnerable; estela de
  esquiva y esporas si va ralentizado.
- Sin sprites cargados (pruebas), usa su dibujo por código de siempre.

Salidas:
- dibujarAguacate(jugador, activo, t, vista).
*/

import { pincel, rellenar, elipse, circulo, linea } from './pincel.js';
import { iso } from './iso.js';
import { ESPADA } from '../../logica/datos/jugador.js';
import { dibujarSprite, spriteListo } from './sprites.js';
import { dibujarMarioneta } from './marioneta.js';
import { dibujarFotogramaAnim } from './animacion.js';
import { animacionHeroe } from './pose-heroe.js';
import { dibujarTajoDibujado } from './efectos-dibujados.js';
import { ASPECTO_HEROE } from './aspecto.js';
import { avanceTajo, poseTajo, impulsoTajo, anguloPantalla, dibujarEstelaTajo } from './tajo.js';

function dibujarPies() {
  linea(-13, -14, -17, -4, '#35672c', 7);
  linea(13, -14, 17, -4, '#35672c', 7);
  elipse(-10, -3, 6, 4, '#48792a');
  elipse(11, -3, 6, 4, '#48792a');
}

function dibujarPiel() {
  const g = pincel();
  g.beginPath();
  g.moveTo(0, -57);
  g.bezierCurveTo(-14, -52, -22, -26, -23, -14);
  g.bezierCurveTo(-24, 1, -3, 2, 0, 1);
  g.bezierCurveTo(22, 1, 24, -13, 22, -23);
  g.bezierCurveTo(16, -43, 10, -55, 0, -57);
  g.closePath();
  rellenar('#477b30', '#285c27', 2.5);
  g.beginPath();
  g.moveTo(0, -51);
  g.bezierCurveTo(-13, -44, -18, -26, -18, -17);
  g.bezierCurveTo(-18, 0, 18, 0, 18, -17);
  g.bezierCurveTo(17, -36, 11, -49, 0, -51);
  g.closePath();
  rellenar('#d8e68b');
}

function dibujarCara() {
  elipse(1, -16, 12, 12, '#966124');
  elipse(0, -20, 9, 9, '#bc7a31');
  circulo(-9, -34, 3.2, '#162b20');
  circulo(9, -34, 3.2, '#162b20');
  circulo(-8, -35, 1.1, '#ffffff');
  circulo(10, -35, 1.1, '#ffffff');
  circulo(-13, -27, 4, '#ef9da0aa');
  circulo(12, -27, 4, '#ef9da0aa');
  elipse(0, -28, 2.8, 1.6, '#a95c4f');
}

function dibujarCinta() {
  linea(-15, -55, 14, -55, '#f6dfa0', 9);
  linea(-14, -56, 15, -56, '#f8ebc7', 4);
  linea(0, -61, 2, -70, '#6d492d', 3.5);
  elipse(9, -70, 10, 5, '#76c442');
}

function dibujarCuerpo(jugador, activo, t) {
  const g = pincel();
  const andar = activo && jugador.moviendo;
  const bote = andar ? Math.sin(t * 16) * 2 : Math.sin(t * 3 + jugador.x) * 1.2;
  const estirar = andar ? Math.sin(t * 16) * 0.035 : Math.sin(t * 3) * 0.015;
  g.translate(0, bote);
  g.scale(1 - estirar, 1 + estirar);
  dibujarPies();
  dibujarPiel();
  dibujarCara();
  dibujarCinta();
}

function dibujarMochila(x, y) {
  elipse(x - 22, y - 20, 9, 14, '#87643b');
  elipse(x - 24, y - 22, 8, 11, '#8aae49');
  linea(x - 27, y - 21, x - 20, y - 28, '#ebec9e', 2);
}

function dibujarEsporas(jugador, x, y, t) {
  if (jugador.lento <= 0) return;
  for (let i = 0; i < 5; i++) {
    const a = t * 2.5 + i * 1.26;
    circulo(x + Math.cos(a) * 20, y - 30 + Math.sin(a * 1.3) * 16, 3.5, '#c58ae8aa');
  }
}

function dibujarEstela(jugador, x, y) {
  if (jugador.esquiva <= 0) return;
  for (let i = 0; i < 3; i++) {
    const dx = -jugador.dir.x * (i + 1) * 8, dy = -jugador.dir.y * (i + 1) * 3;
    circulo(x + dx, y - 24 + dy, 8 - i * 1.5, '#d5ffc044');
  }
}

function dibujarTajo(jugador, x, y) {
  const g = pincel();
  const angulo = Math.atan2(jugador.dir.x + jugador.dir.y, jugador.dir.x - jugador.dir.y);
  const avance = 1 - jugador.tajo / ESPADA.duracionTajo;
  g.save();
  g.translate(x, y - 35);
  g.rotate(angulo + 0.9);
  g.globalAlpha = 1 - avance * 0.6;
  for (const [ancho, color] of [[16, '#dfff7655'], [12, '#dfff76'], [3, '#ffffd1']]) {
    g.beginPath();
    g.arc(0, 0, 39, -1.3, -1.3 + 1.9 * Math.min(1, 0.35 + avance * 1.4));
    g.strokeStyle = color;
    g.lineWidth = ancho;
    g.stroke();
  }
  g.restore();
}

function dibujarEspada(x, y) {
  const g = pincel();
  g.save();
  g.translate(x + 26, y - 27);
  g.rotate(-0.7);
  linea(0, 5, 0, -22, '#7fe567', 7);
  linea(0, 3, 0, -22, '#e8ffc0', 2);
  linea(-8, 5, 8, 5, '#bd8746', 5);
  g.restore();
}

/** Hacia dónde mira en pantalla: true si hacia la izquierda. */
function miraIzquierda(jugador) {
  return jugador.dir.x - jugador.dir.y < -0.01;
}

function poseHeroe(jugador, activo, vista) {
  if (vista.perdido) return ASPECTO_HEROE.dormido;
  if (vista.ganado) return ASPECTO_HEROE.saludo;
  if (jugador.esquiva > 0) return ASPECTO_HEROE.salto;
  if (activo && jugador.moviendo) return ASPECTO_HEROE.correr;
  return ASPECTO_HEROE.quieto;
}

function dibujarHeroeSprite(jugador, activo, t, vista, x, y) {
  if (!spriteListo(ASPECTO_HEROE.quieto)) return false;
  const g = pincel();
  const voltear = miraIzquierda(jugador);
  const andar = activo && jugador.moviendo;
  const animada = animacionHeroe(jugador, activo, t, vista); // qué animación y qué dibujo (pose-heroe.js)
  let inclinar = 0;
  g.save();
  g.translate(x, y);
  if (jugador.inv > 0 && Math.floor(t * 12) % 2) g.globalAlpha = 0.54;
  if (jugador.tajo > 0) {
    // Tajo: se recoge, se lanza hacia delante y se aplasta en el corte.
    const avance = avanceTajo(jugador);
    const dir = anguloPantalla(jugador.dir), empuje = impulsoTajo(avance);
    g.translate(Math.cos(dir) * empuje, Math.sin(dir) * empuje);
    const aplastar = avance > 0.28 && avance < 0.72 ? 0.08 : 0;
    g.scale(1 + aplastar, 1 - aplastar * 0.6);
  } else if (!animada || animada.nombre.startsWith('andar') || animada.nombre === 'quieto') {
    // Andando: bote, estiramiento e inclinación hacia donde va; quieto: respira.
    const bote = andar ? -Math.abs(Math.sin(t * 12)) * 4 : Math.sin(t * 3 + jugador.x) * 1.2;
    const estirar = andar ? Math.sin(t * 24) * 0.03 : Math.sin(t * 2.2) * 0.025;
    inclinar = andar ? Math.cos(anguloPantalla(jugador.dir)) * 0.1 * (voltear ? -1 : 1) + Math.sin(t * 12) * 0.07 : 0;
    g.translate(0, bote);
    g.scale(1 - estirar, 1 + estirar);
  }
  if (animada) dibujarFotogramaAnim(animada.anim, animada.i, 0, 0, { alto: ASPECTO_HEROE.altoAnim, voltear: animada.voltear ?? voltear, angulo: inclinar * 0.6 });
  else if (jugador.tajo > 0 && spriteListo(poseTajo(avanceTajo(jugador)).sprite)) {
    const pose = poseTajo(avanceTajo(jugador));
    dibujarSprite(pose.sprite, voltear ? -pose.dx : pose.dx, 0, { alto: pose.alto, ancla: pose.ancla, voltear });
  } else dibujarMarioneta(poseHeroe(jugador, activo, vista), 0, 0, { alto: ASPECTO_HEROE.alto, voltear, angulo: inclinar }, { fase: t * 12, andar: andar ? 1 : 0, t });
  g.restore();
  return true;
}

/** Nubecitas de polvo detrás de los pies al correr (una por paso). */
function dibujarPolvo(jugador, x, y, t) {
  const g = pincel();
  const atras = anguloPantalla(jugador.dir) + Math.PI;
  for (let k = 0; k < 3; k++) {
    const f = (t * 3 + k / 3) % 1;
    const d = 6 + f * 16;
    g.globalAlpha = (1 - f) * 0.45;
    elipse(x + Math.cos(atras) * d + (k - 1) * 4, y + Math.sin(atras) * d * 0.5 - f * 6, 4 + f * 6, 3 + f * 3, '#efe3c2');
  }
  g.globalAlpha = 1;
}

export function dibujarAguacate(jugador, activo, t, vista = {}) {
  const g = pincel();
  const { x, y } = iso(jugador.x, jugador.y);
  elipse(x, y + 3, 17, 6, '#264c264c');
  if (activo && jugador.moviendo && jugador.tajo <= 0) dibujarPolvo(jugador, x, y, t);
  if (dibujarHeroeSprite(jugador, activo, t, vista, x, y)) {
    const espada = jugador.tajo > 0 && !jugador.traje; // el mago pega con el bastón: su estela ya va en la animación
    if (espada && !dibujarTajoDibujado(jugador, x, y)) dibujarEstelaTajo(jugador, x, y); // media luna dibujada; si no, la de código
    dibujarEstela(jugador, x, y);
    dibujarEsporas(jugador, x, y, t);
    return;
  }
  g.save();
  g.translate(x, y);
  if (jugador.inv > 0 && Math.floor(t * 12) % 2) g.globalAlpha = 0.54;
  dibujarCuerpo(jugador, activo, t);
  g.restore();
  dibujarMochila(x, y);
  dibujarEstela(jugador, x, y);
  dibujarEsporas(jugador, x, y, t);
  if (jugador.tajo > 0) dibujarTajo(jugador, x, y);
  else dibujarEspada(x, y);
}
