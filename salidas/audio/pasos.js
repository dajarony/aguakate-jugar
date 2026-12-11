/*
SUME DOCBLOCK

Nombre: pasos
Tipo: Salida

Entradas:
- Las grabaciones (grabaciones.js) y, cada fotograma, la partida (solo lectura:
  posición del jugador, si se mueve, si hay charla).

Acciones:
- Mide lo que anda Aguakate y cada PASO casillas toca un paso, alternando
  dos grabaciones (paso-a y paso-b) para que no suene a máquina.
- No suena en pausa, en una charla ni al saltar de zona (un salto grande no cuenta).

Salidas:
- crearPasos(grabaciones): { actualizar(partida) }.
*/

const PASO = 0.55;          // casillas entre paso y paso
// paso-a salió mucho más bajo que paso-b (medido: rms 0,004 y 0,017): se igualan.
const VOLUMEN = Object.freeze({ 'paso-a': 1.4, 'paso-b': 0.35 });
const SALTO = 1;            // más que esto en un fotograma es un cambio de zona, no un paso

export function crearPasos(grabaciones) {
  let antes = null, andado = 0, cual = 0;
  return {
    actualizar(partida) {
      const j = partida.jugador;
      const ahora = { x: j.x, y: j.y };
      const d = antes ? Math.hypot(ahora.x - antes.x, ahora.y - antes.y) : 0;
      antes = ahora;
      if (!partida.activo || partida.charla || !j.moviendo || d > SALTO) return;
      andado += d;
      if (andado < PASO) return;
      andado = 0;
      cual = 1 - cual;
      const nombre = cual ? 'paso-a' : 'paso-b';
      grabaciones.tocar(nombre, VOLUMEN[nombre]);
    },
  };
}
