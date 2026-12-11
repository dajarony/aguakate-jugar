/*
SUME DOCBLOCK

Nombre: datos/zonas/ring
Tipo: Lógica

Entradas:
- Ninguna.

Acciones:
- Describe el «Ring de animación»: una pradera cerrada por árboles donde el
  propietario prueba cada enemigo contra el aguacate antes de llevarlo a una
  zona del mundo. No tiene salidas ni enemigos propios: los pone
  logica/ring.js según ?ring=<tipos>. Ninguna zona tiene salida hacia aquí.

Salidas:
- RING: definición de zona (ver logica/datos/zonas/indice.js).
*/

export const RING = Object.freeze({
  id: 'ring',
  nombre: 'Ring de animación',
  mapa: Object.freeze([
    'TTTTTTTTTTTTTTTTTTTTTT',
    'TT..................TT',
    'T....................T',
    'T....................T',
    'T....................T',
    'T....................T',
    'T....................T',
    'T....................T',
    'T....................T',
    'T....................T',
    'T....................T',
    'T....................T',
    'TT..................TT',
    'TTTTTTTTTTTTTTTTTTTTTT',
  ]),
  inicio: Object.freeze({ x: 5, y: 7 }),
  salidas: Object.freeze([]),
  enemigos: Object.freeze([]),
  runas: Object.freeze([]),
  cofre: null,
  vecinos: Object.freeze([]),
  adornos: Object.freeze([]),
  // Dónde salen los enemigos del ring, en orden (lejos del aguacate).
  puestos: Object.freeze([
    Object.freeze({ x: 10.5, y: 7 }), Object.freeze({ x: 11, y: 4.5 }), Object.freeze({ x: 11, y: 9.5 }),
    Object.freeze({ x: 9.5, y: 3 }), Object.freeze({ x: 9.5, y: 11 }), Object.freeze({ x: 12.5, y: 7 }),
  ]),
});
