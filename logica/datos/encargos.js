/*
SUME DOCBLOCK

Nombre: datos/encargos
Tipo: Lógica

Entradas:
- Ninguna.

Acciones:
- Tabla de los encargos que dan los vecinos. Cada uno dice quién lo da, en
  qué zona, de qué tipo es (derrotar, recoger o llegar), lo que aparece al
  aceptarlo y el premio. Un encargo nuevo = una entrada aquí + sus textos en
  salidas/ui/textos.js.
- La cadena del mago (2026-11-22): seis misiones pequeñas que se piden en
  orden (requiere: la anterior hecha). La primera viste a Aguakate de mago y
  cada una de las demás le enseña una magia.
- Destino de «llegar»: una zona entera ('sendero') o un punto de una zona
  ({ zona, x, y, radio }). Si tiene premio, hay que volver a cobrarlo.
- guion: quién habla en cada página de la charla de un paso (un vecino o
  'aguakate'). Sin guion, el paso es una sola página del vecino que da el
  encargo. Los textos de cada página están en salidas/ui/textos.js.

Salidas:
- ENCARGOS, CADENA_MAGO, RADIO_RECOGER.
*/

const guion = pasos => Object.freeze(Object.fromEntries(Object.entries(pasos).map(([paso, quien]) => [paso, Object.freeze(quien)])));

export const ENCARGOS = Object.freeze({
  tomates: Object.freeze({
    vecino: 'jardinera', zona: 'aldea', tipo: 'derrotar',
    enemigos: Object.freeze([{ tipo: 'tomato', x: 28.3, y: 45 }, { tipo: 'tomato', x: 28.4, y: 49.8 }, { tipo: 'tomato', x: 32.8, y: 50.6 }]),
    premio: Object.freeze({ vida: true }),
  }),
  cana: Object.freeze({
    vecino: 'conejo', zona: 'aldea', tipo: 'recoger',
    objeto: Object.freeze({ tipo: 'cana', x: 5, y: 25.5 }),
    premio: Object.freeze({ mana: true }),
  }),
  ruta: Object.freeze({
    vecino: 'granjero', zona: 'aldea', tipo: 'llegar',
    destino: 'sendero',
    premio: null,
  }),

  // La cadena del mago: cada misión pide la anterior hecha.
  sombrero: Object.freeze({
    vecino: 'mago', zona: 'aldea', tipo: 'recoger',
    objeto: Object.freeze({ tipo: 'sombrero', x: 51.5, y: 20.5 }),
    premio: Object.freeze({ traje: 'mago' }),
    guion: guion({
      inicio: ['mago', 'mago', 'mago', 'aguakate', 'mago'],
      fin: ['mago', 'aguakate', 'mago'],
    }),
  }),
  chispa: Object.freeze({
    vecino: 'mago', zona: 'aldea', tipo: 'derrotar', requiere: 'sombrero',
    enemigos: Object.freeze([{ tipo: 'tomato', x: 55.5, y: 31.5 }, { tipo: 'tomato', x: 62.5, y: 31.5 }, { tipo: 'tomato', x: 60.5, y: 36.5 }]),
    premio: Object.freeze({ magia: 'fuego' }),
    guion: guion({
      inicio: ['mago', 'aguakate', 'mago', 'mago'],
      fin: ['mago', 'mago'],
    }),
  }),
  escarcha: Object.freeze({
    vecino: 'ajo-sabio', zona: 'sendero', tipo: 'recoger', requiere: 'chispa',
    objeto: Object.freeze({ tipo: 'cristal', x: 15.5, y: 13 }),
    premio: Object.freeze({ magia: 'hielo' }),
    guion: guion({
      inicio: ['ajo-sabio', 'ajo-sabio'],
      fin: ['aguakate', 'ajo-sabio', 'mago'],
    }),
  }),
  huerto: Object.freeze({
    vecino: 'hortelano', zona: 'aldea', tipo: 'derrotar', requiere: 'escarcha',
    enemigos: Object.freeze([{ tipo: 'zarzal', x: 24.5, y: 48.5 }, { tipo: 'zarzal', x: 31.5, y: 50.5 }, { tipo: 'zarzal', x: 26.5, y: 53.5 }]),
    premio: Object.freeze({ magia: 'enredadera' }),
    guion: guion({
      inicio: ['hortelano', 'aguakate', 'hortelano'],
      fin: ['hortelano', 'mago'],
    }),
  }),
  tormenta: Object.freeze({
    vecino: 'exploradora', zona: 'sendero', tipo: 'llegar', requiere: 'huerto',
    destino: Object.freeze({ zona: 'sendero', x: 24.5, y: 2.5, radio: 1.6 }),
    premio: Object.freeze({ magia: 'rayo' }),
    guion: guion({
      inicio: ['exploradora', 'aguakate', 'exploradora'],
      fin: ['aguakate', 'exploradora', 'mago'],
    }),
  }),
  circulo: Object.freeze({
    vecino: 'mago', zona: 'sendero', tipo: 'derrotar', requiere: 'tormenta',
    enemigos: Object.freeze([{ tipo: 'golem', x: 30, y: 3.5 }]),
    premio: Object.freeze({ magia: 'invocacion' }),
    guion: guion({
      inicio: ['mago', 'aguakate', 'mago'],
      fin: ['mago', 'aguakate', 'mago'],
    }),
  }),
});

/** Las misiones del mago, en orden. */
export const CADENA_MAGO = Object.freeze(['sombrero', 'chispa', 'escarcha', 'huerto', 'tormenta', 'circulo']);

export const RADIO_RECOGER = 0.8;
