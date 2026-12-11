/*
SUME DOCBLOCK

Nombre: util
Tipo: Lógica

Entradas:
- Números y puntos { x, y }.

Acciones:
- Utilidades matemáticas puras compartidas por lógica y salidas.

Salidas:
- distancia(a, b), limitar(v, min, max), ruido(x, y, semilla) en [0, 1).
*/

export function distancia(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

export function limitar(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

/** Ruido determinista: el mismo (x, y, semilla) siempre da el mismo valor. */
export function ruido(x, y, semilla = 1) {
  const n = Math.sin(x * 127.11 + y * 311.7 + semilla * 81.91) * 43758.5453;
  return n - Math.floor(n);
}
