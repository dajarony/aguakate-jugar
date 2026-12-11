/*
SUME DOCBLOCK

Nombre: pose-heroe
Tipo: Salida

Entradas:
- El jugador (tajo, esquiva, invulnerabilidad, recarga de magia, si se mueve
  y hacia dónde), si la partida está activa, el reloj y la vista { ganado, perdido }.

Acciones:
- Decide qué animación por fotogramas del aguacate toca (animaciones.js) y en
  qué dibujo va, por orden de prioridad:
  derrota (una vez y se queda dormido) > victoria > tajo > golpe recibido >
  esquiva > magia (en 4 direcciones, como andar) > andar (en 4 direcciones: de espaldas si sube, de frente si
  baja, de lado si no) > saludar (mientras habla con un vecino) > quieto.
- Los tajos alternan «tajo» y «tajo2», como un combo. Cada tajo nuevo se
  detecta porque el tiempo de tajo vuelve a subir.
- Solo recuerda cosas de dibujo (el combo, cuándo empezó la derrota); la
  lógica no se entera de nada.
- Con traje (jugador.traje = 'mago') usa las animaciones de «aguacate-mago»
  y solo esas (sin tajo2 repite su tajo), para no mezclar trajes.

Salidas:
- animacionHeroe(jugador, activo, t, vista { ganado, perdido, charla }): { nombre, anim, i, voltear? } o null si esa
  animación no existe o aún no ha cargado (entonces se dibuja como antes).
*/

import { animacionDe, animacionLista, fotogramaEnBucle } from './animacion.js';
import { avanceTajo, fotogramaTajo, anguloPantalla } from './tajo.js';
import { JUGADOR, ESQUIVA, MAGIA } from '../../logica/datos/jugador.js';

const PASO = 12;            // radianes por segundo del ciclo de pasos (igual que el bote)
const SUBE = -0.55;         // seno del ángulo en pantalla: por debajo va «de espaldas»; por encima de -SUBE, «de frente»
const memoria = { tajoAnterior: 0, combo: 0, perdidoDesde: null, traje: null };

function lista(nombre) {
  const anim = animacionDe(memoria.traje ? `aguacate-${memoria.traje}` : 'aguacate', nombre);
  return animacionLista(anim) ? anim : null;
}

function pose(nombre, i) {
  const anim = lista(nombre);
  return anim ? { nombre, anim, i: Math.max(0, Math.min(anim.sprites.length - 1, i)) } : null;
}

/** Fotograma del ciclo de andar: el ciclo entero dura dos pasos (dos botes). */
function fotogramaPaso(t, n) {
  const vuelta = (((t * PASO + Math.PI / 4) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
  return Math.floor(vuelta / (Math.PI * 2 / n)) % n;
}

/**
 * Qué andar toca según adónde va en pantalla: de espaldas si sube, de frente si baja y de lado si no
 * (con su dibujo hacia la izquierda; si falta, el de la derecha volteado). voltear: undefined = el normal.
 */
function direccionAndar(jugador) {
  const angulo = anguloPantalla(jugador.dir);
  if (Math.sin(angulo) < SUBE && lista('andar-espaldas')) return { nombre: 'andar-espaldas', voltear: false };
  if (Math.sin(angulo) > -SUBE && lista('andar-frente')) return { nombre: 'andar-frente', voltear: false };
  if (Math.cos(angulo) < 0 && lista('andar-izquierda')) return { nombre: 'andar-izquierda', voltear: false };
  return { nombre: 'andar', voltear: undefined };
}

/** Qué magia toca según hacia dónde mira (las mismas 4 direcciones que andar): magia, magia-frente… */
function direccionMagia(jugador) {
  const { nombre, voltear } = direccionAndar(jugador);
  const magia = nombre.replace('andar', 'magia');
  return lista(magia) ? { nombre: magia, voltear } : { nombre: 'magia', voltear: undefined };
}

function recordarTajo(jugador) {
  if (jugador.tajo > memoria.tajoAnterior + 1e-6) memoria.combo++;
  memoria.tajoAnterior = jugador.tajo;
}

export function animacionHeroe(jugador, activo, t, vista = {}) {
  memoria.traje = jugador.traje ?? null;
  recordarTajo(jugador);
  if (vista.perdido) {
    memoria.perdidoDesde ??= t;
    const anim = lista('derrota');
    return anim && pose('derrota', Math.floor((t - memoria.perdidoDesde) * anim.fps));
  }
  memoria.perdidoDesde = null;
  if (vista.ganado) return lista('victoria') && pose('victoria', fotogramaEnBucle(lista('victoria'), t));
  if (jugador.tajo > 0) {
    const nombre = memoria.combo % 2 ? 'tajo' : 'tajo2';
    const anim = lista(nombre) ?? lista('tajo');
    return anim && pose(anim === lista(nombre) ? nombre : 'tajo', fotogramaTajo(avanceTajo(jugador), anim.sprites.length));
  }
  const dolor = lista('golpe');
  if (dolor && jugador.inv > 0 && jugador.esquiva <= 0) {
    const i = Math.floor((JUGADOR.invTrasGolpe - jugador.inv) * dolor.fps);
    if (i >= 0 && i < dolor.sprites.length) return pose('golpe', i);
  }
  if (jugador.esquiva > 0) {
    const anim = lista('esquivar');
    return anim && pose('esquivar', Math.floor((1 - jugador.esquiva / ESQUIVA.duracion) * anim.sprites.length));
  }
  const { nombre: haciaMagia, voltear: voltearMagia } = direccionMagia(jugador);
  const magia = lista(haciaMagia);
  if (magia && jugador.cdMagia > 0) {
    const i = Math.floor((MAGIA.recarga - jugador.cdMagia) * magia.fps);
    if (i >= 0 && i < magia.sprites.length) return { ...pose(haciaMagia, i), voltear: voltearMagia };
  }
  if (activo && jugador.moviendo) {
    const { nombre, voltear } = direccionAndar(jugador);
    const anim = lista(nombre);
    return anim && { ...pose(nombre, fotogramaPaso(t, anim.sprites.length)), voltear };
  }
  const saludar = lista('saludar');
  if (vista.charla && saludar) return pose('saludar', fotogramaEnBucle(saludar, t)); // saluda al vecino con el que habla
  const quieto = lista('quieto');
  return quieto && pose('quieto', fotogramaEnBucle(quieto, t));
}
