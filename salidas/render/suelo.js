/*
SUME DOCBLOCK

Nombre: suelo
Tipo: Salida

Entradas:
- El lienzo (escala, densidad y creador de capas), la partida (zona, mapa,
  puerta), el reloj y un filtro enPantalla(rect) en coordenadas de escena.

Acciones:
- Divide el mapa de la zona en trozos de TROZO×TROZO casillas. Cada trozo
  visible se pinta UNA vez en una capa fuera de pantalla (baldosas, puentes,
  muros por código si faltan sprites) y en cada fotograma solo se copia; así
  una zona grande no gasta memoria ni tiempo en lo que no se ve. Después anima
  el agua visible. Los trozos se rehacen si cambia la zona, la resolución, la
  puerta, el mapa (el editor de mazmorras crea uno nuevo en cada cambio) o
  termina de cargar un sprite del suelo.
  Sin documento real (pruebas), pinta casilla a casilla.

Salidas:
- crearSuelo(), dibujarSuelo(suelo, lienzo, partida, t, enPantalla).
*/

import { pincel, fijarPincel } from './pincel.js';
import { iso, CASILLA } from './iso.js';
import { dibujarCasilla, dibujarAguaViva } from './terreno.js';
import { spriteListo } from './sprites.js';
import { PUENTE } from './aspecto.js';
import { muroListo } from './muros.js';
import { baldosasListas } from './baldosas.js';
import { tipoCasilla } from '../../logica/mapa.js';

const TROZO = 10;
const MARGEN = Object.freeze({ arriba: 90, lado: 6, abajo: 14 }); // puertas y puentes sobresalen del rombo

export function crearSuelo() {
  return { clave: '', mapa: null, trozos: new Map() };
}

function claveDe(lienzo, partida) {
  return [partida.zona, partida.puertaAbierta, (lienzo.escala * lienzo.dpr).toFixed(3), muroListo(), spriteListo(PUENTE.sprite), baldosasListas()].join('|');
}

/** Rectángulo en coordenadas de escena que cubre las casillas del trozo. */
function rectTrozo(mapa, cx, cy) {
  const x0 = cx * TROZO, y0 = cy * TROZO;
  const x1 = Math.min(mapa.ancho, x0 + TROZO) - 1, y1 = Math.min(mapa.alto, y0 + TROZO) - 1;
  const izquierda = iso(x0, y1).x - CASILLA.ancho / 2 - MARGEN.lado;
  const derecha = iso(x1, y0).x + CASILLA.ancho / 2 + MARGEN.lado;
  const arriba = iso(x0, y0).y - CASILLA.alto / 2 - MARGEN.arriba;
  const abajo = iso(x1, y1).y + CASILLA.alto / 2 + MARGEN.abajo;
  return { x: izquierda, y: arriba, ancho: derecha - izquierda, alto: abajo - arriba, x0, y0, x1, y1 };
}

/** Recorre casillas de atrás hacia delante (por x + y) para que se tapen bien. */
function recorrer(partida, desde, hasta, accion) {
  for (let suma = desde.x + desde.y; suma <= hasta.x + hasta.y; suma++) {
    for (let x = desde.x; x <= hasta.x; x++) {
      const y = suma - x;
      if (y >= desde.y && y <= hasta.y) accion(x, y, tipoCasilla(partida.mapa, x, y, partida.puertaAbierta));
    }
  }
}

function pintarTrozo(lienzo, partida, rect) {
  const resolucion = lienzo.escala * lienzo.dpr;
  const capa = lienzo.crearCapa(rect.ancho * resolucion, rect.alto * resolucion);
  if (!capa) return null;
  const ctx = capa.getContext('2d');
  ctx.setTransform(resolucion, 0, 0, resolucion, -rect.x * resolucion, -rect.y * resolucion);
  const anterior = pincel();
  fijarPincel(ctx);
  recorrer(partida, { x: rect.x0, y: rect.y0 }, { x: rect.x1, y: rect.y1 }, (x, y) => dibujarCasilla(partida.mapa, x, y));
  fijarPincel(anterior);
  return capa;
}

function trozos(mapa) {
  const lista = [];
  for (let cy = 0; cy * TROZO < mapa.alto; cy++) {
    for (let cx = 0; cx * TROZO < mapa.ancho; cx++) lista.push({ cx, cy });
  }
  return lista.sort((a, b) => (a.cx + a.cy) - (b.cx + b.cy));
}

function dibujarTrozos(suelo, lienzo, partida, enPantalla) {
  let pintado = true;
  for (const { cx, cy } of trozos(partida.mapa)) {
    const rect = rectTrozo(partida.mapa, cx, cy);
    if (!enPantalla(rect)) continue;
    const id = `${cx},${cy}`;
    if (!suelo.trozos.has(id)) suelo.trozos.set(id, pintarTrozo(lienzo, partida, rect));
    const capa = suelo.trozos.get(id);
    if (capa) pincel().drawImage(capa, rect.x, rect.y, rect.ancho, rect.alto);
    else pintado = false;
  }
  return pintado;
}

export function dibujarSuelo(suelo, lienzo, partida, t, enPantalla = () => true) {
  const clave = claveDe(lienzo, partida);
  if (clave !== suelo.clave || partida.mapa !== suelo.mapa) { // un mapa nuevo (p. ej. del editor de mazmorras) se repinta
    suelo.clave = clave;
    suelo.mapa = partida.mapa;
    suelo.trozos.clear();
  }
  const todo = { x: 0, y: 0 }, fin = { x: partida.mapa.ancho - 1, y: partida.mapa.alto - 1 };
  if (!dibujarTrozos(suelo, lienzo, partida, enPantalla)) {
    recorrer(partida, todo, fin, (x, y) => dibujarCasilla(partida.mapa, x, y));
  }
  recorrer(partida, todo, fin, (x, y, tipo) => {
    if (tipo === 'water') dibujarAguaViva(x, y, t);
  });
}
