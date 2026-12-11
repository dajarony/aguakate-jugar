/*
SUME DOCBLOCK

Nombre: datos/zonas/indice
Tipo: Lógica

Entradas:
- Las definiciones de cada zona (un archivo por zona en esta carpeta).

Acciones:
- Reúne las zonas del Primer Mundo y dice en cuál empieza la partida.
  Una zona nueva = un archivo nuevo + una línea en ZONAS.

  Forma de una zona:
    id, nombre, mapa (filas de texto, leyenda en datos/mundo.js),
    inicio {x, y}, salidas [{ zona, desde [x, y], hasta [x, y], llegada {x, y} }],
    enemigos [{ tipo, x, y }], runas [{ x, y }], cofre {x, y} | null,
    vecinos [{ id, x, y }], adornos [{ tipo, x, y, solido?, voltear? }],
    limiteMenores? (x máxima para enemigos menores),
    mecanismos? (ver logica/mecanismos.js), tema? ('templo': muros del templo).

Salidas:
- ZONAS (por id), ZONA_INICIAL.
*/

import { ALDEA } from './aldea.js';
import { SENDERO } from './sendero.js';
import { BOSQUE } from './bosque.js';
import { RING } from './ring.js';
import { PRUEBAS } from './pruebas.js';
import { TEMPLO } from './templo.js';

export const ZONAS = Object.freeze({
  [ALDEA.id]: ALDEA,
  [SENDERO.id]: SENDERO,
  [BOSQUE.id]: BOSQUE,
  [RING.id]: RING, // arena de pruebas: ninguna zona lleva aquí; se entra con ?ring=<tipos>
  [PRUEBAS.id]: PRUEBAS, // sala de mecanismos: ninguna zona lleva aquí; se entra con ?zona=pruebas
  [TEMPLO.id]: TEMPLO,   // Templo de la Raíz (editor de mazmorras): de momento se entra con ?zona=templo
});

export const ZONA_INICIAL = ALDEA.id;
