/*
SUME DOCBLOCK

Nombre: partida
Tipo: Lógica

Entradas:
- Opciones de creación ({ azar, zona }) y, cada fotograma, la Entrada
  ({ mover, acciones }) y dt en segundos.

Acciones:
- Crea el estado inicial y orquesta un paso de simulación en orden fijo:
  micropausa → (charla abierta: solo ✋) → acciones → jugador → mecanismos → disparos → portales → enemigos → proyectiles
  enemigos → peligros del suelo → fases del jefe → objetivo → vecinos →
  salidas de zona → encargos.
  No contiene reglas propias: delega en jugador, bloques, mecanismos, combate, enemigos,
  proyectiles, portales, peligros, jefe, mundo, apuntado, zonas, vecinos y encargos.

Salidas:
- crearPartida(opciones): Partida (contratos/estado.js).
- actualizar(partida, entrada, dt): muta la partida y llena partida.eventos.
*/

import { ACCION } from '../contratos/acciones.js';
import { ZONA_INICIAL } from './datos/zonas/indice.js';
import { crearJugador, moverJugador, esquivar, avanzarEsquiva, enfriarJugador, regenerarEnergia, elegirHechizo, cambiarHechizo } from './jugador.js';
import { atacar, lanzarMagia, moverDisparos } from './combate.js';
import { actualizarPortales } from './portales.js';
import { actualizarEnemigos } from './enemigos.js';
import { revisarFaseJefe } from './jefe.js';
import { usar, avisarRunas } from './mundo.js';
import { cargarZona, revisarSalidas } from './zonas.js';
import { moverVecinos } from './vecinos.js';
import { revisarEncargos } from './encargos.js';
import { atenderCharla } from './charla.js';
import { buscarObjetivo } from './apuntado.js';
import { moverProyectiles } from './proyectiles.js';
import { actualizarPeligros } from './peligros.js';
import { reponerRing } from './ring.js';
import { actualizarMecanismos } from './mecanismos.js';
import { moverAgarrado } from './bloques.js';

const PASO_MAXIMO = 0.1;

/** Botón de una magia del mago: la elige y la lanza a la vez (sin traje o sin saberla, nada). */
const lanzarHechizo = hechizo => partida => {
  if (partida.jugador.traje !== 'mago' || !partida.jugador.magias.includes(hechizo)) return;
  elegirHechizo(partida, hechizo);
  lanzarMagia(partida);
};

const ACCIONES = Object.freeze({
  [ACCION.ATACAR]: atacar,
  [ACCION.MAGIA]: lanzarMagia,
  [ACCION.USAR]: usar,
  [ACCION.ESQUIVAR]: esquivar,
  [ACCION.FUEGO]: lanzarHechizo('fuego'),
  [ACCION.HIELO]: lanzarHechizo('hielo'),
  [ACCION.ENREDADERA]: lanzarHechizo('enredadera'),
  [ACCION.RAYO]: lanzarHechizo('rayo'),
  [ACCION.INVOCACION]: lanzarHechizo('invocacion'),
  [ACCION.CAMBIAR_HECHIZO]: cambiarHechizo,
});

export function crearPartida({ azar = Math.random, zona = ZONA_INICIAL } = {}) {
  const partida = {
    activo: false, ganado: false, perdido: false,
    tiempo: 0, pausaImpacto: 0,
    jugador: crearJugador(),
    zona: null, mapa: null, progreso: {}, charlas: {}, encargos: {}, objetos: [], charla: null,
    enemigos: [], disparos: [], portales: [], proyectiles: [], peligros: [],
    runas: [], cofre: null, vecinos: [], adornos: [], mecanismos: [], sueltos: [], llaves: 0, llaveGrande: false, monedas: 0,
    puertaAbierta: false, cofreAbierto: false, faseJefe: false, faseFinal: false,
    objetivo: null, ring: null,
    eventos: [],
    azar,
  };
  cargarZona(partida, zona);
  return partida;
}

function pasoValido(dt) {
  return Number.isFinite(dt) && dt > 0 ? Math.min(dt, PASO_MAXIMO) : 0;
}

function ejecutarAcciones(partida, acciones) {
  for (const accion of acciones ?? []) {
    if (!partida.activo) return;
    ACCIONES[accion]?.(partida);
  }
}

export function actualizar(partida, entrada, dt) {
  const paso = pasoValido(dt);
  if (!partida.activo || paso === 0) return;
  if (partida.pausaImpacto > 0) {
    partida.pausaImpacto -= paso;
    return;
  }
  if (partida.charla) {
    atenderCharla(partida, entrada.acciones, paso); // el mundo se para mientras se habla
    return;
  }
  partida.tiempo += paso;
  ejecutarAcciones(partida, entrada.acciones);
  if (!partida.activo) return;
  if (!moverAgarrado(partida, entrada.mover)) moverJugador(partida, entrada.mover, paso); // con un bloque agarrado, lo mueve él
  avanzarEsquiva(partida, paso);
  enfriarJugador(partida.jugador, paso);
  regenerarEnergia(partida.jugador, paso);
  actualizarMecanismos(partida, paso);
  avisarRunas(partida);
  moverDisparos(partida, paso);
  actualizarPortales(partida, paso);
  actualizarEnemigos(partida, paso);
  reponerRing(partida, paso); // solo en el ring de animación
  moverProyectiles(partida, paso);
  actualizarPeligros(partida, paso);
  revisarFaseJefe(partida);
  partida.objetivo = buscarObjetivo(partida);
  moverVecinos(partida, paso);
  revisarSalidas(partida);
  revisarEncargos(partida);
}
