/*
SUME DOCBLOCK

Nombre: boton-musica
Tipo: Entrada

Entradas:
- El botón #btn-musica del HUD, la ventana (localStorage) y la música.

Acciones:
- Al tocar el botón silencia o activa la música y el ambiente, cambia su
  icono y recuerda la elección en este dispositivo (si el navegador lo permite).

Salidas:
- conectarBotonMusica(documento, ventana, musica): void.
*/

const CLAVE = 'aguakate-musica-silenciada';

function leer(ventana) {
  try { return ventana.localStorage?.getItem(CLAVE) === '1'; } catch { return false; }
}

function guardar(ventana, valor) {
  try { ventana.localStorage?.setItem(CLAVE, valor ? '1' : '0'); } catch { /* sin almacenamiento: no pasa nada */ }
}

export function conectarBotonMusica(documento, ventana, musica) {
  const boton = documento.getElementById('btn-musica');
  const pintar = () => { boton.textContent = musica.silenciada() ? '🔇' : '♪'; };
  musica.silenciar(leer(ventana));
  pintar();
  boton.addEventListener('pointerdown', e => {
    e.preventDefault?.();
    musica.silenciar(!musica.silenciada());
    guardar(ventana, musica.silenciada());
    pintar();
  });
}
