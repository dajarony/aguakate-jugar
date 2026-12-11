/*
SUME DOCBLOCK

Nombre: dibujables
Tipo: Salida

Entradas:
- La partida (zona actual), el reloj de animación y un filtro visible(x, y) opcional.

Acciones:
- Reúne todo lo que tiene altura en la zona actual (árboles, muros, puerta,
  flores, adornos, cofre, runas, mecanismos, vecinos, objetos de encargos, jugador, enemigos), descarta lo que
  no se ve, lo ordena por profundidad isométrica (x + y) y lo dibuja con la
  función de su tipo.

Salidas:
- dibujarObjetos(partida, t, visible): void.
*/

import { tipoCasilla } from '../../logica/mapa.js';
import { buscarJefe } from '../../logica/jefe.js';
import { vecinoCercano } from '../../logica/vecinos.js';
import { marcaEncargo } from '../../logica/encargos.js';
import { dibujarObjeto } from './objetos.js';
import { distancia, ruido } from '../../logica/util.js';
import { dibujarArbol } from './arbol.js';
import { dibujarFlores } from './terreno.js';
import { dibujarProp } from './props.js';
import { dibujarRuna } from './runa.js';
import { mecanismosConAltura } from './mecanismos.js';
import { dibujarAguacate } from './aguacate.js';
import { dibujarEnemigo } from './enemigos.js';
import { dibujarVecino } from './vecinos.js';
import { muroListo, dibujarMuro, dibujarPuerta } from './muros.js';
import { dibujarMuroTemplo, esPaso, dibujarArco } from './muros-templo.js';

const RADIO_AVISO_COFRE = 2.1;

/** En el paso con reja, la reja ya dibuja su propia puerta. */
const rejaEn = (partida, x, y) => partida.mecanismos.some(m => m.tipo === 'reja' && m.x === x && m.y === y);

function casillasConAltura(partida, visible) {
  const { mapa } = partida;
  const lista = [];
  for (let x = 0; x < mapa.ancho; x++) {
    for (let y = 0; y < mapa.alto; y++) {
      if (!visible(x, y)) continue;
      const tipo = tipoCasilla(mapa, x, y, partida.puertaAbierta);
      if (tipo === 'tree') lista.push({ x, y, dibujar: () => dibujarArbol(x, y) });
      else if (tipo === 'wall' && mapa.tema === 'templo') lista.push({ x, y, dibujar: () => dibujarMuroTemplo(mapa, x, y) || dibujarMuro(x, y, mapa.tema) });
      else if (tipo === 'wall' && muroListo()) lista.push({ x, y, dibujar: () => dibujarMuro(x, y, mapa.tema) });
      else if (mapa.tema === 'templo' && esPaso(mapa, x, y) && !rejaEn(partida, x, y)) lista.push({ x, y, dibujar: () => dibujarArco(mapa, x, y) });
      else if (tipo === 'grass' && ruido(x, y, 18) > 0.93 && distancia({ x, y }, partida.jugador) >= 1.2) {
        lista.push({ x, y, dibujar: () => dibujarFlores(x, y) });
      }
    }
  }
  return lista;
}

function puerta(partida, t) {
  const p = partida.mapa.puerta;
  if (!p || !muroListo()) return [];
  return [{ x: p.x, y: p.y, dibujar: () => dibujarPuerta(p.x, p.y, partida.puertaAbierta, t) }];
}

function vistaAdornos(partida, t) {
  const jefe = buscarJefe(partida);
  return {
    t,
    cofreAbierto: partida.cofreAbierto,
    cofreCerca: Boolean(partida.cofre) && distancia(partida.jugador, partida.cofre) < RADIO_AVISO_COFRE,
    santuarioActivo: partida.puertaAbierta && Boolean(jefe) && !jefe.vivo,
  };
}

function adornos(partida, vista) {
  const lista = partida.cofre ? [...partida.adornos, { tipo: 'chest', ...partida.cofre }] : partida.adornos;
  return lista.map(d => ({ x: d.x, y: d.y, dibujar: () => dibujarProp(d, vista) }));
}

function vecinos(partida, t) {
  const cercano = vecinoCercano(partida);
  return partida.vecinos.map(v => ({ x: v.x, y: v.y, dibujar: () => dibujarVecino(v, t, { cercano: v === cercano, marca: marcaEncargo(partida, v.id) }) }));
}

function listarObjetos(partida, t, visible) {
  const vista = vistaAdornos(partida, t);
  const { jugador } = partida;
  return [
    ...casillasConAltura(partida, visible),
    ...puerta(partida, t),
    ...adornos(partida, vista),
    ...partida.runas.map(r => ({ x: r.x, y: r.y, dibujar: () => dibujarRuna(r, t) })),
    ...mecanismosConAltura(partida, t),
    ...vecinos(partida, t),
    ...partida.objetos.map(o => ({ x: o.x, y: o.y, dibujar: () => dibujarObjeto(o, t) })),
    { x: jugador.x, y: jugador.y, dibujar: () => dibujarAguacate(jugador, partida.activo, t, { ganado: partida.ganado, perdido: partida.perdido, charla: Boolean(partida.charla) }) },
    ...partida.enemigos.filter(e => e.vivo).map(e => ({
      x: e.x, y: e.y,
      dibujar: () => dibujarEnemigo(e, t, { faseJefe: partida.faseJefe, faseFinal: partida.faseFinal, cerca: distancia(e, jugador) < 3.2 }),
    })),
  ];
}

export function dibujarObjetos(partida, t, visible = () => true) {
  const objetos = listarObjetos(partida, t, visible).filter(o => visible(o.x, o.y));
  objetos.sort((a, b) => (a.x + a.y) - (b.x + b.y));
  for (const o of objetos) o.dibujar();
}
