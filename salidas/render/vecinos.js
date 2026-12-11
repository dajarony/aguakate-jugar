/*
SUME DOCBLOCK

Nombre: vecinos (render)
Tipo: Salida

Entradas:
- Un vecino de la zona ({ id, x, y, dir, moviendo }), el reloj, si es el más
  cercano (con el que se hablaría ahora) y si tiene un encargo que ofrecer o cobrar.

Acciones:
- Si tiene animaciones por fotogramas (aspecto.anim), las usa: andar (de
  espaldas, de frente o de lado según adónde va, si tiene esos dibujos), saludar
  cuando el aguacate se acerca, y parado su oficio (trabajar) a ratos o quieto.
- Si no, lo dibuja con su sprite (aspecto.js): al andar alterna sus dos poses
  de paso, o mueve pies y brazos si tiene rig (marioneta.js), y se balancea;
  quieto, se mece suave; mira hacia donde va o hacia el aguacate. Encima, un «!» dorado si
  tiene encargo nuevo o una «✓» si hay que volver a cobrarlo; si es el más
  cercano, un bocadillo «✋». Sin sprite, un círculo de color.

Salidas:
- dibujarVecino(vecino, t, { cercano, marca }): void.
*/

import { elipse, circulo, texto } from './pincel.js';
import { iso } from './iso.js';
import { dibujarMarioneta } from './marioneta.js';
import { animacionDe, animacionLista, fotogramaEnBucle, dibujarFotogramaAnim } from './animacion.js';
import { anguloPantalla } from './tajo.js';
import { ASPECTO_VECINOS } from './aspecto.js';

const MARCAS = Object.freeze({
  nuevo: { signo: '!', relleno: '#ffd23a' },
  cobrar: { signo: '✓', relleno: '#8fe46f' },
});

function dibujarBocadillo(x, y, t) {
  const sube = Math.abs(Math.sin(t * 4)) * 4;
  circulo(x, y - sube, 13, '#fff8dccc', '#8a6a2a', 2);
  texto('✋', x, y + 5 - sube, { fuente: '15px system-ui', relleno: '#5a3b10' });
}

function dibujarMarca(x, y, t, marca) {
  const m = MARCAS[marca];
  if (!m) return;
  const sube = Math.sin(t * 3) * 3;
  texto(m.signo, x, y + sube, { fuente: '900 24px system-ui', relleno: m.relleno, borde: '#3a2410', grosor: 5 });
}

function spriteActual(aspecto, vecino, t) {
  if (vecino.moviendo && aspecto.pasos) return aspecto.pasos[Math.floor(t * 5) % aspecto.pasos.length];
  return aspecto.sprite;
}

const OFICIO_CADA = 4; // segundos: parado, alterna su oficio y estar quieto

const SUBE = -0.55; // seno del ángulo en pantalla: por debajo va «de espaldas»; por encima de -SUBE, «de frente»

/**
 * Andar en la dirección en que va: de espaldas si sube por la pantalla, de frente si baja y de
 * lado si no (con su dibujo hacia la izquierda si lo tiene; si no, el de la derecha volteado).
 */
export function andarSegun(lista, vecino) {
  const angulo = anguloPantalla(vecino.dir);
  const espaldas = lista('andar-espaldas'), frente = lista('andar-frente'), izquierda = lista('andar-izquierda');
  if (Math.sin(angulo) < SUBE && espaldas) return { anim: espaldas, voltear: false };
  if (Math.sin(angulo) > -SUBE && frente) return { anim: frente, voltear: false };
  const haciaIzquierda = Math.cos(angulo) < 0;
  if (haciaIzquierda && izquierda) return { anim: izquierda, voltear: false };
  const andar = lista('andar');
  return andar ? { anim: andar, voltear: haciaIzquierda } : null;
}

/**
 * Animación por fotogramas que toca (si el vecino tiene, aspecto.anim): [anim, fotograma, voltear] o null.
 * Andando: su andar según la dirección. Si el aguacate está cerca: «hablar» (saluda). Parado: su oficio
 * («trabajar») a ratos, o siempre si es de los quietos; si no, «quieto»; y si no tiene, de frente.
 */
function poseVecino(aspecto, vecino, t, cercano) {
  if (!aspecto?.anim) return null;
  const lista = nombre => { const anim = animacionDe(aspecto.anim, nombre); return animacionLista(anim) ? anim : null; };
  const hablar = lista('hablar'), trabajar = lista('trabajar'), quieto = lista('quieto');
  const desfase = vecino.casa.x * 0.31;
  const ladoNatural = vecino.dir.x - vecino.dir.y < 0; // sus dibujos miran a la derecha
  const andando = andarSegun(lista, vecino);
  if (vecino.moviendo && andando) return [andando.anim, fotogramaEnBucle(andando.anim, t + desfase), andando.voltear];
  if (cercano && hablar) return [hablar, fotogramaEnBucle(hablar, t), ladoNatural];
  if (trabajar && (vecino.quieto || Math.floor((t + desfase) / OFICIO_CADA) % 2 === 0)) return [trabajar, fotogramaEnBucle(trabajar, t + desfase), ladoNatural];
  if (quieto) return [quieto, fotogramaEnBucle(quieto, t + desfase), ladoNatural];
  const frente = lista('andar-frente');
  if (frente) return [frente, 0, false];
  return andando ? [andando.anim, 0, andando.voltear] : null;
}

export function dibujarVecino(vecino, t, { cercano = false, marca = null } = {}) {
  const aspecto = ASPECTO_VECINOS[vecino.id];
  const alto = aspecto?.alto ?? 50;
  const { x, y } = iso(vecino.x, vecino.y);
  const bote = vecino.moviendo ? -Math.abs(Math.sin(t * 10)) * 2.5 : Math.sin(t * 2.4 + vecino.casa.x) * 1.5;
  const voltear = vecino.voltear ?? (vecino.dir.x - vecino.dir.y > 0);
  elipse(x, y + 3, 15, 6, '#264c264c');
  const balanceo = vecino.moviendo ? Math.sin(t * 10 + vecino.casa.x) * 0.08 : Math.sin(t * 1.6 + vecino.casa.y) * 0.02;
  const animada = poseVecino(aspecto, vecino, t, cercano);
  // Sus dibujos andan mirando a la derecha: se voltean al ir hacia la izquierda.
  if (animada) dibujarFotogramaAnim(animada[0], animada[1], x, y + bote, { alto: aspecto.altoAnim, voltear: vecino.voltear ?? animada[2], angulo: balanceo * 0.5 });
  else if (!aspecto || !dibujarMarioneta(spriteActual(aspecto, vecino, t), x, y + bote, { alto, voltear, angulo: balanceo }, { fase: t * 10 + vecino.casa.x, andar: vecino.moviendo ? 1 : 0, t })) circulo(x, y - 18, 14, '#e8c98a', '#7a5a2a', 2);
  if (cercano) dibujarBocadillo(x, y - alto - 14, t);
  else dibujarMarca(x, y - alto - 8, t, marca);
}
