/*
SUME DOCBLOCK

Nombre: teclado
Tipo: Entrada

Entradas:
- Eventos keydown / keyup del documento y blur de la ventana.

Acciones:
- Traduce teclas a direcciones y acciones según las tablas TECLAS_*.
  R pide reiniciar la partida. Vestido de mago: Q pasa a la siguiente magia
  y 1 a 5 lanzan fuego, hielo, enredadera, rayo o invocación.

Salidas:
- conectarTeclado(documento, ventana, controles, alReiniciar): void.
*/

import { ACCION } from '../contratos/acciones.js';

const TECLAS_DIRECCION = Object.freeze({
  ArrowUp: 'up', KeyW: 'up',
  ArrowDown: 'down', KeyS: 'down',
  ArrowLeft: 'left', KeyA: 'left',
  ArrowRight: 'right', KeyD: 'right',
});

const TECLAS_ACCION = Object.freeze({
  Space: ACCION.ATACAR, KeyJ: ACCION.ATACAR,
  KeyK: ACCION.MAGIA,
  KeyE: ACCION.USAR,
  ShiftLeft: ACCION.ESQUIVAR, ShiftRight: ACCION.ESQUIVAR,
  KeyQ: ACCION.CAMBIAR_HECHIZO,
  Digit1: ACCION.FUEGO, Digit2: ACCION.HIELO, Digit3: ACCION.ENREDADERA, Digit4: ACCION.RAYO, Digit5: ACCION.INVOCACION,
});

const TECLA_REINICIAR = 'KeyR';

export function conectarTeclado(documento, ventana, controles, alReiniciar) {
  documento.addEventListener('keydown', e => {
    const direccion = TECLAS_DIRECCION[e.code];
    const accion = TECLAS_ACCION[e.code];
    if (direccion) controles.direcciones.add(direccion);
    else if (accion && !e.repeat) controles.acciones.add(accion);
    else if (e.code === TECLA_REINICIAR && !e.repeat) alReiniciar();
    else return;
    e.preventDefault();
  });
  documento.addEventListener('keyup', e => {
    const direccion = TECLAS_DIRECCION[e.code];
    if (direccion) controles.direcciones.delete(direccion);
  });
  ventana.addEventListener('blur', () => controles.direcciones.clear());
}
