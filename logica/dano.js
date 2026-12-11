/*
SUME DOCBLOCK

Nombre: dano
Tipo: Lógica

Entradas:
- La partida y el daño que recibe el jugador.

Acciones:
- Resta vida al jugador si no es invulnerable, le da invulnerabilidad,
  y declara la derrota (una sola vez) al llegar a 0.

Salidas:
- herirJugador(partida, dano): void; emite JUGADOR_HERIDO y JUGADOR_DERROTADO.
*/

import { JUGADOR } from './datos/jugador.js';
import { emitir } from './eventos.js';
import { EVENTO } from '../contratos/eventos.js';

export function herirJugador(partida, dano) {
  const j = partida.jugador;
  if (j.inv > 0 || !partida.activo) return;
  j.vida = Math.max(0, j.vida - dano);
  j.inv = JUGADOR.invTrasGolpe;
  emitir(partida, EVENTO.JUGADOR_HERIDO, { x: j.x, y: j.y, dano });
  if (j.vida > 0) return;
  partida.perdido = true;
  partida.activo = false;
  emitir(partida, EVENTO.JUGADOR_DERROTADO);
}
