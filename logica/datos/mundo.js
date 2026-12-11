/*
SUME DOCBLOCK

Nombre: datos/mundo
Tipo: Lógica

Entradas:
- Ninguna.

Acciones:
- Reglas comunes a todas las zonas: qué significa cada letra de los mapas
  (LEYENDA) y los radios de uso de runas, puerta, cofre y vecinos.
  Las zonas concretas viven en datos/zonas/.

Salidas:
- LEYENDA, RUNAS, PUERTA, COFRE, VECINOS, CHARLA.
*/

/**
 * Letra del mapa → { tipo lógico (colisión), suelo (aspecto), puente? }.
 * Tipos: grass (se anda), water, tree, wall, gate (bloquean; gate se abre).
 */
export const LEYENDA = Object.freeze({
  '.': { tipo: 'grass', suelo: 'cesped' },
  ',': { tipo: 'grass', suelo: 'camino' },
  ':': { tipo: 'grass', suelo: 'tierra' },
  '=': { tipo: 'grass', suelo: 'losa' },
  'R': { tipo: 'grass', suelo: 'runa' },  // losa con runa (en el templo; fuera, losa normal)
  '~': { tipo: 'water', suelo: 'agua' },
  'H': { tipo: 'grass', suelo: 'camino', puente: 'x' }, // puente que cruza a lo largo de x
  'V': { tipo: 'grass', suelo: 'camino', puente: 'y' },
  'T': { tipo: 'tree', suelo: 'cesped' },
  '#': { tipo: 'wall', suelo: 'losa' },
  'G': { tipo: 'gate', suelo: 'losa' },
});

export const RUNAS = Object.freeze({ radioUso: 1.3, radioPista: 0.7 });

export const PUERTA = Object.freeze({ radioAviso: 1.8 });

export const COFRE = Object.freeze({ radioUso: 1.45, vida: 2 });

export const CHARLA = Object.freeze({ minimo: 0.3 }); // segundos antes de poder cerrar una charla

export const VECINOS = Object.freeze({
  radioHablar: 1.35,
  radio: 0.35,          // cuerpo sólido
  paseo: 2.2,           // hasta dónde se alejan de su casa
  vel: 0.9,             // casillas por segundo al pasear
  esperaMin: 1.5, esperaMax: 4,
  pararCerca: 2.4,      // si el jugador está más cerca, se paran y le miran
});
