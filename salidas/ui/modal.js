/*
SUME DOCBLOCK

Nombre: modal
Tipo: Salida

Entradas:
- El documento y un contenido { titulo, mensaje, boton }.

Acciones:
- Muestra u oculta la ventana central (#overlay) con su título, mensaje y botón.

Salidas:
- mostrarModal(documento, contenido), ocultarModal(documento).
*/

export function mostrarModal(documento, { titulo, mensaje, boton }) {
  documento.getElementById('modal-title').textContent = titulo;
  documento.getElementById('modal-msg').textContent = mensaje;
  documento.getElementById('start').textContent = '▶ ' + boton;
  documento.getElementById('overlay').classList.remove('hidden');
}

export function ocultarModal(documento) {
  documento.getElementById('overlay').classList.add('hidden');
}
