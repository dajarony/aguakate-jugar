/*
SUME DOCBLOCK

Nombre: efectos-dibujados
Tipo: Salida

Entradas:
- Las animaciones de efectos del propietario (animaciones.js, personaje
  «efectos»: tajo, bola, estallido y las magias del mago: bola-<magia>,
  explosion-<magia>), los disparos mágicos, el jugador y el estado de
  efectos (efectos.js: animados).

Acciones:
- Dibuja los efectos pintados a mano en lugar de los de código:
  - la bola de hojas volando, girada hacia donde va y en bucle;
  - las bolas del mago (fuego, hielo, enredadera): primero se forman y luego
    vuelan en bucle con los últimos dibujos, con la punta donde va el disparo;
  - la media luna del tajo, delante del aguacate y girada hacia donde ataca,
    al ritmo del golpe;
  - los efectos de una sola vez (el estallido al golpear con la magia; las
    explosiones del mago, apoyadas en el suelo);
  - los portales de la invocación: se abren, giran mientras arrastran y se
    cierran (si el dibujo no ha cargado, aros morados de código).
- Si una animación aún no ha cargado, devuelve false y se dibuja el efecto
  de código de siempre.

Salidas:
- dibujarBola(disparo, t): boolean, dibujarBolaHechizo(disparo): boolean,
  dibujarTajoDibujado(jugador, x, y): boolean, dibujarPortales(partida, t): void,
  dibujarAnimados(ef): void.
*/

import { iso } from './iso.js';
import { animacionDe, animacionLista } from './animacion.js';
import { dibujarSprite, imagenSprite } from './sprites.js';
import { MAGIA, HECHIZOS } from '../../logica/datos/jugador.js';
import { pincel } from './pincel.js';
import { avanceTajo, anguloPantalla } from './tajo.js';

const ALTO_BOLA = 36;        // px de escena del dibujo de la bola
const CABEZA_BOLA = 0.27;    // la bola va en la parte delantera del dibujo: se retrasa este tanto de su ancho
const ALTO_BOLA_HECHIZO = Object.freeze({ fuego: 52, hielo: 48, enredadera: 70, rayo: 80, invocacion: 70 }); // px de escena de cada bola del mago
const VUELO = 4;             // las bolas del mago vuelan en bucle con sus 4 últimos dibujos
const MARGEN_PUNTA = 4;      // px del lienzo entre la punta y el borde derecho (lo deja así el recortador)
const ALTO_PORTAL = 150;     // px de escena del dibujo del portal
const ABRE_PORTAL = 4;       // dibujos de abrirse (luego gira con los 2 siguientes y se cierra con los 2 últimos)
const CIERRA_PORTAL = 0.3;   // s finales en que se cierra
const ALTO_TAJO = 62;
const ALCANCE_TAJO = 50;     // px por delante del aguacate donde se dibuja la media luna
const ALTURA_TAJO = 30;      // px por encima de los pies

function lista(nombre) {
  const anim = animacionDe('efectos', nombre);
  return animacionLista(anim) ? anim : null;
}

/** Dibuja el fotograma i girado hacia el ángulo de pantalla (los dibujos miran a la derecha). */
function girado(anim, i, x, y, alto, angulo) {
  const izquierda = Math.cos(angulo) < 0; // hacia la izquierda se voltea (si no, iría boca abajo)
  // Volteado, un giro θ se ve como π − θ: para apuntar a «angulo» hay que girar π − angulo.
  return dibujarSprite(anim.sprites[i], x, y, { alto, ancla: 0.5, voltear: izquierda, angulo: izquierda ? Math.PI - angulo : angulo });
}

export function dibujarBola(s, t) {
  const anim = lista('bola');
  if (!anim) return false;
  const p = iso(s.x, s.y, s.z);
  const q = iso(s.x + s.vx * 0.05, s.y + s.vy * 0.05, s.z);
  const angulo = Math.atan2(q.y - p.y, q.x - p.x);
  const n = anim.sprites.length;
  const i = n - 2 + (Math.floor(t * anim.fps) % 2); // los dos últimos dibujos: la bola grande, en bucle
  const ancho = ALTO_BOLA * 2.5;
  return girado(anim, i, p.x - Math.cos(angulo) * ancho * CABEZA_BOLA, p.y - Math.sin(angulo) * ancho * CABEZA_BOLA, ALTO_BOLA, angulo);
}

/** Bola del mago con su dibujo: se forma al salir y luego vuela en bucle, con la punta en el disparo. */
export function dibujarBolaHechizo(s) {
  const anim = lista(`bola-${s.hechizo}`);
  const imagen = anim && imagenSprite(anim.sprites[0]);
  if (!imagen) return false;
  const n = anim.sprites.length;
  const paso = Math.floor((MAGIA.duracion - s.vida) * anim.fps);
  const i = paso < n ? paso : n - VUELO + ((paso - n) % VUELO);
  const p = iso(s.x, s.y, s.z);
  const q = iso(s.x + s.vx * 0.05, s.y + s.vy * 0.05, s.z);
  const angulo = Math.atan2(q.y - p.y, q.x - p.x);
  const alto = ALTO_BOLA_HECHIZO[s.hechizo];
  const atras = alto * (imagen.width / imagen.height / 2 - MARGEN_PUNTA / imagen.height); // del centro del dibujo a la punta
  return girado(anim, i, p.x - Math.cos(angulo) * atras, p.y - Math.sin(angulo) * atras, alto, angulo);
}

export function dibujarTajoDibujado(jugador, x, y) {
  const anim = lista('tajo');
  if (!anim) return false;
  const avance = avanceTajo(jugador);
  const angulo = anguloPantalla(jugador.dir);
  const i = Math.min(anim.sprites.length - 1, Math.floor(avance * anim.sprites.length));
  return girado(anim, i, x + Math.cos(angulo) * ALCANCE_TAJO, y - ALTURA_TAJO + Math.sin(angulo) * ALCANCE_TAJO * 0.5, ALTO_TAJO, angulo);
}

/** Efectos de una sola vez (estallido…): cada uno recorre sus dibujos y desaparece (efectos.js los envejece). */
export function dibujarAnimados(ef) {
  for (const a of ef.animados) {
    const anim = lista(a.nombre);
    if (!anim) continue;
    const p = iso(a.x, a.y, a.z);
    const i = Math.min(anim.sprites.length - 1, Math.floor(a.t * anim.fps));
    dibujarSprite(anim.sprites[i], p.x, p.y, { alto: a.alto, ancla: a.ancla ?? 0.5 });
  }
}

/** Dibujo del portal según lo que lleva abierto: se abre, gira en bucle y se cierra al final. */
function fotogramaPortal(anim, t, duracion) {
  const n = anim.sprites.length;
  const paso = Math.floor(t * anim.fps);
  if (t > duracion - CIERRA_PORTAL) return Math.min(n - 1, n - 2 + Math.floor((t - duracion + CIERRA_PORTAL) / CIERRA_PORTAL * 2));
  return paso < ABRE_PORTAL ? paso : ABRE_PORTAL + (paso % 2);
}

/** Aros morados que giran: el portal de código, si su dibujo no ha cargado. */
function portalDeCodigo(x, y, t) {
  const g = pincel();
  for (let i = 0; i < 3; i++) {
    g.beginPath();
    g.ellipse(x, y, 34 - i * 9, 15 - i * 4, t * (2 + i), 0, Math.PI * 1.6);
    g.lineWidth = 3;
    g.strokeStyle = i % 2 ? '#c9a2ff' : '#8a4dff';
    g.stroke();
  }
}

/** Los portales de la invocación, detrás de los enemigos que arrastran. */
export function dibujarPortales(partida, t) {
  const { duracion } = HECHIZOS.invocacion.portal;
  const anim = lista('portal-invocacion');
  for (const p of partida.portales ?? []) {
    const s = iso(p.x, p.y);
    if (anim) dibujarSprite(anim.sprites[fotogramaPortal(anim, p.t, duracion)], s.x, s.y + 6, { alto: ALTO_PORTAL, ancla: anim.ancla });
    else portalDeCodigo(s.x, s.y, t);
  }
}
