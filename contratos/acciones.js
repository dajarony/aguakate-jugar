/*
SUME DOCBLOCK

Nombre: acciones
Tipo: Contrato

Entradas:
- Ninguna.

Acciones:
- Define los nombres de las acciones que la entrada entrega a la lógica.

Salidas:
- ACCION: objeto congelado con atacar, magia, usar y esquivar; y, vestido de
  mago, lanzar una magia concreta (fuego, hielo, enredadera, rayo,
  invocación: la elige y la lanza) o pasar a la siguiente sin lanzar.
*/

export const ACCION = Object.freeze({
  ATACAR: 'atacar',
  MAGIA: 'magia',
  USAR: 'usar',
  ESQUIVAR: 'esquivar',
  FUEGO: 'fuego',
  HIELO: 'hielo',
  ENREDADERA: 'enredadera',
  RAYO: 'rayo',
  INVOCACION: 'invocacion',
  CAMBIAR_HECHIZO: 'cambiar-hechizo',
});
