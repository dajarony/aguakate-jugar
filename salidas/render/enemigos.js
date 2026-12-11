/*
SUME DOCBLOCK

Nombre: enemigos (render)
Tipo: Salida

Entradas:
- Un enemigo vivo (contratos/estado.js), el reloj de animación y la vista
  { faseJefe } de la partida.

Acciones:
- Calcula su "ánimo" (bote, hacia dónde mira, parpadeo, enfado) y dibuja su
  cuerpo con su animación por fotogramas si la tiene (andar, embestida…;
  animacion.js), o con el sprite de su pose (aspecto.js: quieto, preaviso, herido,
  fase del jefe), volteado hacia el aguacate. Por las magias del mago:
  congelado, se queda quieto (su animación se para), se vuelve azul helado y
  le crece encima un cristal de hielo con caras, brillos y destellos, con los
  cristales de la explosión de hielo a los pies; electrocutado, tiembla, parpadea
  y echa chispazos; atrapado, forcejea mientras le suben las raíces (su dibujo, efectos/
  raices-enredadera; si no ha cargado, lazos de código); quemado, arde. Si el sprite aún no cargó,
  usa el dibujo por código de la tabla CUERPOS. Añade la jugosidad: destello blanco y
  aplastamiento al recibir un golpe, anticipación durante el preaviso,
  saltitos al andar (con pasos si tiene rig, marioneta.js); los que se arrastran
  (slimes) van pegados al suelo, se aplastan y estiran según lo que avanzan y dejan
  un rastro de baba (recorrido.js, rastro.js); aura del Guardián, barra de vida y aviso de ataque.

Salidas:
- dibujarEnemigo(enemigo, t, vista).
*/

import { pincel, conTinte, rellenar, poligono, elipse, circulo, linea, texto } from './pincel.js';
import { iso } from './iso.js';
import { dibujarOjos, miradaEnPantalla, parpadeo } from './ojos.js';
import { dibujarSprite, spriteListo } from './sprites.js';
import { dibujarMarioneta } from './marioneta.js';
import { animacionDe, animacionLista, fotogramaEnBucle, dibujarFotogramaAnim } from './animacion.js';
import { recorrido } from './recorrido.js';
import { dibujarRastro } from './rastro.js';
import { ASPECTO_ENEMIGOS, alturaEnemigo } from './aspecto.js';
import { andarSegun } from './vecinos.js';
import { ENEMIGOS, IA } from '../../logica/datos/enemigos.js';

const TALLA = Object.freeze({
  normal: { sombra: [17, 7], barra: { ancho: 45, y: 66 }, aviso: { rx: 32, ry: 14, y: 77 } },
  jefe: { sombra: [33, 10], barra: { ancho: 75, y: 90 }, aviso: { rx: 75, ry: 28, y: 102 } },
});

function boca(y, enfado, ancho = 5) {
  if (enfado > 0.3) {
    linea(-ancho, y, -ancho / 3, y - 2, '#3a1a17', 2);
    linea(-ancho / 3, y - 2, ancho / 3, y, '#3a1a17', 2);
    linea(ancho / 3, y, ancho, y - 2, '#3a1a17', 2);
  } else {
    linea(-ancho / 2, y, 0, y + 1.5, '#3a1a17', 2);
    linea(0, y + 1.5, ancho / 2, y, '#3a1a17', 2);
  }
}

function tomate(a) {
  const cy = -19 + a.bote;
  circulo(0, cy, 19, '#d73f2f', '#7a1f1c', 2.5);
  elipse(5, cy + 9, 12, 6, '#b8332a');
  elipse(-8, cy - 7, 5, 7, '#ff8a7e');
  for (let i = 0; i < 5; i++) {
    const ang = i * Math.PI * 2 / 5;
    poligono([[0, cy - 21], [Math.cos(ang) * 11, cy - 17 + Math.sin(ang) * 4], [0, cy - 15]], '#399337', '#17682e', 1);
  }
  linea(0, cy - 21, 2, cy - 27, '#2f7a2c', 3);
  dibujarOjos(0, cy, { separacion: 7, radio: 4.6, mirar: a.mirar, abierto: a.abierto, enfado: a.enfado });
  boca(cy + 9, a.enfado);
}

function babosa(a) {
  const g = pincel();
  const alto = 30 + a.bote * 1.5;
  g.beginPath();
  g.moveTo(0, -alto - 4);
  g.bezierCurveTo(9, -alto + 6, 21, -15, 20, -6);
  g.bezierCurveTo(19, 2, -19, 2, -20, -6);
  g.bezierCurveTo(-21, -15, -9, -alto + 6, 0, -alto - 4);
  g.closePath();
  rellenar('#9fe063', '#3f8a37', 2.5);
  elipse(0, -4, 17, 5, '#7fc451');
  elipse(-8, -alto + 9, 3, 6, '#ecffd6');
  dibujarOjos(0, -14, { separacion: 6.5, radio: 4.2, mirar: a.mirar, abierto: a.abierto, enfado: a.enfado });
  boca(-6, a.enfado, 4);
}

function seta(a) {
  elipse(0, -8, 12, 13, '#eed2ae', '#8d6b4a', 2);
  dibujarOjos(0, -10, { separacion: 5, radio: 3.4, mirar: a.mirar, abierto: a.abierto, enfado: a.enfado });
  boca(-3, a.enfado, 4);
  const cy = -28 + a.bote;
  elipse(0, cy, 24, 14, '#7846aa', '#43226b', 2.5);
  elipse(0, cy - 3, 18, 7, '#a36bd0');
  circulo(-10, cy - 4, 4, '#fff4c9');
  circulo(9, cy - 6, 3, '#fff4c9');
  circulo(1, cy - 10, 2.4, '#fff4c9');
}

function ojosDePiedra(r, a, jefe) {
  const color = a.enfado > 0.3 ? '#ffb15c' : '#e9ff84';
  const tam = (jefe ? 4.5 : 3.4) * Math.max(0.25, a.abierto);
  for (const lado of [-1, 1]) {
    const cx = lado * r * 0.34 + a.mirar.x * 0.6, cy = -r * 0.84 + a.mirar.y * 0.6;
    circulo(cx, cy, tam + 2.5, color + '55');
    circulo(cx, cy, tam, color);
  }
  if (a.enfado > 0) {
    linea(-r * 0.55, -r * 1.05 - a.enfado * 3, -r * 0.15, -r * 0.95, '#2f3a2b', 3);
    linea(r * 0.55, -r * 1.05 - a.enfado * 3, r * 0.15, -r * 0.95, '#2f3a2b', 3);
  }
}

function roca(jefe, a) {
  const r = jefe ? 31 : 23;
  poligono([[-r * 0.6, -8], [-r, -r], [-r * 0.4, -r * 1.6], [r * 0.5, -r * 1.6], [r, -r], [r * 0.65, -6]], jefe ? '#83936c' : '#888f76', '#3d4e3a', 3);
  poligono([[-r * 0.4, -r * 1.6], [r * 0.5, -r * 1.6], [r * 0.2, -r * 1.25], [-r * 0.3, -r * 1.3]], '#a3ac8e');
  const brazo = a.bote * 0.8;
  poligono([[-r - 11, -r + brazo], [-r + 2, -r * 1.2 + brazo], [-r + 9, -6], [-r - 6, -5]], '#899071', '#46573f', 2);
  poligono([[r + 11, -r - brazo], [r - 2, -r * 1.2 - brazo], [r - 9, -6], [r + 6, -5]], '#899071', '#46573f', 2);
  for (let i = 0; i < 4; i++) circulo((i - 1.5) * 10, -r * 1.65 + Math.sin(i) * 3, 7, '#61a646', '#3e7c33', 1.5);
  ojosDePiedra(r, a, jefe);
  if (!jefe) return;
  circulo(0, -r * 0.5, 10, '#bfff6e', '#5d8f3a', 2);
  circulo(0, -r * 0.5, 6, '#4e9f54');
}

const CUERPOS = Object.freeze({
  tomato: tomate,
  slime: babosa,
  mushroom: seta,
  golem: a => roca(false, a),
  boss: a => roca(true, a),
});

/** 1 justo al recibir el golpe, 0 cuando se recupera. */
function impacto(e) {
  return e.inv / IA.invTrasGolpe;
}

/** 0 al empezar el preaviso, 1 justo antes de golpear. */
function carga(e) {
  return e.preaviso > 0 ? 1 - e.preaviso / e.preavisoTotal : 0;
}

const ONDA_ARRASTRE = 9;        // radianes por casilla: un estirón cada ~0,7 casillas
const ESTIRON = 0.09;          // cuánto se aplasta y se estira al arrastrarse
const CUADROS_POR_CASILLA = 7; // dibujos del arrastre por casilla avanzada (así no patina)
const PARTE_AVISO = 0.4;       // parte de la carga que ocupa «aviso» cuando hay también «ataque»

/** Los que se arrastran (slimes): pegados al suelo, sin botes. */
const arrastra = e => Boolean(ASPECTO_ENEMIGOS[e.tipo]?.arrastra);

/** -1..1: aplastado ↔ estirado según lo que ha avanzado (0 si no se arrastra o está quieto). */
function estiron(e) {
  return arrastra(e) && e.moviendo ? Math.sin(recorrido(e) * ONDA_ARRASTRE) : 0;
}

function animo(e, t) {
  const jefe = Boolean(ENEMIGOS[e.tipo].jefe);
  const salto = jefe || e.tipo === 'golem' ? 2.5 : 5;
  return {
    bote: arrastra(e) ? 0 : e.moviendo ? -Math.abs(Math.sin(t * 9 + e.x * 3)) * salto : Math.sin(t * 3 + e.x) * 2,
    mirar: miradaEnPantalla(e.dir, 1.6),
    abierto: impacto(e) > 0 ? 0.2 : parpadeo(t, e.x * 3 + e.y),
    enfado: Math.max(carga(e) > 0 ? 0.5 + carga(e) * 0.5 : 0, jefe ? 0.35 : 0),
  };
}

function deformar(e, t) {
  const g = pincel();
  const golpe = impacto(e), aviso = carga(e);
  const respirar = Math.sin(t * 4 + e.x) * 0.025;
  g.translate(Math.sin(t * 70) * 2 * aviso, 0);
  const est = estiron(e) * ESTIRON; // arrastrarse: se ensancha y se aplasta, pegado al suelo
  g.scale(1 + golpe * 0.22 - aviso * 0.08 - respirar + est, 1 - golpe * 0.18 + aviso * 0.14 + respirar - est);
}

function pose(e, vista) {
  const aspecto = ASPECTO_ENEMIGOS[e.tipo];
  if (impacto(e) > 0.45) return aspecto.herido;
  if (aspecto.estados?.[e.estado]) return aspecto.estados[e.estado];
  if (e.preaviso > 0) return aspecto.avisos?.[e.ataque] ?? aspecto.aviso;
  if (vista.faseFinal && aspecto.final) return aspecto.final;
  return vista.faseJefe && aspecto.fase ? aspecto.fase : aspecto.quieto;
}

const SUAVIZAR_DIR = 0.18; // cuánto sigue el dibujo a la dirección real en cada fotograma (evita que tiemble al girar)
const SEGUIR_ANDANDO = 0.2; // s que sigue con el andar tras pararse un instante (evita que parpadee entre andar y quieto)
const firmes = new WeakMap();

/** Dirección suavizada y «andando» con un pequeño margen, para que el dibujo no cambie de lado ni de pose a cada fotograma. */
function pasoFirme(e, t) {
  let f = firmes.get(e);
  if (!f) firmes.set(e, f = { dir: { x: e.dir.x, y: e.dir.y }, hasta: -1 });
  f.dir.x += (e.dir.x - f.dir.x) * SUAVIZAR_DIR;
  f.dir.y += (e.dir.y - f.dir.y) * SUAVIZAR_DIR;
  if (e.moviendo) f.hasta = t + SEGUIR_ANDANDO;
  f.andando = e.moviendo || t < f.hasta;
  return f;
}

/**
 * Animación por fotogramas que toca (si el enemigo tiene, aspecto.anim): [anim, fotograma, voltear?] o null.
 * Golpe recibido > aviso (avanza con la carga del ataque) > la de su estado (embestida, rodando, mareado…) > andar > quieto.
 * Si falta una animación o no ha cargado, sigue con la siguiente; si no hay ninguna, dibujo de siempre.
 */
function poseAnimada(e, t) {
  const personaje = ASPECTO_ENEMIGOS[e.tipo]?.anim;
  if (!personaje) return null;
  const lista = nombre => { const anim = animacionDe(personaje, nombre); return animacionLista(anim) ? anim : null; };
  const deA = (anim, f) => [anim, Math.max(0, Math.min(anim.sprites.length - 1, Math.floor(f * anim.sprites.length)))];
  const golpe = lista('golpe'), aviso = lista('aviso'), ataque = lista('ataque'), embestida = lista('embestida');
  if (impacto(e) > 0.2) return golpe ? deA(golpe, 1 - impacto(e)) : null;
  // Con «ataque» (láminas del estándar): el aviso ocupa el principio de la carga y el ataque acaba justo al golpear.
  if (e.preaviso > 0 && aviso && ataque) {
    return carga(e) < PARTE_AVISO ? deA(aviso, carga(e) / PARTE_AVISO) : deA(ataque, (carga(e) - PARTE_AVISO) / (1 - PARTE_AVISO));
  }
  if (e.preaviso > 0 && (aviso || ataque)) return deA(aviso || ataque, carga(e));
  // Estados con animación propia: «embestida» al embestir y, en general, la que se llame como el estado (rodando, mareado…).
  const porEstado = e.estado === 'embistiendo' ? embestida : e.estado ? lista(e.estado) : null;
  if (!porEstado && ASPECTO_ENEMIGOS[e.tipo].estados?.[e.estado]) return null; // estado sin animación (escondido en el arbusto…): su dibujo de siempre
  if (porEstado) return [porEstado, fotogramaEnBucle(porEstado, t)];
  const andar = lista('andar'), quieto = lista('quieto');
  const firme = pasoFirme(e, t);
  if (firme.andando && andar) {
    // Con andar-frente / -espaldas / -izquierda (estándar): el dibujo de esa dirección, sin voltear.
    const { anim, voltear } = andarSegun(lista, firme);
    const f = arrastra(e) ? Math.floor(recorrido(e) * CUADROS_POR_CASILLA) % anim.sprites.length : fotogramaEnBucle(anim, t + e.x * 0.37);
    // De lado: se voltea según la dirección suavizada (los dibujos de antes miran a la izquierda, los del estándar a la derecha).
    return [anim, f, anim === andar ? (ASPECTO_ENEMIGOS[e.tipo].derecha ? voltear : !voltear) : false];
  }
  if (quieto) return [quieto, fotogramaEnBucle(quieto, t + e.y * 0.29)];
  return andar ? [andar, 0] : null;
}

function dibujarConSprite(e, a, vista, t, tinte = null) {
  const aspecto = ASPECTO_ENEMIGOS[e.tipo];
  if (!aspecto) return false;
  if (!CUERPOS[e.tipo] && !spriteListo(pose(e, vista))) return true; // tipo nuevo sin dibujo por código: espera al sprite
  const blanco = impacto(e) > 0.45 ? '#ffffff' : tinte;
  const g = pincel();
  if (e.intangible > 0) g.globalAlpha = 0.35 + Math.sin(e.intangible * 20) * 0.1;
  const balanceo = e.moviendo && !arrastra(e) ? Math.sin(a.bote * 0.9 + e.x * 3) * 0.08 : 0; // se balancea al andar (no al arrastrarse)
  const animada = poseAnimada(e, t);
  if (animada) {
    const hecho = dibujarFotogramaAnim(animada[0], animada[1], 0, a.bote, { alto: aspecto.altoAnim, voltear: animada[2] ?? (aspecto.derecha ? a.mirar.x < 0 : a.mirar.x > 0), color: blanco, angulo: balanceo });
    if (!tinte) g.globalAlpha = 1;
    return hecho;
  }
  const movimiento = { fase: t * 9 + e.x * 3, andar: e.moviendo ? 1 : 0, t }; // pies al ritmo del bote
  const hecho = dibujarMarioneta(pose(e, vista), 0, a.bote, { alto: aspecto.alto, voltear: a.mirar.x > 0, color: blanco, angulo: balanceo }, movimiento);
  if (!tinte) g.globalAlpha = 1;
  return hecho;
}

/** tinte: color con que se rellena su silueta (el azul del congelado, encima del cuerpo y medio transparente). */
function dibujarCuerpo(e, t, vista, tinte = null) {
  const g = pincel();
  const a = animo(e, t);
  g.save();
  deformar(e, t);
  if (!dibujarConSprite(e, a, vista, t, tinte)) {
    const cuerpo = () => CUERPOS[e.tipo](a);
    if (impacto(e) > 0.45 || tinte) conTinte(impacto(e) > 0.45 ? '#ffffff' : tinte, cuerpo);
    else cuerpo();
  }
  g.restore();
}

function tallaDe(e) {
  const base = ENEMIGOS[e.tipo].jefe ? TALLA.jefe : TALLA.normal;
  if (!spriteListo(ASPECTO_ENEMIGOS[e.tipo]?.quieto)) return base;
  const alto = alturaEnemigo(e.tipo);
  return { ...base, barra: { ...base.barra, y: alto + 8 }, aviso: { ...base.aviso, y: alto + 24 }, sprite: true };
}

function dibujarMareo(x, y, t) {
  for (let i = 0; i < 3; i++) {
    const a = t * 5 + i * 2.1;
    texto('★', x + Math.cos(a) * 14, y + Math.sin(a) * 5, { fuente: 'bold 12px system-ui', relleno: '#ffe36b', borde: '#5a3b10', grosor: 3 });
  }
}

function dibujarAura(x, y, t) {
  const g = pincel();
  g.globalAlpha = 0.55 + 0.17 * Math.sin(t * 4);
  circulo(x, y - 15.5, 13, '#c3ff8855'); // sobre el núcleo del pecho
  g.globalAlpha = 1;
}

function dibujarBarra(e, x, y, talla) {
  const g = pincel();
  const { ancho, y: alto } = talla.barra;
  const jefe = Boolean(ENEMIGOS[e.tipo].jefe);
  g.fillStyle = '#351c23';
  g.fillRect(x - ancho / 2, y - alto, ancho, 7);
  g.fillStyle = jefe ? '#ff9660' : '#ed6763';
  g.fillRect(x - ancho / 2 + 1, y - alto + 1, Math.max(0, (ancho - 2) * e.vida / e.vidaMax), 5);
}

function dibujarAviso(e, x, y, talla) {
  const g = pincel();
  const { rx, ry, y: alto } = talla.aviso;
  const aviso = carga(e);
  g.beginPath();
  g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  g.strokeStyle = '#f85d57cc';
  g.lineWidth = 5;
  g.stroke();
  g.beginPath();
  g.ellipse(x, y, rx * aviso, ry * aviso, 0, 0, Math.PI * 2);
  g.fillStyle = '#f85d5733';
  g.fill();
  texto('!', x, y - alto, { fuente: 'bold 23px sans-serif', relleno: '#ffea82', borde: '#6b2a1d', grosor: 4 });
}

const congeladoDesde = new WeakMap(); // reloj en que se congeló cada enemigo: su dibujo se para ahí
const atrapadoDesde = new WeakMap();  // reloj en que lo atrapó la enredadera: las raíces suben desde ahí
const ALTO_RAICES = 1.25;             // alto de las raíces respecto al del enemigo
const TINTE_HIELO = '#5fb6ec';        // el congelado se ve azul helado (encima, medio transparente)
const CRECE_HIELO = 0.35;             // segundos que tarda el cristal en cubrirlo de abajo arriba
// Cristal de hielo (como en las láminas del propietario): contorno y caras, en fracciones de ancho (x) y alto (y, hacia arriba)
const CRISTAL = [[-0.5, 0], [-0.6, 0.3], [-0.52, 0.66], [-0.08, 1], [0.2, 0.93], [0.52, 0.64], [0.6, 0.32], [0.5, 0]];
const ARISTAS = [
  [[-0.08, 1], [-0.04, 0.55], [-0.06, 0]],          // la arista del centro
  [[-0.52, 0.66], [-0.04, 0.55], [0.52, 0.64]],     // hombros
  [[-0.58, 0.28], [-0.05, 0.3], [0.58, 0.3]],       // cintura
];
const DESTELLOS = [[-0.42, 0.95, 0], [0.52, 0.88, 1.7], [0.62, 0.42, 3.1], [-0.66, 0.5, 4.4]];
const ESQUIRLAS = [[-0.85, 0.62, 0], [0.82, 0.78, 2], [0.9, 0.2, 4]]; // trocitos de hielo que flotan alrededor

/** Reloj con que se dibuja el cuerpo: parado mientras está congelado. */
function relojCuerpo(e, t) {
  if (e.hechizo?.tipo !== 'hielo') {
    congeladoDesde.delete(e);
    return t;
  }
  if (!congeladoDesde.has(e)) congeladoDesde.set(e, t);
  return congeladoDesde.get(e);
}

/** Número de 0 a 1 que parece al azar pero sale siempre igual para la misma semilla. */
function azar(semilla) {
  const v = Math.sin(semilla * 12.9898 + 78.233) * 43758.5453;
  return v - Math.floor(v);
}

/** Electrocutado: brillo azul por el borde y chispazos en zigzag que salen del cuerpo y cambian muy deprisa. */
function dibujarChispazos(x, y, alto, ancho, t) {
  const g = pincel();
  const cuadro = Math.floor(t * 20);
  const cy = y - alto * 0.45, radio = Math.max(ancho * 1.2, alto * 0.62);
  g.save();
  const halo = g.createRadialGradient(x, cy, radio * 0.55, x, cy, radio);
  halo.addColorStop(0, '#5fb6ff00');
  halo.addColorStop(1, '#5fb6ff66');
  g.beginPath();
  g.ellipse(x, cy, radio * 0.85, radio, 0, 0, Math.PI * 2);
  g.fillStyle = halo;
  g.fill();
  g.lineJoin = 'round';
  for (let i = 0; i < 6; i++) {
    const semilla = cuadro * 13 + i * 101;
    const angulo = (i / 6) * Math.PI * 2 + azar(semilla) * 0.9;
    let px = x + Math.cos(angulo) * radio * 0.3, py = cy + Math.sin(angulo) * radio * 0.4;
    g.beginPath();
    g.moveTo(px, py);
    for (let k = 1; k <= 4; k++) { // hacia fuera, quebrándose a un lado y a otro
      const paso = radio * 0.22, quiebro = (azar(semilla + k) - 0.5) * 1.6;
      px += Math.cos(angulo + quiebro) * paso;
      py += Math.sin(angulo + quiebro) * paso;
      g.lineTo(px, py);
    }
    for (const [grosor, color] of [[7, '#3aa0ff88'], [3, '#fff6a8'], [1.2, '#ffffff']]) {
      g.lineWidth = grosor;
      g.strokeStyle = color;
      g.stroke();
    }
  }
  g.restore();
}

/** Llamitas que suben y parpadean sobre un enemigo quemado. */
function dibujarLlamas(x, y, alto, ancho, t) {
  const g = pincel();
  g.save();
  for (let i = 0; i < 5; i++) {
    const fase = (t * 2.2 + i * 0.37) % 1; // cada llama sube y se apaga
    const lx = x + Math.sin(i * 2.4) * ancho * 0.7, ly = y - alto * (0.15 + 0.55 * fase) - (i % 2) * 6;
    const r = 6 * (1 - fase) + 2;
    g.globalAlpha = 0.85 * (1 - fase);
    g.beginPath();
    g.moveTo(lx, ly - r * 2.2);
    g.quadraticCurveTo(lx + r, ly - r * 0.4, lx, ly + r * 0.6);
    g.quadraticCurveTo(lx - r, ly - r * 0.4, lx, ly - r * 2.2);
    g.fillStyle = i % 2 ? '#ff6a2a' : '#ffb347';
    g.fill();
    circulo(lx, ly - r * 0.1, r * 0.35, '#ffe27a');
  }
  g.restore();
}

/** Estrellita de cuatro puntas que parpadea. */
function destello(x, y, r, color) {
  const g = pincel();
  g.beginPath();
  g.moveTo(x, y - r); g.lineTo(x + r * 0.25, y - r * 0.25); g.lineTo(x + r, y); g.lineTo(x + r * 0.25, y + r * 0.25);
  g.lineTo(x, y + r); g.lineTo(x - r * 0.25, y + r * 0.25); g.lineTo(x - r, y); g.lineTo(x - r * 0.25, y - r * 0.25);
  g.closePath();
  g.fillStyle = color;
  g.fill();
}

/**
 * Cristal de hielo sobre el congelado: crece de abajo arriba, con la cara izquierda clara y la derecha
 * más oscura, aristas blancas, brillos, destellos que parpadean y los cristales de la explosión a los pies.
 */
function dibujarCristal(e, x, y, altoEnemigo, t) {
  const g = pincel();
  const h = altoEnemigo * 1.3, w = Math.max(26, h * 0.5);
  const base = y + 6;
  const punto = ([fx, fy]) => [x + fx * w, base - fy * h];
  const crece = Math.min(1, (t - (congeladoDesde.get(e) ?? t)) / CRECE_HIELO);
  elipse(x, base - 2, w * 0.9 * crece, w * 0.32 * crece, '#dff6ff88'); // escarcha en el suelo
  g.save();
  g.beginPath();
  g.rect(x - w, base - h * 1.05 * crece, w * 2, h * 1.1 * crece + 8); // rect (no roundRect): vale en móviles viejos
  g.clip();
  const contorno = () => { g.beginPath(); CRISTAL.map(punto).forEach(([px, py], i) => (i ? g.lineTo(px, py) : g.moveTo(px, py))); g.closePath(); };
  const relleno = g.createLinearGradient(x, base - h, x, base);
  relleno.addColorStop(0, '#f2fcff40'); // transparente: el congelado se ve dentro, azulado
  relleno.addColorStop(0.55, '#b8e8fb18');
  relleno.addColorStop(1, '#7cc8ee48');
  contorno();
  g.fillStyle = relleno;
  g.fill();
  g.save(); // la mitad derecha, en sombra
  contorno();
  g.clip();
  g.beginPath();
  g.moveTo(...punto([-0.08, 1])); g.lineTo(...punto([-0.06, 0])); g.lineTo(...punto([0.7, 0])); g.lineTo(...punto([0.7, 1.05]));
  g.closePath();
  g.fillStyle = '#3f8fc42a';
  g.fill();
  contorno(); // escarcha por dentro del borde: el hielo se ve grueso
  g.lineWidth = 9;
  g.strokeStyle = '#ffffff38';
  g.stroke();
  g.restore();
  g.lineJoin = 'round';
  for (const arista of ARISTAS) {
    g.beginPath();
    arista.map(punto).forEach(([px, py], i) => (i ? g.lineTo(px, py) : g.moveTo(px, py)));
    g.lineWidth = 1.5;
    g.strokeStyle = '#ffffffaa';
    g.stroke();
  }
  contorno();
  g.lineWidth = 2.5;
  g.strokeStyle = '#f4fdff';
  g.stroke();
  linea(...punto([-0.4, 0.78]), ...punto([-0.34, 0.5]), '#ffffffdd', 3); // brillos en la cara clara
  linea(...punto([-0.44, 0.38]), ...punto([-0.4, 0.2]), '#ffffffaa', 2);
  g.restore();
  const cristales = animacionDe('efectos', 'explosion-hielo');
  if (crece >= 1 && animacionLista(cristales)) dibujarSprite(cristales.sprites[2], x, base + 2, { alto: h * 0.3, ancla: cristales.ancla }); // pequeños: no tapan al congelado
  for (const [fx, fy, fase] of crece >= 1 ? ESQUIRLAS : []) {
    const [px, py] = punto([fx, fy + Math.sin(t * 2 + fase) * 0.03]);
    g.beginPath();
    g.moveTo(px, py - 6); g.lineTo(px + 3, py); g.lineTo(px, py + 6); g.lineTo(px - 3, py);
    g.closePath();
    g.fillStyle = '#9fdcf8';
    g.fill();
    g.lineWidth = 1;
    g.strokeStyle = '#ffffff';
    g.stroke();
  }
  for (const [fx, fy, fase] of DESTELLOS) {
    const brillo = Math.max(0, Math.sin(t * 3 + fase));
    if (crece >= 1 && brillo > 0.2) destello(...punto([fx, fy]), 2 + brillo * 4, '#ffffff');
  }
}

/** Hielo (cristal), enredadera (lazos verdes en los pies) o llamas, del mago. */
function dibujarHechizo(e, x, y, talla, t) {
  const g = pincel();
  const alto = Math.max(30, talla.barra.y - 6), ancho = Math.max(22, talla.sombra[0] * 1.3);
  if (e.hechizo.tipo === 'fuego') return dibujarLlamas(x, y, alto, ancho, t);
  if (e.hechizo.tipo === 'rayo') return dibujarChispazos(x, y, alto, ancho, t);
  if (e.hechizo.tipo === 'portal') return; // lo arrastra el portal: ya se ve
  if (e.hechizo.tipo === 'hielo') return dibujarCristal(e, x, y, alto, t);
  if (!atrapadoDesde.has(e)) atrapadoDesde.set(e, t);
  const raices = animacionDe('efectos', 'raices-enredadera');
  if (animacionLista(raices)) { // suben y se quedan en el último dibujo
    const i = Math.min(raices.sprites.length - 1, Math.floor((t - atrapadoDesde.get(e)) * raices.fps));
    dibujarSprite(raices.sprites[i], x, y + 4, { alto: alto * ALTO_RAICES, ancla: raices.ancla });
    return;
  }
  for (let i = 0; i < 4; i++) { // enredadera: lazos alrededor de los pies que se mecen un poco
    const a = i * Math.PI / 2 + Math.sin(t * 2 + i) * 0.2;
    g.beginPath();
    g.ellipse(x, y - 4 - i * 4, ancho * (0.9 - i * 0.12), 5, a * 0.1, 0, Math.PI * 2);
    g.lineWidth = 3;
    g.strokeStyle = i % 2 ? '#3f7f2c' : '#7fd04e';
    g.stroke();
  }
  for (let i = 0; i < 5; i++) elipse(x + Math.cos(i * 1.3) * ancho * 0.8, y - 6 - (i % 3) * 5, 4, 2, '#9be06a');
}

function dibujarOculto(e, vista) {
  const { x, y } = iso(e.x, e.y);
  const temblor = vista.cerca ? Math.sin(e.x * 50 + vista.t * 30) * 1.5 : 0;
  const sprite = ASPECTO_ENEMIGOS[e.tipo]?.estados?.oculto;
  return Boolean(sprite) && dibujarSprite(sprite, x + temblor, y + 4, { alto: 46 });
}

export function dibujarEnemigo(e, t, vista = {}) {
  if (e.estado === 'oculto' && dibujarOculto(e, { ...vista, t })) return;
  const jefe = Boolean(ENEMIGOS[e.tipo].jefe);
  const talla = tallaDe(e);
  const { x, y } = iso(e.x, e.y);
  if (arrastra(e)) dibujarRastro(e, recorrido(e), t, ASPECTO_ENEMIGOS[e.tipo].baba ?? '#9fe06399');
  const sombra = arrastra(e) ? 1 + estiron(e) * ESTIRON : e.moviendo ? 0.85 + Math.abs(Math.sin(t * 9 + e.x * 3)) * 0.15 : 1;
  elipse(x, y + 3, talla.sombra[0] * sombra, talla.sombra[1] * sombra, '#1b332455');
  const g = pincel();
  g.save();
  g.translate(x, y);
  if (e.hechizo?.tipo === 'enredadera') g.translate(Math.sin(t * 28) * 1.6, 0); // forcejea
  if (e.hechizo?.tipo === 'rayo') g.translate(Math.sin(t * 90) * 2.2, 0);       // tiembla electrocutado
  dibujarCuerpo(e, relojCuerpo(e, t), vista);
  if (e.hechizo?.tipo === 'rayo' && Math.floor(t * 18) % 2) { // parpadea en blanco azulado
    g.globalAlpha = 0.4;
    dibujarCuerpo(e, t, vista, '#d8f0ff');
    g.globalAlpha = 1;
  }
  if (e.hechizo?.tipo === 'hielo') { // azul helado por encima, medio transparente
    g.globalAlpha = 0.3;
    dibujarCuerpo(e, relojCuerpo(e, t), vista, TINTE_HIELO);
    g.globalAlpha = 1;
  }
  g.restore();
  if (jefe && !talla.sprite) dibujarAura(x, y, t);
  if (e.hechizo?.tipo !== 'enredadera') atrapadoDesde.delete(e);
  if (e.hechizo) dibujarHechizo(e, x, y, talla, t);
  if (e.vida < e.vidaMax || jefe) dibujarBarra(e, x, y, talla);
  if (e.preaviso > 0) dibujarAviso(e, x, y, talla);
  if (e.estado === 'mareado') dibujarMareo(x, y - talla.barra.y + 4, t);
}
