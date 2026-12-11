/*
SUME DOCBLOCK

Nombre: ring
Tipo: Lógica

Entradas:
- La partida (en la zona «ring»), la lista de tipos de enemigo que se quieren
  probar y, cada fotograma, dt.

Acciones:
- prepararRing: pone en el ring los enemigos pedidos (uno por puesto) y
  recuerda la lista. Ignora los tipos que no existen.
- reponerRing: cuando ya no queda ninguno vivo (ni sus hijos), espera un
  momento y los vuelve a sacar, para seguir probando sin reiniciar.
- Solo actúa si la partida tiene ring; en el resto de zonas no hace nada.

Salidas:
- prepararRing(partida, tipos): void, reponerRing(partida, dt): void, ESPERA_RING.
*/

import { ZONAS } from './datos/zonas/indice.js';
import { ENEMIGOS } from './datos/enemigos.js';
import { crearEnemigo } from './enemigos.js';

export const ESPERA_RING = 1.5; // segundos entre vencerlos a todos y que vuelvan a salir

function sacar(partida) {
  const puestos = ZONAS.ring.puestos;
  partida.enemigos = partida.ring.tipos.map((tipo, i) => {
    const p = puestos[i % puestos.length];
    return crearEnemigo(tipo, p.x, p.y);
  });
  partida.ring.espera = 0;
}

export function prepararRing(partida, tipos) {
  const validos = (tipos ?? []).filter(tipo => ENEMIGOS[tipo]);
  partida.ring = { tipos: validos, espera: 0 };
  sacar(partida);
}

export function reponerRing(partida, dt) {
  if (!partida.ring || partida.enemigos.some(e => e.vivo)) return;
  partida.ring.espera += dt;
  if (partida.ring.espera >= ESPERA_RING) sacar(partida);
}
