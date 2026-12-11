/*
SUME DOCBLOCK

Nombre: datos/zonas/bosque
Tipo: Lógica

Entradas:
- Ninguna.

Acciones:
- Describe la zona «Bosque del Eco» (la zona original del prototipo): río
  con vado, muro con la puerta de las runas, patio del templo con el
  Guardián, sus enemigos, runas, cofre y adornos. Salida al oeste hacia
  el Sendero del Bosque.

Salidas:
- BOSQUE: definición de zona (ver logica/datos/zonas/indice.js).
*/

export const BOSQUE = Object.freeze({
  id: 'bosque',
  nombre: 'Bosque del Eco',
  // Leyenda en logica/datos/mundo.js (LEYENDA).
  mapa: Object.freeze([
    'TTTTTTTTTTTTTTTTTTT',
    'T............=====T',
    'T.TT....~..T#=====T',
    'T..T....~...#===T=T',
    'T...,...~...#=====T',
    'T...,...~...#=====T',
    'T.::,...~...#=====T',
    ',,,,,,,,H,,,G=====T',
    'T.......~.,.#=====T',
    'T..:....~.,.#=====T',
    'T..::...~.,.#=====T',
    'T..T....~...#===T=T',
    'T.TT.::.~..T#=====T',
    'T............=====T',
    'TTTTTTTTTTTTTTTTTTT',
  ]),
  inicio: Object.freeze({ x: 4, y: 7 }),
  limiteMenores: 12, // los enemigos menores no entran en el patio del templo
  salidas: Object.freeze([
    { zona: 'sendero', desde: [-1, 6.5], hasta: [0.35, 7.5], llegada: { x: 33.6, y: 10 } },
  ]),
  enemigos: Object.freeze([
    { tipo: 'tomato', x: 6, y: 5 },
    { tipo: 'slime', x: 5, y: 11 },
    { tipo: 'zarzal', x: 6.3, y: 2.8 },
    { tipo: 'mushroom', x: 10, y: 4 },
    { tipo: 'golem', x: 10, y: 9 },
    { tipo: 'cebolla', x: 9.5, y: 2.6 },
    { tipo: 'pimiento', x: 10.8, y: 6.4 },
    { tipo: 'pimientoMorado', x: 11, y: 3.6 }, // el pimiento fuerte: dos bolas de fuego seguidas (propietario, 2026-10-17)
    { tipo: 'espina', x: 9.7, y: 10.2 },
    { tipo: 'espina', x: 2.2, y: 4.4 }, // escondida bajo los árboles de la entrada: sale rodando por sorpresa (propietario, 2026-10-17)
    { tipo: 'colmena', x: 10.2, y: 11.9 },
    { tipo: 'boss', x: 15, y: 7 },
  ]),
  runas: Object.freeze([{ x: 4, y: 4 }, { x: 10, y: 11 }]),
  cofre: Object.freeze({ x: 5.4, y: 3.35 }),
  vecinos: Object.freeze([]),
  adornos: Object.freeze([
    { tipo: 'cottage', x: 2.05, y: 7.75 },
    { tipo: 'sign', x: 4.6, y: 8.4 },
    { tipo: 'lamp', x: 6.85, y: 7.1 },
    { tipo: 'lamp', x: 8.95, y: 6.95 },
    { tipo: 'obelisk', x: 13.4, y: 3.7 },
    { tipo: 'obelisk', x: 14.8, y: 10.15 },
    { tipo: 'shrine', x: 16, y: 7 },
    { tipo: 'mushrooms', x: 5.8, y: 10.9 },
    { tipo: 'mushrooms', x: 9.75, y: 2.4 },
    { tipo: 'huerto', x: 3.4, y: 9.7 },
    { tipo: 'huertoZanahoria', x: 5.6, y: 12.4 },
    { tipo: 'barril', x: 3.1, y: 6.2 },
    { tipo: 'caja', x: 3.4, y: 6.7, voltear: true },
    { tipo: 'arbusto', x: 6.7, y: 2.3 },
    { tipo: 'flores', x: 7.1, y: 9.9 },
    { tipo: 'flores', x: 4.4, y: 2.4, voltear: true },
    { tipo: 'planta', x: 7.2, y: 12.5 },
    { tipo: 'tocon', x: 9.6, y: 12.5 },
    { tipo: 'rocas', x: 10.9, y: 6.1 },
    { tipo: 'pilarRoto', x: 13.6, y: 5.6 },
    { tipo: 'escombros', x: 15.4, y: 9.4 },
    { tipo: 'escombros', x: 13.8, y: 12.2, voltear: true },
  ]),
});
