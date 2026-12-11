/*
SUME DOCBLOCK

Nombre: charla (interfaz)
Tipo: Salida

Entradas:
- El documento, lo que dice un vecino ({ nombre, texto, cara }) y la partida
  (para saber si la charla sigue abierta) con el reloj.

Acciones:
- Muestra el cuadro de diálogo abajo: cara del vecino, su nombre y el texto
  escrito letra a letra. Se queda abierto mientras la lógica tenga la charla
  abierta (hasta pulsar ✋) y se oculta cuando se cierra.

Salidas:
- crearCharla(documento): { mostrar(contenido, ahora), refrescar(partida, ahora) }.
*/

const LETRAS_POR_SEGUNDO = 55;

export function crearCharla(documento) {
  const caja = documento.getElementById('charla');
  const cara = documento.getElementById('charla-cara');
  const nombre = documento.getElementById('charla-nombre');
  const texto = documento.getElementById('charla-texto');
  let actual = null;
  let inicio = 0;
  let escrito = -1;

  return {
    mostrar(contenido, ahora) {
      actual = contenido;
      inicio = ahora;
      escrito = -1;
      nombre.textContent = contenido.nombre ?? '';
      if (contenido.cara) cara.src = contenido.cara;
      cara.classList.toggle('oculto', !contenido.cara);
      caja.classList.remove('oculto');
    },
    refrescar(partida, ahora) {
      if (!partida.charla || !actual) {
        if (actual) caja.classList.add('oculto');
        actual = null;
        return;
      }
      const n = Math.min(actual.texto.length, Math.floor((ahora - inicio) * LETRAS_POR_SEGUNDO));
      if (n === escrito) return;
      escrito = n;
      texto.textContent = actual.texto.slice(0, n);
      caja.classList.toggle('completo', n >= actual.texto.length);
    },
  };
}
