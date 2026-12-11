/*
SUME DOCBLOCK

Nombre: datos/jugador
Tipo: Lógica

Entradas:
- Ninguna.

Acciones:
- Reúne en tablas los números del héroe: vida, energía, espada, magia y esquiva.
  Ajustar el juego = cambiar estos valores, no el código.
- Trajes: vestido de mago pega con el bastón y elige entre cinco magias
  (HECHIZOS) que explotan al chocar: fuego quema también a los de alrededor,
  hielo congela al enemigo, la enredadera atrapa a todos los cercanos, el
  rayo salta en cadena y electrocuta, y la invocación (cuesta 2) abre un
  portal que arrastra a los enemigos y explota al cerrarse.
  Congelado, atrapado o electrocutado, un enemigo no se mueve ni ataca (el jefe, la mitad de tiempo).

Salidas:
- JUGADOR, ESPADA, MAGIA, ESQUIVA, TRAJES, TRAJE_INICIAL, HECHIZOS, ORDEN_HECHIZOS (congelados).
*/

export const JUGADOR = Object.freeze({
  inicio: Object.freeze({ x: 4, y: 7 }),
  vida: 5,
  mana: 3,
  velocidad: 3,            // casillas por segundo
  radio: 0.23,             // radio de choque al andar
  regeneracion: 4.4,       // segundos por punto de energía
  invTrasGolpe: 0.92,
  ralentizado: 0.55,       // factor de velocidad con esporas
});

export const ESPADA = Object.freeze({
  recarga: 0.39,
  duracionTajo: 0.22,
  alcance: 1.63,
  alcanceCerca: 0.85,      // a esta distancia golpea aunque esté detrás
  conoMinimo: -0.32,       // producto escalar mínimo con la dirección
  dano: 1,
});

export const MAGIA = Object.freeze({
  coste: 1,
  recarga: 0.68,
  velocidad: 7,
  duracion: 1.05,
  altura: 0.4,
  dano: 2,
  radioImpacto: 0.72,
  radioChoque: 0.05,
  alcanceApuntado: 6,      // casillas: apunta sola a enemigos más cerca que esto
  conoApuntado: 0.2,       // producto escalar mínimo: solo enemigos de delante
  giro: 10,                // rad/s con que el disparo corrige el rumbo
});

export const ESQUIVA = Object.freeze({
  recarga: 1.7,
  duracion: 0.21,
  velocidad: 6.7,
  inv: 0.34,
  radio: 0.25,
});

export const TRAJES = Object.freeze(['mago']);
// Con qué traje empieza. null = sin traje: desde el 2026-11-22 el traje y las magias se ganan con las misiones del mago.
export const TRAJE_INICIAL = null;

export const HECHIZOS = Object.freeze({
  fuego: Object.freeze({ dano: 2, radio: 1.3, danoAlrededor: 1, arde: 0.9 }), // quema también a los de alrededor; arden (se ve) sin pararse
  hielo: Object.freeze({ dano: 2, radio: 1, congela: 2.4 }),          // segundos congelado
  enredadera: Object.freeze({ dano: 1, radio: 1.6, atrapa: 2.8 }),    // atrapa a todos los del radio
  // rayo: rápido; salta del tocado a los «saltos» más cercanos (hasta «alcanceSalto» casillas) y los electrocuta
  rayo: Object.freeze({ dano: 2, radio: 0.9, velocidad: 11, saltos: 2, alcanceSalto: 2.8, danoSalto: 1, electrocuta: 0.8 }),
  // invocación: abre un portal que arrastra a los de «alcance» hacia el centro y al cerrarse daña a los del «radio»
  // parón: micropausa (s) al estallar, para que se sienta demoledor
  invocacion: Object.freeze({ coste: 2, dano: 3, radio: 1.9, paron: 0.16, portal: Object.freeze({ duracion: 1.6, alcance: 2.8, fuerza: 2.4 }) }),
});

export const ORDEN_HECHIZOS = Object.freeze(Object.keys(HECHIZOS));
