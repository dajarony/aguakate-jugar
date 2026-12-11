/*
SUME DOCBLOCK

Nombre: comportamientos/indice
Tipo: Lógica

Entradas:
- El nombre de comportamiento que declara cada enemigo en datos/enemigos.js.

Acciones:
- Tabla nombre → módulo de comportamiento ({ actualizar, ataques }).
  Un comportamiento nuevo = un archivo en esta carpeta + una línea aquí.

Salidas:
- COMPORTAMIENTOS, comportamientoDe(enemigo).
*/

import { ENEMIGOS } from '../datos/enemigos.js';
import * as cuerpoACuerpo from './cuerpo-a-cuerpo.js';
import * as embestir from './embestir.js';
import * as esporas from './esporas.js';
import * as golpeSuelo from './golpe-suelo.js';
import * as emboscada from './emboscada.js';
import * as rodar from './rodar.js';
import * as fantasma from './fantasma.js';
import * as llamarada from './llamarada.js';
import * as colmena from './colmena.js';
import * as guardian from './guardian.js';

export const COMPORTAMIENTOS = Object.freeze({
  cuerpoACuerpo,
  dividirse: cuerpoACuerpo, // la división ocurre al morir (combate.js)
  embestir,
  esporas,
  golpeSuelo,
  emboscada,
  rodar,
  fantasma,
  llamarada,
  colmena,
  guardian,
});

export function comportamientoDe(e) {
  return COMPORTAMIENTOS[ENEMIGOS[e.tipo].comportamiento] ?? cuerpoACuerpo;
}
