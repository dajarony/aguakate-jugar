/*
SUME DOCBLOCK

Nombre: muros-templo
Tipo: Salida

Entradas:
- El mapa de una zona con tema 'templo' y una casilla.

Acciones:
- Arma el muro del templo con las piezas del propietario (templo-piezas.js)
  según sus vecinos: tramo a lo largo de x o de y (las piezas miran a lo
  largo de x; a lo largo de y se voltean), rincón del fondo o pilar donde
  se cruzan. Solo es alto el muro del fondo de una sala (con suelo delante y
  nada detrás); los de delante y los que separan salas son bajos, para que
  no tapen al aguacate. De vez en cuando, una antorcha o una runa.
- Pone un arco en los pasos de una casilla entre dos muros.

Salidas:
- dibujarMuroTemplo(mapa, x, y): boolean, esPaso(mapa, x, y): eje | null,
  dibujarArco(mapa, x, y).
*/

import { iso } from './iso.js';
import { dibujarSprite } from './sprites.js';
import { PIEZAS_TEMPLO } from './templo-piezas.js';
import { PIE_TEMPLO } from './aspecto.js';
import { tipoCasilla } from '../../logica/mapa.js';
import { ruido } from '../../logica/util.js';

const ALTOS = Object.freeze(['muro-raiz-1', 'muro-raiz-2', 'muro-alto-raiz', 'muro-raiz-4']);
const CON_LUZ = Object.freeze(['muro-antorcha-1', 'muro-antorcha-2', 'muro-antorcha-3', 'muro-runa']);
const BAJOS = Object.freeze(['muro-bajo-1']);
const PROBABILIDAD_LUZ = 0.18;

const dentro = (mapa, x, y) => x >= 0 && y >= 0 && x < mapa.ancho && y < mapa.alto;
const esMuro = (mapa, x, y) => dentro(mapa, x, y) && tipoCasilla(mapa, x, y, false) === 'wall';
const esSuelo = (mapa, x, y) => dentro(mapa, x, y) && ['grass', 'water'].includes(tipoCasilla(mapa, x, y, false));
const elegir = (lista, x, y) => lista[Math.floor(ruido(x, y, 31) * lista.length)];

function pieza(nombre, x, y, voltear = false) {
  const p = PIEZAS_TEMPLO[nombre], s = iso(x, y);
  return dibujarSprite(p.sprite, s.x, s.y + PIE_TEMPLO, { alto: p.alto, ancla: 1, voltear });
}

/** Qué pieza va en una casilla de muro: { nombre, voltear }. */
function piezaDeMuro(mapa, x, y) {
  const ejeX = esMuro(mapa, x - 1, y) || esMuro(mapa, x + 1, y);
  const ejeY = esMuro(mapa, x, y - 1) || esMuro(mapa, x, y + 1);
  const delante = esSuelo(mapa, x + 1, y) || esSuelo(mapa, x, y + 1) || esSuelo(mapa, x + 1, y + 1);
  const detras = esSuelo(mapa, x - 1, y) || esSuelo(mapa, x, y - 1);
  if (!(delante && !detras)) {
    if (ejeX !== ejeY) return { nombre: elegir(BAJOS, x, y), voltear: ejeY };
    return { nombre: 'cubo-musgo' };
  }
  if (ejeX && ejeY) {
    const rincon = esMuro(mapa, x + 1, y) && esMuro(mapa, x, y + 1) && !esMuro(mapa, x - 1, y) && !esMuro(mapa, x, y - 1);
    return { nombre: rincon ? 'muro-rincon' : 'muro-pilar-raiz' };
  }
  if (!ejeX && !ejeY) return { nombre: 'muro-pilar-raiz' };
  const lista = ruido(x, y, 32) < PROBABILIDAD_LUZ ? CON_LUZ : ALTOS;
  return { nombre: elegir(lista, x, y), voltear: ejeY };
}

export function dibujarMuroTemplo(mapa, x, y) {
  const { nombre, voltear } = piezaDeMuro(mapa, x, y);
  return pieza(nombre, x, y, voltear);
}

/** Si (x, y) es un paso de una casilla entre dos muros: el eje del muro ('x' o 'y'); si no, null. */
export function esPaso(mapa, x, y) {
  if (!esSuelo(mapa, x, y)) return null;
  if (esMuro(mapa, x - 1, y) && esMuro(mapa, x + 1, y)) return 'x';
  if (esMuro(mapa, x, y - 1) && esMuro(mapa, x, y + 1)) return 'y';
  return null;
}

export function dibujarArco(mapa, x, y) {
  return pieza('arco-abierto-1', x, y, esPaso(mapa, x, y) === 'y');
}
