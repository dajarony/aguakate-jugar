/*
SUME DOCBLOCK

Nombre: mundo
Tipo: Lógica

Entradas:
- La partida (posición del jugador, runas, puerta y cofre).

Acciones:
- Acción «usar»: habla con el vecino cercano, usa el mecanismo cercano
  (mecanismos.js), abre el cofre secreto de la zona, enciende runas (todas encendidas abren la puerta de la zona) o da
  una pista. También avisa cuando el jugador pisa una runa.

Salidas:
- usar(partida), avisarRunas(partida).
*/

import { JUGADOR } from './datos/jugador.js';
import { RUNAS, PUERTA, COFRE } from './datos/mundo.js';
import { hablar } from './vecinos.js';
import { usarMecanismo } from './mecanismos.js';
import { distancia } from './util.js';
import { emitir } from './eventos.js';
import { EVENTO } from '../contratos/eventos.js';

function abrirCofre(partida) {
  const j = partida.jugador;
  const cofre = partida.cofre;
  if (!cofre || partida.cofreAbierto || distancia(j, cofre) >= COFRE.radioUso) return false;
  partida.cofreAbierto = true;
  j.vida = Math.min(JUGADOR.vida, j.vida + COFRE.vida);
  j.mana = JUGADOR.mana;
  emitir(partida, EVENTO.COFRE, { x: cofre.x, y: cofre.y });
  return true;
}

function encenderRuna(partida) {
  const indice = partida.runas.findIndex(r => !r.encendida && distancia(partida.jugador, r) < RUNAS.radioUso);
  if (indice < 0) return false;
  const runa = partida.runas[indice];
  runa.encendida = true;
  emitir(partida, EVENTO.RUNA, { x: runa.x, y: runa.y, indice });
  const puerta = partida.mapa.puerta;
  if (puerta && partida.runas.every(r => r.encendida)) {
    partida.puertaAbierta = true;
    emitir(partida, EVENTO.PUERTA_ABIERTA, { x: puerta.x, y: puerta.y });
  }
  return true;
}

export function usar(partida) {
  if (hablar(partida) || usarMecanismo(partida) || abrirCofre(partida) || encenderRuna(partida)) return;
  const puerta = partida.mapa.puerta;
  const cercaDePuerta = puerta && distancia(partida.jugador, puerta) < PUERTA.radioAviso;
  emitir(partida, cercaDePuerta && !partida.puertaAbierta ? EVENTO.PUERTA_CERRADA : EVENTO.PISTA_USAR);
}

export function avisarRunas(partida) {
  for (const r of partida.runas) {
    if (!r.encendida && distancia(partida.jugador, r) < RUNAS.radioPista) emitir(partida, EVENTO.PISTA_RUNA);
  }
}
