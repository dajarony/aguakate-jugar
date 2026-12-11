/*
SUME DOCBLOCK

Nombre: zonas
Tipo: Lógica

Entradas:
- La partida, el id de una zona (datos/zonas/) y el punto de llegada.

Acciones:
- Carga una zona en la partida: su mapa, enemigos (reaparecen al volver),
  runas, cofre, puerta, vecinos, adornos, mecanismos y lo que pidan los
  encargos activos, y coloca al jugador.
- Recuerda el progreso de cada zona al salir (runas encendidas, puerta
  abierta, cofre abierto, mecanismos) y lo restaura al volver.
- Cada paso mira si el jugador pisa una salida y le lleva a la zona vecina.

Salidas:
- cargarZona(partida, id, llegada?, zona?) (zona: otra definición con ese id, p. ej. el
  borrador del editor de mazmorras), estrenarZona(partida, zona) (la carga desde cero, sin
  lo guardado de visitas anteriores), revisarSalidas(partida); emite EVENTO.CAMBIO_ZONA.
*/

import { ZONAS } from './datos/zonas/indice.js';
import { crearMapa } from './mapa.js';
import { crearEnemigo } from './fabrica.js';
import { crearVecinos } from './vecinos.js';
import { prepararEncargos } from './encargos.js';
import { prepararMecanismos } from './mecanismos.js';
import { emitir } from './eventos.js';
import { EVENTO } from '../contratos/eventos.js';

function guardarProgreso(partida) {
  if (!partida.zona) return;
  partida.progreso[partida.zona] = {
    runas: partida.runas.map(r => r.encendida),
    puertaAbierta: partida.puertaAbierta,
    cofreAbierto: partida.cofreAbierto,
    mecanismos: partida.mecanismos,
  };
}

function colocarJugador(partida, punto) {
  const j = partida.jugador;
  j.x = punto.x;
  j.y = punto.y;
  j.esquiva = 0;
}

export function cargarZona(partida, id, llegada = null, zona = ZONAS[id]) {
  guardarProgreso(partida);
  const progreso = partida.progreso[id] ?? {};
  partida.zona = id;
  partida.mapa = crearMapa(zona);
  partida.enemigos = zona.enemigos.map(({ tipo, x, y }) => crearEnemigo(tipo, x, y));
  partida.runas = zona.runas.map(({ x, y }, i) => ({ x, y, encendida: progreso.runas?.[i] ?? false }));
  partida.cofre = zona.cofre;
  partida.cofreAbierto = progreso.cofreAbierto ?? false;
  partida.puertaAbierta = progreso.puertaAbierta ?? false;
  partida.vecinos = crearVecinos(zona);
  partida.objetos = [];
  partida.adornos = zona.adornos;
  partida.disparos = [];
  partida.portales = [];
  partida.proyectiles = [];
  partida.peligros = [];
  partida.objetivo = null;
  partida.faseJefe = false;
  partida.faseFinal = false;
  prepararMecanismos(partida, zona, progreso.mecanismos);
  prepararEncargos(partida);
  colocarJugador(partida, llegada ?? zona.inicio);
}

/** Carga una zona como nueva: sin guardar la actual ni recuperar lo de otras visitas. */
export function estrenarZona(partida, zona) {
  partida.zona = null;
  delete partida.progreso[zona.id];
  cargarZona(partida, zona.id, null, zona);
}

function salidaPisada(partida) {
  const { x, y } = partida.jugador;
  return ZONAS[partida.zona].salidas.find(s => x >= s.desde[0] && x <= s.hasta[0] && y >= s.desde[1] && y <= s.hasta[1]);
}

export function revisarSalidas(partida) {
  const salida = salidaPisada(partida);
  if (!salida) return;
  cargarZona(partida, salida.zona, salida.llegada);
  emitir(partida, EVENTO.CAMBIO_ZONA, { zona: salida.zona, nombre: ZONAS[salida.zona].nombre });
}
