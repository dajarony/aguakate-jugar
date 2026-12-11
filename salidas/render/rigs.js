/*
SUME DOCBLOCK

Nombre: rigs
Tipo: Salida

Entradas:
- Ninguna.

Acciones:
- Tabla de rigs: para cada sprite que se anima por piezas, dónde están sus
  pies y sus brazos dentro del dibujo. Todo en fracciones del dibujo (0..1,
  sin voltear): una caja es [x0, y0, x1, y1]; el hombro es el punto [x, y]
  sobre el que gira el brazo. Medidas tomadas a ojo sobre cada lámina y
  comprobadas en build/marionetas.html (tools/laboratorio-marionetas.html).
- Un personaje nuevo = una entrada aquí. Sin entrada, se dibuja entero.

Salidas:
- RIGS.
*/

export const RIGS = Object.freeze({
  'aguacate/quieto': {
    pies: [[0.2, 0.84, 0.43, 0.985], [0.56, 0.84, 0.8, 0.985]],
    brazos: [{ caja: [0, 0.53, 0.14, 0.78], hombro: [0.13, 0.58] }, { caja: [0.86, 0.53, 1, 0.78], hombro: [0.87, 0.58] }],
  },
  'aguacate/correr': {
    pies: [[0.2, 0.76, 0.42, 0.94], [0.58, 0.8, 0.8, 0.985]],
    brazos: [{ caja: [0, 0.44, 0.18, 0.64], hombro: [0.17, 0.52] }, { caja: [0.85, 0.5, 1, 0.72], hombro: [0.86, 0.56] }],
  },
  'verduras/tomate-a': {
    pies: [[0.24, 0.78, 0.46, 0.96], [0.56, 0.78, 0.8, 0.96]],
    brazos: [{ caja: [0, 0.38, 0.15, 0.6], hombro: [0.14, 0.5] }, { caja: [0.87, 0.35, 1, 0.57], hombro: [0.88, 0.47] }],
  },
  'verduras/pepino-a': {
    pies: [[0.18, 0.86, 0.42, 0.995], [0.48, 0.86, 0.72, 0.995]],
    brazos: [{ caja: [0, 0.38, 0.2, 0.57], hombro: [0.18, 0.48] }, { caja: [0.78, 0.5, 1, 0.67], hombro: [0.8, 0.57] }],
  },
});
