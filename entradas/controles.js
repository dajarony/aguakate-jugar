/*
SUME DOCBLOCK

Nombre: controles
Tipo: Entrada

Entradas:
- Pulsaciones ya traducidas por teclado.js y tactil.js (direcciones, palanca
  y acciones).

Acciones:
- Guarda qué direcciones están pulsadas, hacia dónde apunta la palanca táctil
  y qué acciones esperan al siguiente paso de la lógica. No sabe de dónde
  vienen (teclado, táctil...).

Salidas:
- crearControles(): { direcciones, palanca, acciones, mover(), soltarTodo() }.
  mover() devuelve el vector de pantalla { x, y } que espera la lógica: el de
  la palanca si se está usando, si no el de las direcciones.
*/

export function crearControles() {
  const direcciones = new Set();
  const acciones = new Set();
  return {
    direcciones,
    palanca: null,
    acciones,
    mover() {
      // El suelo isométrico es el doble de ancho que de alto: estirar la y hace
      // que Aguakate ande justo hacia donde apunta el dedo en pantalla.
      if (this.palanca) return { x: this.palanca.x, y: this.palanca.y * 2 };
      const x = (direcciones.has('right') ? 1 : 0) - (direcciones.has('left') ? 1 : 0);
      const y = (direcciones.has('down') ? 1 : 0) - (direcciones.has('up') ? 1 : 0);
      return { x, y };
    },
    soltarTodo() {
      direcciones.clear();
      acciones.clear();
    },
  };
}
