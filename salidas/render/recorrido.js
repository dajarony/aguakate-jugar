/*
SUME DOCBLOCK

Nombre: recorrido
Tipo: Salida

Entradas:
- Una cosa que se mueve por el mundo ({ x, y }: un enemigo, un vecino…).

Acciones:
- Recuerda, solo para dibujar, cuánto ha avanzado cada cosa en total. Así una
  animación de arrastre o de pasos cambia de dibujo según lo que avanza y no
  según el reloj, y no parece que patine. Los saltos grandes (aparecer,
  cambiar de zona) no cuentan. La lógica no se entera.

Salidas:
- recorrido(cosa): casillas recorridas desde que se vio por primera vez.
*/

const SALTO_GRANDE = 2; // casillas: más que esto en un fotograma es aparecer, no andar
const memoria = new WeakMap();

export function recorrido(cosa) {
  let m = memoria.get(cosa);
  if (!m) {
    m = { x: cosa.x, y: cosa.y, distancia: 0 };
    memoria.set(cosa, m);
  }
  const d = Math.hypot(cosa.x - m.x, cosa.y - m.y);
  if (d < SALTO_GRANDE) m.distancia += d;
  m.x = cosa.x;
  m.y = cosa.y;
  return m.distancia;
}
