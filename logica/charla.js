/*
SUME DOCBLOCK

Nombre: charla
Tipo: Lógica

Entradas:
- La partida, el vecino que habla y, cada paso, las acciones y dt.

Acciones:
- Abre una charla con un vecino: mientras está abierta el mundo se para
  (nadie se mueve ni ataca) y solo cuenta la acción «usar».
- Si la charla tiene guion (varias páginas, ver encargos.js), «usar» pasa a
  la página siguiente y avisa con EVENTO.ENCARGO (pagina > 0); en la última,
  la cierra.
- «Usar» no hace nada antes de CHARLA.minimo segundos en cada página, para
  que un doble toque no se salte el texto. Cerrarla no vuelve a hablar:
  la siguiente pulsación ya dice la línea siguiente.

Salidas:
- abrirCharla(partida, vecinoId), atenderCharla(partida, acciones, dt): void.
*/

import { CHARLA } from './datos/mundo.js';
import { emitir } from './eventos.js';
import { ACCION } from '../contratos/acciones.js';
import { EVENTO } from '../contratos/eventos.js';

export function abrirCharla(partida, vecinoId) {
  partida.charla = { vecino: vecinoId, t: 0 };
}

function pasarPagina(partida, charla) {
  charla.pagina += 1;
  charla.t = 0;
  const { x, y } = partida.jugador;
  emitir(partida, EVENTO.ENCARGO, {
    id: charla.encargo, paso: charla.paso, vecino: charla.vecino,
    habla: charla.guion[charla.pagina], pagina: charla.pagina, x, y, charla: true,
  });
}

export function atenderCharla(partida, acciones, dt) {
  const charla = partida.charla;
  charla.t += dt;
  if (charla.t < CHARLA.minimo || !acciones?.has(ACCION.USAR)) return;
  if (charla.guion && charla.pagina + 1 < charla.guion.length) pasarPagina(partida, charla);
  else partida.charla = null;
}
