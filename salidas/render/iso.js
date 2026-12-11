/*
SUME DOCBLOCK

Nombre: iso
Tipo: Salida

Entradas:
- Coordenadas de mundo (x, y en casillas; z en alturas).

Acciones:
- Proyección isométrica del mundo a píxeles de la escena.

Salidas:
- CASILLA { ancho, alto, altura }, iso(x, y, z) y desiso(px, py).
*/

export const CASILLA = Object.freeze({ ancho: 82, alto: 42, altura: 46 });

export function iso(x, y, z = 0) {
  return {
    x: (x - y) * CASILLA.ancho / 2,
    y: (x + y) * CASILLA.alto / 2 - z * CASILLA.altura,
  };
}

/** Inversa en el plano del suelo (z = 0); admite medias casillas. */
export function desiso(px, py) {
  const diagonalX = px / (CASILLA.ancho / 2);
  const diagonalY = py / (CASILLA.alto / 2);
  return { x: (diagonalX + diagonalY) / 2, y: (diagonalY - diagonalX) / 2 };
}
