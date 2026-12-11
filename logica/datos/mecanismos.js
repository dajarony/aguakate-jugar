/*
SUME DOCBLOCK

Nombre: datos/mecanismos
Tipo: Lógica

Entradas:
- Ninguna.

Acciones:
- Números de los mecanismos de mazmorra (logica/mecanismos.js): tamaño de
  cada pieza sólida, radios de uso, cuánto hay que empujar un bloque y lo
  que suelta la hierba al cortarla; daño de los pinchos y de los troncos.

Salidas:
- MECANISMOS (objeto congelado).
*/

export const MECANISMOS = Object.freeze({
  // Media anchura de la caja sólida de cada pieza (casillas).
  medio: Object.freeze({ reja: 0.5, bloque: 0.45, cofre: 0.35, palanca: 0.22, tablilla: 0.3, estatua: 0.38 }),
  // Tronco que se balancea: le da al aguacate si está a menos de `grosor` en su eje y
  // de `largo` de lado; le quita `dano` y le empuja `empujon` casillas.
  tronco: Object.freeze({ grosor: 0.35, largo: 0.65, dano: 1, empujon: 1 }),
  medioPinchos: 0.42,    // los pinchos de arriba pinchan si el aguacate está así de cerca en cada eje
  danoPinchos: 1,
  radioUso: 1.35,        // ✋ alcanza palancas, cofres, cerraduras y bloques a esta distancia
  radioLosa: 0.42,       // el aguacate hunde la losa si su centro está así de cerca
  esperaEmpuje: 0.25,    // segundos andando contra un bloque para moverlo
  fuerzaEmpuje: 0.5,     // la dirección tiene que apuntar al bloque al menos así
  velBloque: 3.2,        // casillas por segundo al deslizarse
  radioRecoger: 0.55,    // se coge un premio suelto al pasar así de cerca
  probCorazon: 0.2,      // la hierba suelta un corazón…
  probMoneda: 0.3,       // …o una moneda
});
