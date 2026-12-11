/*
SUME DOCBLOCK

Nombre: eventos
Tipo: Lógica

Entradas:
- La partida, un tipo de EVENTO y sus datos.

Acciones:
- Añade el evento a la cola de la partida. Las salidas la vacían cada fotograma.

Salidas:
- emitir(partida, tipo, datos): void.
*/

export function emitir(partida, tipo, datos = {}) {
  partida.eventos.push({ tipo, ...datos });
}
