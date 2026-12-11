/*
SUME DOCBLOCK

Nombre: dialogo
Tipo: Salida

Entradas:
- El elemento #speech, una frase { texto, segundos } y el reloj.

Acciones:
- Muestra la frase del aguacate en el bocadillo y la oculta cuando caduca.

Salidas:
- crearDialogo(elemento): { decir(frase, ahora), refrescar(ahora) }.
*/

export function crearDialogo(elemento) {
  let hasta = 0;
  return {
    decir({ texto, segundos }, ahora) {
      elemento.textContent = texto;
      elemento.classList.add('show');
      hasta = ahora + segundos;
    },
    refrescar(ahora) {
      if (ahora > hasta) elemento.classList.remove('show');
    },
  };
}
