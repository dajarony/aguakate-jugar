/*
SUME DOCBLOCK

Nombre: mapa
Tipo: Lógica

Entradas:
- Una zona (datos/zonas/), coordenadas de casilla o de mundo, si la puerta
  está abierta y si quien se mueve vuela.

Acciones:
- Convierte el mapa de texto de una zona en una rejilla con tipo lógico y
  suelo por casilla, puentes, la puerta y los obstáculos sólidos (adornos
  con `solido`; los vecinos se mueven y los gestiona vecinos.js). Responde qué hay en cada casilla y si un círculo
  cabe sin chocar. Fuera del mapa siempre hay árboles.
- Lo único que cambia del mapa: `bloqueos`, cajas { x, y, medio } de los
  mecanismos sólidos (rejas cerradas, bloques…), que rehace mecanismos.js,
  y el agua que tapa un bloque hundido (rellenarAgua), que pasa a ser suelo.

Salidas:
- crearMapa(zona): Mapa { id, tema, ancho, alto, tipos, suelos, puentes, puerta, obstaculos, bloqueos, limiteMenores }
  (tema: 'pueblo' o 'templo': con qué piezas se dibujan sus muros).
- tipoCasilla(mapa, x, y, puertaAbierta): 'grass' | 'water' | 'wall' | 'gate' | 'tree'.
- sueloCasilla(mapa, x, y): 'cesped' | 'camino' | 'tierra' | 'losa' | 'runa' | 'agua'.
- esLibre(mapa, x, y, radio, puertaAbierta, vuela = false): boolean (lo que vuela cruza el agua).
- rellenarAgua(mapa, x, y): la casilla de agua pasa a ser suelo que se pisa.
*/

import { LEYENDA } from './datos/mundo.js';

const BLOQUEAN = new Set(['tree', 'wall', 'gate', 'water']);
const BLOQUEAN_AL_VUELO = new Set(['tree', 'wall', 'gate']);
const DESCONOCIDA = Object.freeze({ tipo: 'tree', suelo: 'cesped' });

function obstaculosDe(zona) {
  return zona.adornos.filter(a => a.solido).map(a => ({ x: a.x, y: a.y, r: a.solido }));
}

export function crearMapa(zona) {
  const alto = zona.mapa.length;
  const ancho = zona.mapa[0].length;
  const tipos = [], suelos = [], puentes = [];
  let puerta = null;
  zona.mapa.forEach((fila, y) => {
    [...fila].forEach((letra, x) => {
      const celda = LEYENDA[letra] ?? DESCONOCIDA;
      tipos.push(celda.tipo);
      suelos.push(celda.suelo);
      if (celda.puente) puentes.push({ x, y, eje: celda.puente });
      if (celda.tipo === 'gate') puerta = { x, y };
    });
  });
  return Object.freeze({
    id: zona.id, tema: zona.tema ?? 'pueblo', ancho, alto, tipos, suelos, puentes, puerta,
    obstaculos: obstaculosDe(zona),
    bloqueos: [],
    limiteMenores: zona.limiteMenores ?? Infinity,
  });
}

function dentro(mapa, x, y) {
  return x >= 0 && y >= 0 && x < mapa.ancho && y < mapa.alto;
}

export function tipoCasilla(mapa, x, y, puertaAbierta) {
  if (!dentro(mapa, x, y)) return 'tree';
  const tipo = mapa.tipos[y * mapa.ancho + x];
  return tipo === 'gate' && puertaAbierta ? 'grass' : tipo;
}

export function sueloCasilla(mapa, x, y) {
  return dentro(mapa, x, y) ? mapa.suelos[y * mapa.ancho + x] : 'cesped';
}

export function rellenarAgua(mapa, x, y) {
  if (tipoCasilla(mapa, x, y, false) === 'water') mapa.tipos[y * mapa.ancho + x] = 'grass';
}

function chocaObstaculo(mapa, x, y, radio) {
  return mapa.obstaculos.some(o => Math.hypot(x - o.x, y - o.y) < o.r + radio);
}

function chocaBloqueo(mapa, x, y, radio) {
  return mapa.bloqueos.some(b => Math.abs(x - b.x) < b.medio + radio && Math.abs(y - b.y) < b.medio + radio);
}

export function esLibre(mapa, x, y, radio, puertaAbierta, vuela = false) {
  const bloquean = vuela ? BLOQUEAN_AL_VUELO : BLOQUEAN;
  for (const dx of [-radio, radio]) {
    for (const dy of [-radio, radio]) {
      const tipo = tipoCasilla(mapa, Math.floor(x + dx + 0.5), Math.floor(y + dy + 0.5), puertaAbierta);
      if (bloquean.has(tipo)) return false;
    }
  }
  if (chocaBloqueo(mapa, x, y, radio)) return false;
  return vuela || !chocaObstaculo(mapa, x, y, radio);
}
