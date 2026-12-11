/*
SUME DOCBLOCK

Nombre: temas
Tipo: Salida

Entradas:
- Ninguna.

Acciones:
- Tabla de la música de cada zona: tempo, escala, nota base, melodía (grados
  de la escala por corchea; null = silencio), bajo por compás y ambiente
  (pájaros, río). Una zona nueva = una entrada aquí. Si una zona no tiene
  tema, usa el de la aldea.

Salidas:
- TEMAS, temaDe(zona).
*/

const PENTATONICA_MAYOR = [0, 2, 4, 7, 9];
const PENTATONICA_MENOR = [0, 3, 5, 7, 10];
const DORICA = [0, 2, 3, 5, 7, 9, 10];

export const TEMAS = Object.freeze({
  aldea: Object.freeze({
    tempo: 84, base: 60, escala: PENTATONICA_MAYOR,
    // 4 compases de 8 corcheas; se repite. Tranquila y alegre.
    melodia: [0, null, 2, 3, 4, null, 3, 2, 1, null, 2, null, 0, null, null, null,
      2, null, 3, 4, 5, null, 4, 3, 2, null, 1, null, 0, null, null, null],
    bajo: [0, -3, -2, 0],
    pajaros: true, rio: 0.012,
  }),
  sendero: Object.freeze({
    tempo: 96, base: 57, escala: PENTATONICA_MENOR,
    melodia: [0, 2, 3, null, 4, 3, 2, null, 3, null, 4, 5, 4, null, 2, null,
      0, 2, 3, null, 4, 5, 6, null, 5, 4, 3, null, 2, null, null, null],
    bajo: [0, -2, -4, -3],
    pajaros: true, rio: 0.008,
  }),
  bosque: Object.freeze({
    tempo: 92, base: 62, escala: DORICA,
    melodia: [0, null, 2, 4, null, 3, 2, null, 4, null, 5, 6, null, 5, 4, null,
      2, null, 4, 3, null, 2, 1, null, 0, null, -1, 0, null, null, null, null],
    bajo: [0, -2, -3, -4],
    pajaros: false, rio: 0.006,
  }),
});

export function temaDe(zona) {
  return TEMAS[zona] ?? TEMAS.aldea;
}
