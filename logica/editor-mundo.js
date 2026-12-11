/*
SUME DOCBLOCK

Nombre: editor-mundo
Tipo: Lógica

Entradas:
- Datos originales de la aldea, cambios del propietario y operaciones de edición.

Acciones:
- Mantiene copias independientes, historial de 30 pasos y exportación JSON.
- Marca cada borrador con la huella del pueblo del que salió: si el pueblo
  cambia después (se regenera la aldea), el borrador viejo deja de valer.
- Comprueba vecinos con el mismo mapa y esLibre que usa el juego.

Salidas:
- crearEstadoEditor, guardarPaso, deshacer, rehacer, exportarAldea,
  validarBorrador, huella, avisosVecinos y SOLIDO_NUEVO.
*/

import { crearMapa, esLibre } from './mapa.js';
import { VECINOS } from './datos/mundo.js';

export const CLAVE_BORRADOR = 'aguakate-editor-aldea-v1';
// Radio sólido de los tipos que aún no hay en la Aldea (los demás copian el de un ejemplar).
export const SOLIDO_NUEVO = Object.freeze({
  panPuesto: 1.1, panMesa: 0.5, panEstanteria: 0.5, panCesta: 0.3, panSaco: 0.3, panCaja: 0.35, panBarrilTrigo: 0.35, panLechera: 0.25, panPizarra: 0.3, panBuzon: 0.25, panBanco: 0.45, panJardinera: 0.35, panCarretilla: 0.45, panFarol: 0.25, panValla: 0.3,
});
const LIMITE_HISTORIAL = 30;
const COPIAR = valor => JSON.parse(JSON.stringify(valor));

function listas(zona) {
  return { adornos: COPIAR(zona.adornos), vecinos: COPIAR(zona.vecinos) };
}

function numero(n) { return typeof n === 'number' && Number.isFinite(n); }

/** Resumen corto (FNV-1a) de los adornos y vecinos originales de la zona. */
export function huella(zona) {
  const texto = JSON.stringify([zona.adornos, zona.vecinos]);
  let h = 0x811c9dc5;
  for (let i = 0; i < texto.length; i++) h = Math.imul(h ^ texto.charCodeAt(i), 0x01000193);
  return (h >>> 0).toString(16).padStart(8, '0');
}

export function validarBorrador(valor, zona) {
  if (!valor || valor.zona !== 'aldea' || !Array.isArray(valor.adornos) || !Array.isArray(valor.vecinos)) return null;
  if (valor.base !== huella(zona)) return null; // salió de otro pueblo
  if (valor.adornos.length > 3000 || valor.vecinos.length > zona.vecinos.length) return null;
  if (!valor.adornos.every(a => a && typeof a.tipo === 'string' && numero(a.x) && numero(a.y))) return null;
  const idsValidos = new Set(zona.vecinos.map(v => v.id));
  const ids = new Set();
  if (!valor.vecinos.every(v => v && idsValidos.has(v.id) && !ids.has(v.id) && ids.add(v.id) && numero(v.x) && numero(v.y))) return null;
  return { adornos: COPIAR(valor.adornos), vecinos: COPIAR(valor.vecinos) };
}

export function crearEstadoEditor(zona, borrador = null) {
  const valido = validarBorrador(borrador, zona);
  return { base: huella(zona), actual: valido ?? listas(zona), pasado: [], futuro: [], borradorViejo: Boolean(borrador) && !valido };
}

/** Se llama al terminar un arrastre, con la copia previa al primer movimiento. */
export function guardarPaso(estado, antes) {
  if (JSON.stringify(antes) === JSON.stringify(estado.actual)) return false;
  estado.pasado.push(COPIAR(antes));
  if (estado.pasado.length > LIMITE_HISTORIAL) estado.pasado.shift();
  estado.futuro.length = 0;
  return true;
}

export function deshacer(estado) {
  if (!estado.pasado.length) return false;
  estado.futuro.push(COPIAR(estado.actual));
  estado.actual = estado.pasado.pop();
  return true;
}

export function rehacer(estado) {
  if (!estado.futuro.length) return false;
  estado.pasado.push(COPIAR(estado.actual));
  estado.actual = estado.futuro.pop();
  return true;
}

export function reiniciarEdicion(estado, zona) {
  const antes = COPIAR(estado.actual);
  estado.actual = listas(zona);
  return guardarPaso(estado, antes);
}

export function exportarAldea(estado, fecha = new Date().toISOString()) {
  return { zona: 'aldea', fecha, base: estado.base, adornos: COPIAR(estado.actual.adornos), vecinos: COPIAR(estado.actual.vecinos) };
}

export function avisosVecinos(zona, actual) {
  const mapa = crearMapa({ ...zona, adornos: actual.adornos });
  return actual.vecinos.map((vecino, indice) => ({
    indice, id: vecino.id,
    invalido: !esLibre(mapa, vecino.x, vecino.y, VECINOS.radio, false),
  })).filter(aviso => aviso.invalido);
}
