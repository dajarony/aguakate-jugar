/*
SUME DOCBLOCK

Nombre: comportamientos/guardian
Tipo: Lógica

Entradas:
- La partida, el Guardián del Templo y dt.

Acciones:
- Fase 1: persigue y alterna puñetazo y golpe de suelo (onda grande).
- Fase 2 (partida.faseJefe): además invoca pilares de piedra bajo el
  jugador y a sus lados, que avisan antes de golpear.
- Fase final (partida.faseFinal): ataca más rápido (lo aplica comun.js).
  Los refuerzos de la fase final los llama jefe.js.

Salidas:
- actualizar(partida, e, dt), ataques.golpe, ataques.onda.
*/

import { ENEMIGOS } from '../datos/enemigos.js';
import { crearPeligro } from '../peligros.js';
import { emitir } from '../eventos.js';
import { EVENTO } from '../../contratos/eventos.js';
import { distanciaJugador, perseguir, prepararAtaque, listoParaAtacar, haciaJugador } from './comun.js';
import * as cuerpoACuerpo from './cuerpo-a-cuerpo.js';
import { golpearSuelo } from './golpe-suelo.js';

export const ataques = Object.freeze({
  golpe: cuerpoACuerpo.ataques.golpe,
  onda(partida, e) {
    golpearSuelo(partida, e, ENEMIGOS[e.tipo].onda.radio);
  },
});

function invocarPilares(partida, e) {
  const p = ENEMIGOS[e.tipo].pilares;
  const j = partida.jugador;
  const dir = haciaJugador(partida, e);
  const lado = { x: -dir.y, y: dir.x };
  for (const k of [0, -1, 1]) {
    crearPeligro(partida, {
      tipo: 'pilar', x: j.x + lado.x * p.separacion * k, y: j.y + lado.y * p.separacion * k,
      radio: p.radio, aviso: p.aviso, vida: p.activo, dano: 1,
    });
  }
  emitir(partida, EVENTO.PILARES, { x: j.x, y: j.y });
  e.cdEspecial = p.recarga;
}

function elegirAtaque(partida, e) {
  const datos = ENEMIGOS[e.tipo];
  const d = distanciaJugador(partida, e);
  if (d < datos.alcanceInicio) {
    e.alterna = !e.alterna;
    if (e.alterna) return prepararAtaque(partida, e, 'golpe', datos.preaviso, datos.recarga);
    return prepararAtaque(partida, e, 'onda', datos.onda.preaviso, datos.onda.recarga);
  }
  if (d < datos.onda.distancia) prepararAtaque(partida, e, 'onda', datos.onda.preaviso, datos.onda.recarga);
}

export function actualizar(partida, e, dt) {
  const p = ENEMIGOS[e.tipo].pilares;
  perseguir(partida, e, dt);
  e.cdEspecial -= dt;
  if (partida.faseJefe && e.cdEspecial <= 0 && distanciaJugador(partida, e) < p.alcance) {
    invocarPilares(partida, e);
    return;
  }
  if (listoParaAtacar(e)) elegirAtaque(partida, e);
}
