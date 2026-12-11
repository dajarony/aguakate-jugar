/*
SUME DOCBLOCK

Nombre: datos/zonas/pruebas
Tipo: Lógica

Entradas:
- Ninguna.

Acciones:
- Describe la «Sala de mecanismos»: doce salas en tres filas (la de arriba
  de izquierda a derecha, la del medio de derecha a izquierda y la de abajo
  otra vez de izquierda a derecha) donde el propietario
  prueba los mecanismos de mazmorra antes de usarlos en el mundo. Como el
  ring, ninguna zona lleva aquí: se entra con ?zona=pruebas.
    1. Agarra el bloque (✋ a su lado), llévalo a la losa y suéltalo: se abre la reja.
    2. Mueve la palanca (✋ o espada) para abrir la reja; pisa las dos losas
       y aparece un cofre con monedas.
    3. Sala trampa: al entrar se cierra la reja de atrás y salen enemigos;
       vencidos, aparece un cofre con una llave pequeña.
    4. La cerradura se abre con la llave; el cofre del fondo da vida.
    5. Dos palancas: la reja se abre con una echada y la otra NO; ojo a los
       pinchos que suben y bajan.
    6. Acertijo: la tablilla dice en qué orden pisar las losas con símbolos.
    7. Carrera: la losa abre la reja solo unos segundos; hay pinchos en medio.
    8. Una palanca baja los pinchos que rodean el cofre de la llave grande,
       que abre la puerta grande de vuelta a la sala 1. Bajando, la fila de abajo:
    9. Estatuas: gíralas con ✋ hasta que las cuatro miren al centro.
   10. Agua: empuja un bloque al agua y te hará de puente.
   11. Troncos que se balancean entre espinas.
   12. Cofre final.
  La hierba se corta con la espada y a veces suelta corazones o monedas.

Salidas:
- PRUEBAS: definición de zona (ver logica/datos/zonas/indice.js) con su
  lista `mecanismos` (ver logica/mecanismos.js).
*/

const hierba = (x, y) => Object.freeze({ tipo: 'hierba', x, y });

export const PRUEBAS = Object.freeze({
  id: 'pruebas',
  tema: 'templo', // muros y mecanismos con las piezas del Templo de la Raíz
  nombre: 'Sala de mecanismos',
  mapa: Object.freeze([
    '#########################',
    '#.....#.....#=====#=====#',
    '#.....#.....#=====#=====#',
    '#.....#.....#=====#=====#',
    '#.....#.....#=====#=====#',
    '#.....=.....============#',
    '#.....#.....#=====#=====#',
    '#.....#.....#=====#=====#',
    '#.....#.....#=====#=====#',
    '#.....#.....#=====#=====#',
    '###=#################=###',
    '#=====#=====#=====#=====#',
    '#=====#=====#=====#=====#',
    '#=====#=====#=====#=====#',
    '#=====#=====#=====#=====#',
    '#=======================#',
    '#=====#=====#=====#=====#',
    '#=====#=====#=====#=====#',
    '#=====#=====#=====#=====#',
    '#=====#=====#=====#=====#',
    '###=#####################',
    '#=====#==~==#=====#=====#',
    '#=====#==~==#=====#=====#',
    '#=====#==~==#=====#=====#',
    '#=====#==~==#=====#=====#',
    '#========~==============#',
    '#=====#==~==#=====#=====#',
    '#=====#==~==#=====#=====#',
    '#=====#==~==#=====#=====#',
    '#=====#==~==#=====#=====#',
    '#########################',
  ]),
  inicio: Object.freeze({ x: 2, y: 8 }),
  salidas: Object.freeze([]),
  enemigos: Object.freeze([]),
  runas: Object.freeze([]),
  cofre: null,
  vecinos: Object.freeze([]),
  adornos: Object.freeze([]),
  mecanismos: Object.freeze([
    // Sala 1: el bloque.
    Object.freeze({ tipo: 'bloque', id: 'bloque1', x: 2, y: 3 }),
    Object.freeze({ tipo: 'losa', id: 'losa1', x: 4, y: 7 }),
    Object.freeze({ tipo: 'reja', id: 'reja1', x: 6, y: 5, eje: 'y', abre: Object.freeze(['losa1']) }),
    hierba(1, 1), hierba(5, 1), hierba(5, 9), hierba(1, 6),
    // Sala 2: la palanca y las dos losas.
    Object.freeze({ tipo: 'palanca', id: 'palanca2', x: 9, y: 1 }),
    Object.freeze({ tipo: 'reja', id: 'reja2', x: 12, y: 5, eje: 'y', abre: Object.freeze(['palanca2']) }),
    Object.freeze({ tipo: 'losa', id: 'losa2a', x: 8, y: 8, fija: true }),
    Object.freeze({ tipo: 'losa', id: 'losa2b', x: 10, y: 8, fija: true }),
    Object.freeze({ tipo: 'cofre', id: 'cofre2', x: 9, y: 9, aparece: Object.freeze(['losa2a', 'losa2b']), premio: 'monedas', cantidad: 5 }),
    hierba(7, 1), hierba(11, 1), hierba(7, 9), hierba(11, 9),
    // Sala 3: la trampa.
    Object.freeze({
      tipo: 'trampa', id: 'trampa3', desde: Object.freeze([14, 1]), hasta: Object.freeze([17, 9]),
      cierra: Object.freeze(['reja2']),
      enemigos: Object.freeze([Object.freeze({ tipo: 'slime', x: 16, y: 3 }), Object.freeze({ tipo: 'tomato', x: 16, y: 7 })]),
    }),
    Object.freeze({ tipo: 'cofre', id: 'cofre3', x: 15, y: 2, aparece: Object.freeze(['trampa3']), premio: 'llave' }),
    // Sala 4: la cerradura y el premio.
    Object.freeze({ tipo: 'reja', id: 'reja3', x: 18, y: 5, eje: 'y', llave: true }),
    Object.freeze({ tipo: 'cofre', id: 'cofre4', x: 22, y: 5, premio: 'corazon', cantidad: 5 }),
    hierba(19, 1), hierba(23, 1), hierba(19, 9), hierba(23, 9), hierba(21, 2), hierba(21, 8),
    // Sala 5: dos palancas (una empieza echada) y pinchos con ritmo.
    Object.freeze({ tipo: 'palanca', id: 'palanca5a', x: 19, y: 12 }),
    Object.freeze({ tipo: 'palanca', id: 'palanca5b', x: 23, y: 12, activa: true }),
    Object.freeze({ tipo: 'reja', id: 'reja5', x: 18, y: 15, eje: 'y', abre: Object.freeze(['palanca5a', '!palanca5b']) }),
    ...[20, 21, 22].map((x, i) => Object.freeze({ tipo: 'pinchos', x, y: 14, ritmo: 1.2, desfase: i * 0.4 })),
    // Sala 6: acertijo de orden.
    Object.freeze({ tipo: 'tablilla', x: 15, y: 11, simbolos: Object.freeze(['brote', 'hoja', 'olas', 'gota']) }),
    Object.freeze({ tipo: 'losa', id: 'l6hoja', x: 14, y: 13, simbolo: 'hoja' }),
    Object.freeze({ tipo: 'losa', id: 'l6gota', x: 16, y: 13, simbolo: 'gota' }),
    Object.freeze({ tipo: 'losa', id: 'l6brote', x: 14, y: 17, simbolo: 'brote' }),
    Object.freeze({ tipo: 'losa', id: 'l6olas', x: 16, y: 17, simbolo: 'olas' }),
    Object.freeze({ tipo: 'secuencia', id: 'acertijo6', losas: Object.freeze(['l6brote', 'l6hoja', 'l6olas', 'l6gota']) }),
    Object.freeze({ tipo: 'reja', id: 'reja6', x: 12, y: 15, eje: 'y', abre: Object.freeze(['acertijo6']) }),
    // Sala 7: carrera contra la losa con tiempo.
    Object.freeze({ tipo: 'losa', id: 'losa7', x: 10, y: 18, tiempo: 4 }),
    Object.freeze({ tipo: 'reja', id: 'reja7', x: 6, y: 15, eje: 'y', abre: Object.freeze(['losa7']) }),
    ...[13, 14, 15, 16, 17].map((y, i) => Object.freeze({ tipo: 'pinchos', x: 8, y, ritmo: 0.9, desfase: (i % 2) * 0.9 })),
    // Sala 8: pinchos que baja una palanca, la llave grande y la puerta grande.
    Object.freeze({ tipo: 'palanca', id: 'palanca8', x: 5, y: 12 }),
    ...[[2, 16], [3, 16], [4, 16], [2, 17], [4, 17], [2, 18], [3, 18], [4, 18]].map(([x, y]) =>
      Object.freeze({ tipo: 'pinchos', x, y, abre: Object.freeze(['palanca8']) })),
    Object.freeze({ tipo: 'cofre', id: 'cofre8', x: 3, y: 17, premio: 'llaveGrande' }),
    Object.freeze({ tipo: 'reja', id: 'puertaGrande', x: 3, y: 10, eje: 'x', llave: 'grande' }),
    // Sala 9: cuatro estatuas alrededor de (3, 24) que tienen que mirar al centro.
    Object.freeze({ tipo: 'estatua', id: 'est9a', x: 3, y: 22, mira: 0, objetivo: 1 }),
    Object.freeze({ tipo: 'estatua', id: 'est9b', x: 5, y: 24, mira: 3, objetivo: 2 }),
    Object.freeze({ tipo: 'estatua', id: 'est9c', x: 3, y: 26, mira: 1, objetivo: 3 }),
    Object.freeze({ tipo: 'estatua', id: 'est9d', x: 1, y: 24, mira: 2, objetivo: 0 }),
    Object.freeze({ tipo: 'reja', id: 'reja9', x: 6, y: 25, eje: 'y', abre: Object.freeze(['est9a', 'est9b', 'est9c', 'est9d']) }),
    // Sala 10: el río de en medio solo se cruza con un bloque hundido.
    Object.freeze({ tipo: 'bloque', id: 'bloque10a', x: 8, y: 23 }),
    Object.freeze({ tipo: 'bloque', id: 'bloque10b', x: 8, y: 27 }),
    // Sala 11: troncos que se balancean entre dos filas de espinas.
    ...[13, 14, 15, 16, 17].flatMap(x => [23, 27].map(y => Object.freeze({ tipo: 'pinchos', x, y }))),
    Object.freeze({ tipo: 'tronco', x: 14, y: 25, eje: 'y', amplitud: 1.3, periodo: 2.2 }),
    Object.freeze({ tipo: 'tronco', x: 16, y: 25, eje: 'y', amplitud: 1.3, periodo: 2.2, desfase: 1.1 }),
    // Sala 12: premio.
    Object.freeze({ tipo: 'cofre', id: 'cofre12', x: 21, y: 25, premio: 'monedas', cantidad: 20 }),
  ]),
});
