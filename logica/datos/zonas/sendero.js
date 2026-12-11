/*
SUME DOCBLOCK

Nombre: datos/zonas/sendero
Tipo: Lógica

Entradas:
- Ninguna.

Acciones:
- Describe el «Sendero del Bosque»: camino entre árboles con un arroyo que
  solo se cruza por el puente, troncos, setas y vallas. Primeros enemigos:
  tomates, slimes y zarzales escondidos. Salidas al oeste (Aldea) y al
  este (Bosque del Eco). Inspirado en docs/concept/zona-sendero.webp.

Salidas:
- SENDERO: definición de zona (ver logica/datos/zonas/indice.js).
*/

export const SENDERO = Object.freeze({
  id: 'sendero',
  nombre: 'Sendero del Bosque',
  mapa: Object.freeze([
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
    'TTTTTTT....TTTTTTTTTT~~...TTTTTTTTTT',
    'TTT.........TT.......~~........TTTTT',
    'TT..........T........~~..........TTT',
    'TT...T..............~~...T........TT',
    'TT..................~~............TT',
    'TT......,,,,,,,,,,,,HH,,,,........TT',
    'TT......,..........~~....,....T...TT',
    'TT..T...,..........~~....,........TT',
    'TT......,.........~~.....,........TT',
    ',,,,,,,,,.........~~.....,,,,,,,,,,,',
    'TT...............~~...T...........TT',
    'TT...T...........~~...............TT',
    'TT........T......~~....T....T.....TT',
    'TT...............~~...............TT',
    'TT...............~~...............TT',
    'TT................~~..............TT',
    'TTT...............~~~...........TTTT',
    'TTTTTT....TTTT.....~~~....TT.TTTTTTT',
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
  ]),
  inicio: Object.freeze({ x: 1.4, y: 10 }),
  salidas: Object.freeze([
    { zona: 'aldea', desde: [-1, 9.5], hasta: [0.35, 10.5], llegada: { x: 78.2, y: 31 } },
    { zona: 'bosque', desde: [34.9, 9.5], hasta: [37, 10.5], llegada: { x: 1, y: 7 } },
  ]),
  enemigos: Object.freeze([
    { tipo: 'tomato', x: 12, y: 4 },
    { tipo: 'slime', x: 11, y: 14 },
    { tipo: 'zarzal', x: 6.2, y: 4.4 },
    { tipo: 'tomato', x: 27, y: 14.2 },
    { tipo: 'slimeAzul', x: 30, y: 6 },
    { tipo: 'zarzal', x: 27.4, y: 8.2 },
    { tipo: 'tomato', x: 23, y: 16 },
    { tipo: 'slimeMorado', x: 19.5, y: 12 },
    { tipo: 'slimeRojo', x: 32, y: 12 },
  ]),
  runas: Object.freeze([]),
  cofre: null,
  vecinos: Object.freeze([]),
  adornos: Object.freeze([
    { tipo: 'sign', x: 3.4, y: 9.2 },
    { tipo: 'valla', x: 7.4, y: 5.4 },
    { tipo: 'valla', x: 13.6, y: 5.4 },
    { tipo: 'valla', x: 26.6, y: 9.4, voltear: true },
    { tipo: 'tronco', x: 14.4, y: 9.2, solido: 0.45 },
    { tipo: 'tronco', x: 29.6, y: 15.2, solido: 0.45, voltear: true },
    { tipo: 'arbusto', x: 6.2, y: 4.4 },
    { tipo: 'arbusto', x: 27.4, y: 8.2 },
    { tipo: 'arbusto', x: 11.2, y: 15.4 },
    { tipo: 'arbusto', x: 31.6, y: 3.4 },
    { tipo: 'mushrooms', x: 4.6, y: 13.4 },
    { tipo: 'mushrooms', x: 21.6, y: 3.2 },
    { tipo: 'mushrooms', x: 32, y: 14.6 },
    { tipo: 'rocas', x: 15.6, y: 2.6, solido: 0.4 },
    { tipo: 'rocas', x: 24.4, y: 11.6, solido: 0.4 },
    { tipo: 'flores', x: 9.4, y: 3.4 },
    { tipo: 'flores', x: 29.4, y: 11.6 },
    { tipo: 'flores', x: 5.6, y: 16.4 },
    { tipo: 'planta', x: 16.2, y: 13.4 },
    { tipo: 'planta', x: 22.6, y: 6.4 },
    { tipo: 'arbol', x: 9.4, y: 10.6, solido: 0.45 },
    { tipo: 'arbol', x: 30.6, y: 12.2, solido: 0.45 },
    { tipo: 'pino', x: 4.2, y: 7.2, solido: 0.4 },
    { tipo: 'pino', x: 33, y: 7.4, solido: 0.4 },
    { tipo: 'lamp', x: 19.2, y: 5.6, solido: 0.25 },
    { tipo: 'lamp', x: 22.2, y: 7.2, solido: 0.25 },
  ]),
});
