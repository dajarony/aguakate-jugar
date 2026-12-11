/*
SUME DOCBLOCK

Nombre: editor-almacen
Tipo: Entrada

Entradas:
- localStorage del navegador y el estado serializado del editor.

Acciones:
- Lee o escribe el borrador aislado de un editor (la Aldea por defecto, o la
  clave del editor de mazmorras); tolera almacenamiento bloqueado.

Salidas:
- leerBorrador(ventana, clave?), escribirBorrador(ventana, datos, clave?), borrarBorrador(ventana, clave?).
*/

import { CLAVE_BORRADOR } from '../logica/editor-mundo.js';

export function leerBorrador(ventana, clave = CLAVE_BORRADOR) {
  try { return JSON.parse(ventana.localStorage?.getItem(clave) ?? 'null'); }
  catch { return null; }
}

export function escribirBorrador(ventana, datos, clave = CLAVE_BORRADOR) {
  try { ventana.localStorage?.setItem(clave, JSON.stringify(datos)); return true; }
  catch { return false; }
}

export function borrarBorrador(ventana, clave = CLAVE_BORRADOR) {
  try { ventana.localStorage?.removeItem(clave); return true; }
  catch { return false; }
}
