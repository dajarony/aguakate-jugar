/*
SUME DOCBLOCK

Nombre: encargos
Tipo: Lógica

Entradas:
- La partida (zona actual, enemigos, objetos, jugador) y el vecino con el que se habla.

Acciones:
- Ciclo de cada encargo: inactivo → activo (al hablar con quien lo da) →
  listo (al cumplirlo) → hecho (al volver a hablar y cobrar el premio).
  Los encargos de «llegar» sin premio pasan a hecho al llegar.
- Un encargo con «requiere» no se ofrece hasta que el otro esté hecho (la
  cadena del mago va así, una misión detrás de otra).
- Al cargar una zona, pone en ella lo que piden los encargos activos
  (los enemigos a vencer, el objeto a recoger).
- El premio puede curar, llenar la energía, vestir de mago o enseñar una magia.
- Si el paso tiene guion, deja en la charla abierta las páginas que faltan
  (charla.js las va pasando con «usar»).

Salidas:
- hablarEncargo(partida, vecinoId): boolean, prepararEncargos(partida),
  revisarEncargos(partida); emiten EVENTO.ENCARGO { id, paso, vecino, habla, pagina, x, y, charla }
  (charla: va al cuadro de diálogo; habla: quién dice esta página).
- marcaEncargo(partida, vecinoId), encargoEnCurso(partida): para la interfaz.
*/

import { ENCARGOS, RADIO_RECOGER } from './datos/encargos.js';
import { JUGADOR } from './datos/jugador.js';
import { crearEnemigo } from './fabrica.js';
import { aprender } from './jugador.js';
import { distancia } from './util.js';
import { emitir } from './eventos.js';
import { EVENTO } from '../contratos/eventos.js';

const estado = (partida, id) => partida.encargos[id] ?? 'inactivo';

/** Se puede ofrecer: no está hecho y lo que pide antes, sí. */
const disponible = (partida, id) => estado(partida, id) !== 'hecho' && (!ENCARGOS[id].requiere || estado(partida, ENCARGOS[id].requiere) === 'hecho');

const delVecino = (partida, vecinoId) => Object.keys(ENCARGOS).find(k => ENCARGOS[k].vecino === vecinoId && disponible(partida, k));

function anunciar(partida, id, paso, charla = false) {
  const { x, y } = partida.jugador;
  const vecino = ENCARGOS[id].vecino;
  const guion = charla ? ENCARGOS[id].guion?.[paso] : null;
  if (guion && partida.charla) Object.assign(partida.charla, { guion, encargo: id, paso, pagina: 0 });
  emitir(partida, EVENTO.ENCARGO, { id, paso, vecino, habla: guion?.[0] ?? vecino, pagina: 0, x, y, charla });
}

function ponerEnZona(partida, id) {
  const e = ENCARGOS[id];
  if (partida.zona !== e.zona) return;
  if (e.tipo === 'derrotar') {
    for (const d of e.enemigos) {
      const enemigo = crearEnemigo(d.tipo, d.x, d.y);
      enemigo.encargo = id;
      partida.enemigos.push(enemigo);
    }
  }
  if (e.tipo === 'recoger') partida.objetos.push({ ...e.objeto, encargo: id });
}

function cobrar(partida, id) {
  const premio = ENCARGOS[id].premio;
  if (premio?.vida) partida.jugador.vida = JUGADOR.vida;
  if (premio?.mana) partida.jugador.mana = JUGADOR.mana;
  if (premio?.traje || premio?.magia) aprender(partida, premio);
}

export function hablarEncargo(partida, vecinoId) {
  const id = delVecino(partida, vecinoId);
  if (!id) return false;
  const actual = estado(partida, id);
  if (actual === 'inactivo') {
    partida.encargos[id] = 'activo';
    ponerEnZona(partida, id);
    anunciar(partida, id, 'inicio', true);
  } else if (actual === 'activo') {
    anunciar(partida, id, 'pendiente', true);
  } else {
    partida.encargos[id] = 'hecho';
    cobrar(partida, id);
    anunciar(partida, id, 'fin', true);
  }
  return true;
}

/** Qué señal mostrar sobre un vecino: 'nuevo' (tiene encargo), 'cobrar' (está listo) o null. */
export function marcaEncargo(partida, vecinoId) {
  const id = delVecino(partida, vecinoId);
  if (!id) return null;
  const actual = estado(partida, id);
  return actual === 'inactivo' ? 'nuevo' : actual === 'listo' ? 'cobrar' : null;
}

/** El encargo en curso más reciente (activo o listo), o null. */
export function encargoEnCurso(partida) {
  const ids = Object.keys(ENCARGOS).filter(k => ['activo', 'listo'].includes(estado(partida, k)));
  return ids.length ? { id: ids[ids.length - 1], estado: estado(partida, ids[ids.length - 1]) } : null;
}

export function prepararEncargos(partida) {
  for (const id of Object.keys(ENCARGOS)) if (estado(partida, id) === 'activo') ponerEnZona(partida, id);
}

function llegado(partida, destino) {
  if (typeof destino === 'string') return partida.zona === destino;
  return partida.zona === destino.zona && distancia(destino, partida.jugador) < destino.radio;
}

function cumplido(partida, id) {
  const e = ENCARGOS[id];
  if (e.tipo === 'llegar') return llegado(partida, e.destino);
  if (partida.zona !== e.zona) return false;
  if (e.tipo === 'derrotar') {
    const suyos = partida.enemigos.filter(en => en.encargo === id);
    return suyos.length > 0 && suyos.every(en => !en.vivo);
  }
  const objeto = partida.objetos.find(o => o.encargo === id);
  if (!objeto || distancia(objeto, partida.jugador) >= RADIO_RECOGER) return false;
  partida.objetos = partida.objetos.filter(o => o !== objeto);
  return true;
}

export function revisarEncargos(partida) {
  for (const id of Object.keys(ENCARGOS)) {
    if (estado(partida, id) !== 'activo' || !cumplido(partida, id)) continue;
    const yaEsta = ENCARGOS[id].tipo === 'llegar' && !ENCARGOS[id].premio;
    partida.encargos[id] = yaEsta ? 'hecho' : 'listo';
    anunciar(partida, id, yaEsta ? 'fin' : 'listo');
  }
}
