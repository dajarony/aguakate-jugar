/*
SUME DOCBLOCK

Nombre: reacciones (visuales)
Tipo: Salida

Entradas:
- El estado de efectos y un evento de la lógica (contratos/eventos.js).

Acciones:
- Traduce cada evento a efectos visuales con la tabla REACCIONES:
  partículas, hojas, números de daño, sacudida, destello, ondas (también de
  los mecanismos: rejas, bloques, premios, trampas) y la despedida animada de un enemigo derrotado (si tiene animación de derrota).
- Al descongelarse, el hielo salta en esquirlas. El rayo se dibuja saltando
  de enemigo en enemigo; el portal de la invocación se abre con aros morados.
- Las magias del mago explotan con chispas y dos ondas de su color; la
  invocación, demoledora (columna de luz, ondas gigantes, cráter…) (fuego,
  hielo o enredadera, COLOR_HECHIZO de aspecto.js).

Salidas:
- reaccionarVisual(efectos, evento): void.
*/

import { EVENTO } from '../../contratos/eventos.js';
import { estallido, numeroFlotante, sacudir, destellar, onda, fundir, cortar, despedir, animar, rayo, marca, columna } from './efectos.js';
import { ASPECTO_ENEMIGOS, COLOR_HECHIZO } from './aspecto.js';
import { animacionDe } from './animacion.js';

const HOJAS = ['#7fd04e', '#5fae3c', '#b7e46a'];

const ALTO_EXPLOSION = Object.freeze({ fuego: 110, hielo: 105, enredadera: 150, rayo: 150 }); // px de escena del dibujo

/** La invocación, demoledora: golpe blanco, columna de luz, ondas gigantes, cráter en el suelo, esquirlas y cascotes. */
function explosionInvocacion(ef, ev, c) {
  columna(ef, ev.x, ev.y, { color: c.brasa, ancho: 80, duracion: 0.9 });
  onda(ef, ev.x, ev.y, { color: '#ffffff', radio: ev.radio * 1.4, duracion: 0.25, grosor: 12, relleno: true }); // el golpe
  onda(ef, ev.x, ev.y, { color: c.onda, radio: ev.radio * 3, duracion: 0.6, grosor: 9 });
  onda(ef, ev.x, ev.y, { color: c.brasa, radio: ev.radio * 5, duracion: 1, grosor: 12, relleno: true });
  estallido(ef, ev.x, ev.y, { color: c.chispa, cantidad: 46, fuerza: 2.2 });
  estallido(ef, ev.x, ev.y, { color: c.brasa, cantidad: 30, fuerza: 1.5 });
  estallido(ef, ev.x, ev.y, { color: '#c9a2ff', cantidad: 24, fuerza: 2.4, forma: 'esquirla' });
  estallido(ef, ev.x, ev.y, { color: '#3a2060', cantidad: 14, fuerza: 1.7, forma: 'terron' });
  marca(ef, ev.x, ev.y, { color: '#2a1240', borde: c.onda, radio: ev.radio * 1.2, duracion: 3 }); // cráter
  destellar(ef, c.chispa, 0.45);
  sacudir(ef, 18);
}

/** Explosión de una magia del mago: su dibujo apoyado en el suelo, chispas que saltan, dos ondas y una sacudida. */
function explosionHechizo(ef, ev) {
  const c = COLOR_HECHIZO[ev.hechizo];
  if (!c) return;
  if (ev.hechizo === 'invocacion') return explosionInvocacion(ef, ev, c);
  const dibujo = animacionDe('efectos', `explosion-${ev.hechizo}`);
  if (dibujo) animar(ef, ev.x, ev.y, `explosion-${ev.hechizo}`, { alto: ALTO_EXPLOSION[ev.hechizo], z: 0, ancla: dibujo.ancla, duracion: dibujo.sprites.length / dibujo.fps });
  estallido(ef, ev.x, ev.y, { color: c.chispa, cantidad: 22, fuerza: 1.4 });
  estallido(ef, ev.x, ev.y, { color: c.brasa, cantidad: 16, fuerza: 0.9 });
  onda(ef, ev.x, ev.y, { color: c.onda, radio: ev.radio * 2, duracion: 0.45 });
  onda(ef, ev.x, ev.y, { color: c.chispa, radio: ev.radio * 1.2, duracion: 0.3 });
  if (ev.hechizo === 'enredadera') hojas(ef, ev.x, ev.y, 18, 1.1);
  if (ev.hechizo === 'fuego') estallido(ef, ev.x, ev.y, { color: '#5b4a3f88', cantidad: 8, fuerza: 0.4 }); // humo
  sacudir(ef, 5);
}

/** Le cae el rayo de la misión de la tormenta: rayo del cielo, fogonazo y sacudida. */
function rayoDelCielo(ef, ev) {
  const puntos = [0, 1, 2, 3, 4, 5].map(i => ({ x: ev.x + (i % 2 ? 0.35 : -0.3) * (1 - i / 5), y: ev.y, z: (5 - i) * 1.6 }));
  rayo(ef, puntos, 0.45);
  onda(ef, ev.x, ev.y, { color: '#e8f4ff', radio: 2.6, duracion: 0.45, grosor: 6 });
  estallido(ef, ev.x, ev.y, { color: '#ffe36b', cantidad: 26, fuerza: 1.5 });
  estallido(ef, ev.x, ev.y, { color: '#5b4a3f88', cantidad: 10, fuerza: 0.5 }); // humo: tostado por fuera
  destellar(ef, '#e8f4ff', 0.5);
  sacudir(ef, 12);
}

/** Aprende una magia (o se viste de mago): columna de luz de su color, ondas, chispas y su nombre flotando. */
function nuevaMagia(ef, ev) {
  const c = COLOR_HECHIZO[ev.magia] ?? { chispa: '#fff2b0', brasa: '#ffd23a', onda: '#ffe27a' };
  columna(ef, ev.x, ev.y, { color: c.brasa, ancho: 60, duracion: 1.1 });
  onda(ef, ev.x, ev.y, { color: c.onda, radio: 2.4, duracion: 0.6, grosor: 6 });
  onda(ef, ev.x, ev.y, { color: c.chispa, radio: 3.6, duracion: 0.9 });
  estallido(ef, ev.x, ev.y, { color: c.chispa, cantidad: 34, fuerza: 1.4 });
  if (!ev.magia) hojas(ef, ev.x, ev.y, 14, 1);
  numeroFlotante(ef, ev.x, ev.y, ev.magia ? '¡Nueva magia!' : '¡Mago!', c.chispa);
  destellar(ef, c.chispa, 0.4);
}

const PREMIO_TEXTO = Object.freeze({
  llave: () => '+🗝',
  llaveGrande: () => '+🔑',
  monedas: n => `+${n} ●`,
  corazon: n => `+${n}♥`,
});

/** Tierra que salta al golpear el suelo: terrones que vuelan, polvo claro y hierba arrancada. */
function tierra(ef, x, y, fuerza = 1) {
  estallido(ef, x, y, { color: '#8a6339', cantidad: 14, fuerza: 1.3 * fuerza, forma: 'terron' });
  estallido(ef, x, y, { color: '#5e4123', cantidad: 8, fuerza: 0.9 * fuerza, forma: 'terron' });
  estallido(ef, x, y, { color: '#d9c7a0aa', cantidad: 16, fuerza: 0.55 * fuerza });
  hojas(ef, x, y, 6, 0.8 * fuerza);
}

function hojas(ef, x, y, cantidad, fuerza) {
  for (const color of HOJAS) estallido(ef, x, y, { color, cantidad: Math.ceil(cantidad / HOJAS.length), fuerza, forma: 'hoja' });
}

const REACCIONES = Object.freeze({
  [EVENTO.TAJO]: (ef, ev) => {
    if (!ev.acierto) estallido(ef, ev.x + ev.dir.x * 0.65, ev.y + ev.dir.y * 0.65, { color: '#c9ff84', cantidad: 4, fuerza: 0.3 });
  },
  [EVENTO.DISPARO]: (ef, ev) => estallido(ef, ev.x, ev.y, { color: COLOR_HECHIZO[ev.hechizo]?.chispa ?? '#94ff61', cantidad: 8, fuerza: 0.5 }),
  [EVENTO.EXPLOSION]: explosionHechizo,
  [EVENTO.RAYO]: (ef, ev) => { // salta de enemigo en enemigo, con chispas en cada uno
    rayo(ef, ev.puntos);
    for (const p of ev.puntos.slice(1)) estallido(ef, p.x, p.y, { color: '#fff6a8', cantidad: 8, fuerza: 0.7 });
    destellar(ef, '#cfe9ff', 0.12);
  },
  [EVENTO.PORTAL]: (ef, ev) => { // se abre: aros morados que se expanden y chispas
    onda(ef, ev.x, ev.y, { color: '#c9a2ff', radio: ev.alcance * 2, duracion: 0.6 });
    estallido(ef, ev.x, ev.y, { color: '#f3d9ff', cantidad: 18, fuerza: 1 });
    sacudir(ef, 4);
  },
  [EVENTO.DESHIELO]: (ef, ev) => { // el cristal salta en esquirlas
    estallido(ef, ev.x, ev.y, { color: '#e9fbff', cantidad: 16, fuerza: 1.3, forma: 'esquirla' });
    estallido(ef, ev.x, ev.y, { color: '#8fd6f5', cantidad: 10, fuerza: 0.9, forma: 'esquirla' });
    onda(ef, ev.x, ev.y, { color: '#d6f4ff', radio: 1.4, duracion: 0.3 });
    sacudir(ef, 3);
  },
  [EVENTO.GOLPE]: (ef, ev) => {
    estallido(ef, ev.x, ev.y, { color: ev.jefe ? '#ffd37b' : '#fbd77e', cantidad: 9, fuerza: 0.55 });
    hojas(ef, ev.x, ev.y, ev.fuente === 'espada' ? 8 : 4, ev.fuente === 'espada' ? 0.9 : 0.5);
    if (ev.fuente === 'espada' && ev.desde) {
      const dx = ev.x - ev.desde.x, dy = ev.y - ev.desde.y;
      cortar(ef, ev.x, ev.y, Math.atan2((dx + dy) / 2, dx - dy) + Math.PI / 2 + 0.5);
    }
    const brillo = animacionDe('efectos', 'estallido'); // la bola de hojas estalla al golpear
    if (ev.fuente === 'magia' && brillo && !ev.hechizo) animar(ef, ev.x, ev.y, 'estallido', { alto: 52, duracion: brillo.sprites.length / brillo.fps });
    numeroFlotante(ef, ev.x, ev.y, '-' + ev.dano, ev.dano > 1 ? '#9ff6ff' : '#fff3b0');
    sacudir(ef, ev.jefe ? 4 : 3);
  },
  [EVENTO.ENEMIGO_DERROTADO]: (ef, ev) => {
    const derrota = animacionDe(ASPECTO_ENEMIGOS[ev.enemigo]?.anim, 'derrota');
    if (derrota) despedir(ef, ev.x, ev.y, ev.enemigo, derrota.sprites.length / derrota.fps);
    estallido(ef, ev.x, ev.y, { color: '#ffdc7b', cantidad: 24, fuerza: 1.1 });
    hojas(ef, ev.x, ev.y, 15, 1.2);
    onda(ef, ev.x, ev.y, { color: '#fff1a8', radio: 2.2 });
    sacudir(ef, ev.jefe ? 14 : 6);
  },
  [EVENTO.CURACION]: (ef, ev) => numeroFlotante(ef, ev.x, ev.y, '+' + ev.cantidad + '♥', '#ff8f8f'),
  [EVENTO.JUGADOR_HERIDO]: (ef, ev) => {
    estallido(ef, ev.x, ev.y, { color: '#ff7777', cantidad: 14, fuerza: 0.75 });
    numeroFlotante(ef, ev.x, ev.y, '-' + ev.dano, '#ff6b6b');
    sacudir(ef, 8);
    destellar(ef, '#ff3b3b', 0.3);
  },
  [EVENTO.GOLPE_JEFE]: (ef, ev) => {
    estallido(ef, ev.x, ev.y, { color: '#ffc96d', cantidad: 25, fuerza: 1.3 });
    onda(ef, ev.x, ev.y, { color: '#ffc96d', radio: 3.6, duracion: 0.5 });
    sacudir(ef, 10);
  },
  [EVENTO.ESQUIVA]: (ef, ev) => estallido(ef, ev.x, ev.y, { color: '#e3f9a6', cantidad: 10, fuerza: 0.5 }),
  [EVENTO.RUNA]: (ef, ev) => {
    estallido(ef, ev.x, ev.y, { color: '#c0ff6d', cantidad: 22, fuerza: 1.2 });
    onda(ef, ev.x, ev.y, { color: '#c0ff6d', radio: 2.4, duracion: 0.6 });
  },
  [EVENTO.PUERTA_ABIERTA]: (ef, ev) => {
    estallido(ef, ev.x, ev.y, { color: '#e9ff8a', cantidad: 30, fuerza: 1.3 });
    sacudir(ef, 5);
  },
  [EVENTO.COFRE]: (ef, ev) => {
    estallido(ef, ev.x, ev.y, { color: '#ffdf74', cantidad: 28, fuerza: 1.3 });
    numeroFlotante(ef, ev.x, ev.y, '+♥ +✦', '#ffe27a');
  },
  [EVENTO.FASE_JEFE]: (ef, ev) => {
    estallido(ef, ev.x, ev.y, { color: '#ecff76', cantidad: 28, fuerza: 1.4 });
    onda(ef, ev.x, ev.y, { color: '#ecff76', radio: 4, duracion: 0.7 });
    sacudir(ef, 7);
    destellar(ef, '#ecff76', 0.35);
  },
  [EVENTO.VICTORIA]: ef => destellar(ef, '#fff2b0', 0.8),
  [EVENTO.REBOTE]: (ef, ev) => {
    estallido(ef, ev.x, ev.y, { color: '#e8f4ff', cantidad: 6, fuerza: 0.6 });
    numeroFlotante(ef, ev.x, ev.y, '¡Clinc!', '#cfe8ff');
  },
  [EVENTO.EMBESTIDA]: (ef, ev) => estallido(ef, ev.x, ev.y, { color: '#d9c7a0', cantidad: 10, fuerza: 0.8 }),
  [EVENTO.DIVISION]: (ef, ev) => {
    estallido(ef, ev.x, ev.y, { color: '#9fe063', cantidad: 16, fuerza: 0.9 });
    onda(ef, ev.x, ev.y, { color: '#9fe063', radio: 1.2, duracion: 0.35 });
  },
  [EVENTO.ONDA]: (ef, ev) => {
    onda(ef, ev.x, ev.y, { color: '#e9d9a8', radio: ev.radio * 2, duracion: 0.45 });
    tierra(ef, ev.x, ev.y, ev.jefe ? 1.4 : 1.1);
    sacudir(ef, ev.jefe ? 12 : 9);
  },
  [EVENTO.EMERGE]: (ef, ev) => {
    hojas(ef, ev.x, ev.y, 12, 1);
    estallido(ef, ev.x, ev.y, { color: '#8a6a3a', cantidad: 8, fuerza: 0.7 });
  },
  [EVENTO.INTANGIBLE]: (ef, ev) => estallido(ef, ev.x, ev.y, { color: '#9fdcff', cantidad: 10, fuerza: 0.5 }),
  [EVENTO.PROYECTIL]: (ef, ev) => estallido(ef, ev.x, ev.y, { color: ev.clase === 'esporas' ? '#c58ae8' : ev.clase === 'fuego' ? '#ffb03a' : '#9fdcff', cantidad: 5, fuerza: 0.4 }),
  [EVENTO.RALENTIZADO]: (ef, ev) => {
    estallido(ef, ev.x, ev.y, { color: '#c58ae8', cantidad: 12, fuerza: 0.6 });
    numeroFlotante(ef, ev.x, ev.y, 'Lento', '#e3b8ff');
  },
  [EVENTO.LLAMARADA]: (ef, ev) => {
    estallido(ef, ev.x + ev.dir.x, ev.y + ev.dir.y, { color: '#ffb03a', cantidad: 14, fuerza: 0.9 });
    sacudir(ef, 3);
  },
  [EVENTO.ABEJA]: (ef, ev) => estallido(ef, ev.x, ev.y, { color: '#ffd23a', cantidad: 6, fuerza: 0.4 }),
  [EVENTO.PILARES]: ef => sacudir(ef, 4),
  [EVENTO.CAMBIO_ZONA]: ef => fundir(ef, 0.55),
  [EVENTO.ENCARGO]: (ef, ev) => {
    if (ev.pagina > 0) return; // pasar página en la charla no celebra otra vez
    if (ev.id === 'tormenta' && ev.paso === 'listo') return rayoDelCielo(ef, ev);
    if (ev.paso === 'inicio') return estallido(ef, ev.x, ev.y, { color: '#ffd23a', cantidad: 8, fuerza: 0.5 });
    if (ev.paso === 'pendiente') return;
    estallido(ef, ev.x, ev.y, { color: '#ffe27a', cantidad: 26, fuerza: 1.2 });
    hojas(ef, ev.x, ev.y, 12, 1);
    destellar(ef, '#fff2b0', 0.4);
  },
  [EVENTO.NUEVA_MAGIA]: nuevaMagia,
  [EVENTO.HABLAR]: (ef, ev) => estallido(ef, ev.x, ev.y, { color: '#ffe9a8', cantidad: 5, fuerza: 0.3 }),
  [EVENTO.LOSA]: (ef, ev) => {
    if (ev.activa) estallido(ef, ev.x, ev.y, { color: '#fff2a0', cantidad: 8, fuerza: 0.4 });
  },
  [EVENTO.PALANCA]: (ef, ev) => estallido(ef, ev.x, ev.y, { color: ev.activa ? '#b6ff6a' : '#d9c7a0', cantidad: 8, fuerza: 0.5 }),
  [EVENTO.REJA]: (ef, ev) => {
    estallido(ef, ev.x, ev.y, { color: '#d9c7a0aa', cantidad: 14, fuerza: 0.6 });
    sacudir(ef, ev.abierta ? 3 : 5);
  },
  [EVENTO.AGARRE]: (ef, ev) => {
    if (ev.agarrado) estallido(ef, ev.x, ev.y, { color: '#e3f9a6', cantidad: 6, fuerza: 0.3 });
  },
  [EVENTO.EMPUJE]: (ef, ev) => estallido(ef, ev.x, ev.y, { color: '#d9c7a0aa', cantidad: 10, fuerza: 0.5 }),
  [EVENTO.APARECE]: (ef, ev) => {
    estallido(ef, ev.x, ev.y, { color: '#ffdf74', cantidad: 26, fuerza: 1.1 });
    onda(ef, ev.x, ev.y, { color: '#ffdf74', radio: 1.8, duracion: 0.5 });
  },
  [EVENTO.PREMIO]: (ef, ev) => {
    estallido(ef, ev.x, ev.y, { color: '#ffdf74', cantidad: ev.premio === 'monedas' && ev.cantidad === 1 ? 6 : 24, fuerza: 0.9 });
    numeroFlotante(ef, ev.x, ev.y, PREMIO_TEXTO[ev.premio]?.(ev.cantidad) ?? '+', '#ffe27a');
  },
  [EVENTO.TRAMPA]: (ef, ev) => {
    if (ev.paso === 'cierra') return (sacudir(ef, 7), destellar(ef, '#ff5a3b', 0.3));
    destellar(ef, '#fff2b0', 0.4);
  },
  [EVENTO.HIERBA]: (ef, ev) => hojas(ef, ev.x, ev.y, 14, 0.9),
  [EVENTO.ESTATUA]: (ef, ev) => estallido(ef, ev.x, ev.y, { color: ev.activa ? '#c0ff6d' : '#d9c7a0aa', cantidad: ev.activa ? 14 : 6, fuerza: 0.5 }),
  [EVENTO.HUNDIDO]: (ef, ev) => {
    estallido(ef, ev.x, ev.y, { color: '#9fdcff', cantidad: 26, fuerza: 1.1 });
    onda(ef, ev.x, ev.y, { color: '#9fdcff', radio: 1.8, duracion: 0.5 });
    sacudir(ef, 4);
  },
  [EVENTO.SECUENCIA]: (ef, ev) => {
    if (ev.paso === 'mal') return estallido(ef, ev.x, ev.y, { color: '#ff8a7a', cantidad: 10, fuerza: 0.5 });
    onda(ef, ev.x, ev.y, { color: '#c0ff6d', radio: 2.6, duracion: 0.6 });
    destellar(ef, '#e9ff8a', 0.3);
  },
  [EVENTO.REFUERZOS]: (ef, ev) => {
    onda(ef, ev.x, ev.y, { color: '#9fe063', radio: 3, duracion: 0.6 });
    sacudir(ef, 6);
  },
});

export function reaccionarVisual(efectos, evento) {
  REACCIONES[evento.tipo]?.(efectos, evento);
}
