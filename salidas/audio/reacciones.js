/*
SUME DOCBLOCK

Nombre: reacciones (sonoras)
Tipo: Salida

Entradas:
- El sonido (sonido.js) y un evento de la lógica.

Acciones:
- Traduce cada evento a su nota con la tabla SONIDOS. Las magias del mago
  suenan distinto al lanzarse y al explotar (tabla SONIDOS_HECHIZO).
- Pasar página en una charla suena flojito; aprender una magia, a acorde.
- Si hay grabación de ElevenLabs para el evento (grabacionDe), suena esa;
  si aún no ha llegado, la nota sintetizada de siempre.

Salidas:
- reaccionarSonido(sonido, evento, grabaciones?): void; grabacionDe(evento): { nombre, volumen } | null.
*/

import { EVENTO } from '../../contratos/eventos.js';

const nota = (frecuencia, duracion, onda, volumen) => ({ frecuencia, duracion, onda, volumen });

const SONIDOS = Object.freeze({
  [EVENTO.TAJO]: nota(600, 0.13, 'sawtooth', 0.035),
  [EVENTO.DISPARO]: nota(950, 0.17, 'triangle', 0.06),
  [EVENTO.GOLPE]: nota(160, 0.11, 'square', 0.035),
  [EVENTO.ENEMIGO_DERROTADO]: nota(330, 0.24, 'triangle', 0.07),
  [EVENTO.JUGADOR_HERIDO]: nota(115, 0.3, 'sawtooth', 0.055),
  [EVENTO.GOLPE_JEFE]: nota(80, 0.35, 'square', 0.06),
  [EVENTO.ESQUIVA]: nota(540, 0.07, 'triangle', 0.035),
  [EVENTO.RUNA]: nota(780, 0.4, 'sine', 0.1),
  [EVENTO.PUERTA_ABIERTA]: nota(470, 0.7, 'triangle', 0.07),
  [EVENTO.COFRE]: nota(920, 0.3, 'triangle', 0.055),
  [EVENTO.CURACION]: nota(1200, 0.12, 'sine', 0.04),
  [EVENTO.FASE_JEFE]: nota(140, 0.5, 'sawtooth', 0.06),
  [EVENTO.VICTORIA]: nota(660, 0.6, 'triangle', 0.07),
  [EVENTO.REBOTE]: nota(1400, 0.08, 'square', 0.03),
  [EVENTO.EMBESTIDA]: nota(220, 0.25, 'sawtooth', 0.04),
  [EVENTO.DIVISION]: nota(520, 0.15, 'sine', 0.05),
  [EVENTO.ONDA]: nota(70, 0.4, 'square', 0.07),
  [EVENTO.EMERGE]: nota(180, 0.2, 'sawtooth', 0.05),
  [EVENTO.INTANGIBLE]: nota(880, 0.3, 'sine', 0.03),
  [EVENTO.PROYECTIL]: nota(420, 0.12, 'triangle', 0.03),
  [EVENTO.RALENTIZADO]: nota(260, 0.3, 'sine', 0.05),
  [EVENTO.LLAMARADA]: nota(150, 0.45, 'sawtooth', 0.05),
  [EVENTO.ABEJA]: nota(700, 0.1, 'square', 0.02),
  [EVENTO.PILARES]: nota(110, 0.5, 'square', 0.05),
  [EVENTO.HECHIZO]: nota(1050, 0.08, 'sine', 0.04),
  [EVENTO.DESHIELO]: nota(2300, 0.16, 'square', 0.03), // cristal que se rompe
  [EVENTO.RAYO]: nota(1200, 0.18, 'sawtooth', 0.04),
  [EVENTO.PORTAL]: nota(260, 0.8, 'sine', 0.06),
  [EVENTO.REFUERZOS]: nota(160, 0.5, 'triangle', 0.06),
  [EVENTO.CAMBIO_ZONA]: nota(520, 0.35, 'sine', 0.05),
  [EVENTO.HABLAR]: nota(760, 0.08, 'triangle', 0.03),
  [EVENTO.ENCARGO]: nota(990, 0.35, 'triangle', 0.06),
  [EVENTO.LOSA]: nota(300, 0.12, 'square', 0.035),
  [EVENTO.PALANCA]: nota(420, 0.1, 'square', 0.04),
  [EVENTO.REJA]: nota(130, 0.45, 'sawtooth', 0.05),
  [EVENTO.EMPUJE]: nota(90, 0.3, 'triangle', 0.06),
  [EVENTO.AGARRE]: nota(360, 0.08, 'square', 0.035),
  [EVENTO.APARECE]: nota(1050, 0.4, 'sine', 0.06),
  [EVENTO.PREMIO]: nota(1320, 0.18, 'triangle', 0.05),
  [EVENTO.SIN_LLAVE]: nota(200, 0.15, 'square', 0.04),
  [EVENTO.TRAMPA]: nota(150, 0.5, 'sawtooth', 0.06),
  [EVENTO.HIERBA]: nota(700, 0.06, 'sawtooth', 0.02),
  [EVENTO.SECUENCIA]: nota(880, 0.35, 'sine', 0.06),
  [EVENTO.TABLILLA]: nota(520, 0.2, 'sine', 0.04),
  [EVENTO.ESTATUA]: nota(240, 0.18, 'triangle', 0.05),
  [EVENTO.HUNDIDO]: nota(110, 0.5, 'sine', 0.07),
});

/** Magias del mago: [al lanzarla, al explotar (varias notas a la vez)]. */
const SONIDOS_HECHIZO = Object.freeze({
  fuego: [nota(420, 0.22, 'sawtooth', 0.04), [nota(140, 0.45, 'sawtooth', 0.06), nota(70, 0.55, 'square', 0.05)]],
  hielo: [nota(1500, 0.18, 'triangle', 0.04), [nota(1800, 0.3, 'sine', 0.05), nota(2600, 0.4, 'triangle', 0.03)]],
  enredadera: [nota(600, 0.2, 'triangle', 0.04), [nota(260, 0.35, 'triangle', 0.06), nota(180, 0.45, 'sawtooth', 0.03)]],
  rayo: [nota(1800, 0.12, 'sawtooth', 0.035), [nota(220, 0.3, 'sawtooth', 0.06), nota(1600, 0.2, 'square', 0.03)]],
  invocacion: [nota(500, 0.3, 'sine', 0.05), [nota(90, 0.6, 'sine', 0.08), nota(330, 0.5, 'triangle', 0.05)]],
});

/** Cómo suena cada enemigo al caer, por familia (los demás: enemigo-derrotado). */
function caida(enemigo) {
  const t = String(enemigo);
  if (t.startsWith('slime')) return 'derrotado-slime';
  if (t === 'golem') return 'derrotado-piedra';
  if (['zarzal', 'espina', 'mushroom', 'colmena'].includes(t)) return 'derrotado-planta';
  if (t === 'abeja') return 'derrotado-abeja';
  if (t === 'cebolla') return 'derrotado-fantasma';
  return 'enemigo-derrotado';
}

/** Qué grabación de ElevenLabs le toca a un evento (assets/audio/indice.json), o null. */
export function grabacionDe(evento) {
  const g = (nombre, volumen = 1) => ({ nombre, volumen });
  switch (evento.tipo) {
    case EVENTO.DISPARO: return evento.hechizo ? g(`${evento.hechizo}-lanza`, 0.8) : null;
    case EVENTO.EXPLOSION: return evento.hechizo ? g(`${evento.hechizo}-explota`, evento.hechizo === 'hielo' ? 2 : 1) : null; // el hielo salió flojito
    case EVENTO.TAJO: return evento.arma === 'baston' ? g('baston', 1.4) : g('espada', 0.7);
    case EVENTO.GOLPE: return evento.fuente === 'magia' ? null : g('golpe', 1.8); // la magia ya suena al explotar
    // Ataques y voces de los enemigos.
    case EVENTO.PREAVISO: return g(String(evento.enemigo).startsWith('slime') ? 'slime-ataca' : 'enemigo-ataca', 0.7);
    case EVENTO.DIVISION: return g('slime-se-parte', 1.6);
    case EVENTO.EMBESTIDA: return g('embestida', 0.8);
    case EVENTO.PROYECTIL: return evento.clase === 'espiritu' ? g('espiritu', 0.7) : evento.clase === 'fuego' ? g('llamarada', 0.6) : g('esporas', 0.8);
    case EVENTO.ONDA: return g('golem-golpe-suelo', evento.jefe ? 1.2 : 1);
    case EVENTO.EMERGE: return g('zarzal-emerge', 3); // los que salieron flojitos van más altos
    case EVENTO.INTANGIBLE: return g('fantasma', 0.8);
    case EVENTO.LLAMARADA: return g('llamarada');
    case EVENTO.ABEJA: return g('abeja', 0.6);
    case EVENTO.REBOTE: return g('rebote', 2.5);
    case EVENTO.DESHIELO: return g('hielo-se-rompe', 0.8);
    case EVENTO.FASE_JEFE: return g('jefe-ruge');
    case EVENTO.GOLPE_JEFE: return g('golpe-jefe');
    case EVENTO.PILARES: return g('pilares', 3);
    case EVENTO.REFUERZOS: return g('refuerzos');
    case EVENTO.JUGADOR_DERROTADO: return g('derrota');
    // Mundo y puzles.
    case EVENTO.RUNA: return g('runa');
    case EVENTO.PUERTA_ABIERTA: return g('puerta-piedra');
    case EVENTO.PALANCA: return g('palanca', 2);
    case EVENTO.LOSA: return evento.activa ? g('losa', 3) : null;
    case EVENTO.REJA: return g('reja', 0.8);
    case EVENTO.EMPUJE: return g('empuje', 0.8);
    case EVENTO.TRAMPA: return evento.paso === 'cierra' ? g('trampa') : g('mision-cumplida', 0.8);
    case EVENTO.HIERBA: return g('hierba', 1.5);
    case EVENTO.HABLAR: return g('charla-bip', 0.6);
    // Tercera tanda y arreglos con sonidos que ya había.
    case EVENTO.CURACION: return g('curacion', 2.5);
    case EVENTO.RALENTIZADO: return g('esporas-te-pegan');
    case EVENTO.CAMBIO_ZONA: return g('cambio-zona', 0.7);
    case EVENTO.HUNDIDO: return g('chapuzon');
    case EVENTO.SIN_LLAVE: return g('cerradura', 2.5);
    case EVENTO.TABLILLA: return g('tablilla', 3);
    case EVENTO.SIN_ENERGIA: return g('sin-energia', 0.8);
    case EVENTO.PUERTA_CERRADA: return g('puerta-cerrada');
    case EVENTO.RAYO: return g('rayo-explota', 0.6);
    case EVENTO.PORTAL: return g('runa', 1.2);
    case EVENTO.SECUENCIA: return evento.paso === 'bien' ? g('mision-cumplida', 0.8) : g('trampa', 0.6);
    case EVENTO.AGARRE: return g('losa', 2);
    case EVENTO.APARECE: return g('recoger');
    case EVENTO.ESTATUA: return g('empuje', 0.7);
    case EVENTO.HECHIZO: return g('charla-bip', 0.4);
    case EVENTO.ENEMIGO_DERROTADO: {
      if (evento.jefe) return g('jefe-derrotado');
      const nombre = caida(evento.enemigo);
      return g(nombre, nombre === 'derrotado-abeja' ? 1.6 : 0.8); // la abeja salió flojita
    }
    case EVENTO.JUGADOR_HERIDO: return g('herido');
    case EVENTO.ESQUIVA: return g('esquiva', 0.6);
    case EVENTO.NUEVA_MAGIA: return g('nueva-magia');
    case EVENTO.ENCARGO: return evento.pagina > 0 || evento.paso === 'inicio' || evento.paso === 'pendiente' ? g('charla-bip', 0.5) : g('mision-cumplida', 0.9);
    case EVENTO.COFRE: return g('cofre');
    case EVENTO.PREMIO: return g(String(evento.premio).startsWith('llave') ? 'llave' : evento.premio === 'monedas' ? 'monedas' : 'recoger');
    case EVENTO.VICTORIA: return g('victoria');
    default: return null;
  }
}

const PAGINA = nota(700, 0.05, 'sine', 0.025);
const NUEVA_MAGIA = [nota(523, 0.6, 'triangle', 0.05), nota(659, 0.6, 'triangle', 0.045), nota(784, 0.7, 'sine', 0.05), nota(1047, 0.8, 'sine', 0.035)];

export function reaccionarSonido(sonido, evento, grabaciones = null) {
  const grabada = grabaciones && grabacionDe(evento);
  if (grabada && grabaciones.tocar(grabada.nombre, grabada.volumen)) return;
  if (evento.tipo === EVENTO.ENCARGO && evento.pagina > 0) return sonido.tocar(PAGINA);
  if (evento.tipo === EVENTO.NUEVA_MAGIA) return NUEVA_MAGIA.forEach(n => sonido.tocar(n));
  const magia = SONIDOS_HECHIZO[evento.hechizo];
  if (magia && evento.tipo === EVENTO.DISPARO) return sonido.tocar(magia[0]);
  if (magia && evento.tipo === EVENTO.EXPLOSION) return magia[1].forEach(n => sonido.tocar(n));
  const n = SONIDOS[evento.tipo];
  if (n) sonido.tocar(n);
}
