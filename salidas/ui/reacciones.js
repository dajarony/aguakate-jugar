/*
SUME DOCBLOCK

Nombre: reacciones (interfaz)
Tipo: Salida

Entradas:
- El documento, el diálogo, un evento de la lógica y el reloj.

Acciones:
- Traduce el evento al cuadro de diálogo (si es una charla con un vecino),
  a una frase suelta (FRASES) o a la ventana de victoria/derrota (MODALES).

Salidas:
- reaccionarInterfaz(documento, { dialogo, charla }, evento, ahora): void.
*/

import { FRASES, MODALES, textoCharla } from './textos.js';
import { ASPECTO_VECINOS } from '../render/aspecto.js';
import { mostrarModal } from './modal.js';

const CARA_AGUAKATE = './assets/sprites/aguacate/cara-feliz.webp';

function caraDe(quien) {
  if (quien === 'aguakate') return CARA_AGUAKATE;
  const sprite = ASPECTO_VECINOS[quien]?.sprite;
  return sprite ? `./assets/sprites/${sprite}.webp` : null;
}

export function reaccionarInterfaz(documento, { dialogo, charla }, evento, ahora) {
  if (evento.charla) {
    charla.mostrar({ ...textoCharla(evento), cara: caraDe(evento.habla ?? evento.vecino) }, ahora); // habla: quién dice esta página
    return;
  }
  const frase = FRASES[evento.tipo]?.(evento);
  if (frase) dialogo.decir(frase, ahora);
  const modal = MODALES[evento.tipo];
  if (modal) mostrarModal(documento, modal);
}
