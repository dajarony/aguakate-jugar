/*
SUME DOCBLOCK

Nombre: grabaciones
Tipo: Salida

Entradas:
- La ventana (fetch), el sonido (su AudioContext) y assets/audio/indice.json
  ({ nombre: ruta del mp3 }, lo escribe tools/sonido_elevenlabs.mjs).

Acciones:
- Tras el primer toque del jugador (cuando ya hay audio), descarga y
  decodifica las grabaciones de ElevenLabs: músicas y efectos.
- Toca un efecto por su nombre. Si aún no ha llegado (o no existe, o no
  hay audio), dice que no para que suene la nota sintetizada de siempre.

Salidas:
- crearGrabaciones(ventana, sonido): { cargar(), tocar(nombre, volumen): boolean,
  buffer(nombre): AudioBuffer | null, salida(): GainNode | null }.
*/

const INDICE = './assets/audio/indice.json';
const VOLUMEN_EFECTOS = 0.5;

export function crearGrabaciones(ventana, sonido) {
  const buffers = new Map();
  let a = null, efectos = null, cargando = false;

  async function traer(nombre, ruta) {
    try {
      const respuesta = await ventana.fetch(ruta);
      if (!respuesta.ok) return;
      buffers.set(nombre, await a.decodeAudioData(await respuesta.arrayBuffer()));
    } catch {
      // Sin ese archivo: suena la nota sintetizada.
    }
  }

  async function cargar() {
    if (cargando || !ventana.fetch) return;
    cargando = true;
    try {
      a = sonido.contexto();
      if (!a) return;
      efectos = a.createGain();
      efectos.gain.value = VOLUMEN_EFECTOS;
      efectos.connect(a.destination);
      const respuesta = await ventana.fetch(INDICE);
      if (!respuesta.ok) return;
      const indice = await respuesta.json();
      // Primero los efectos (cortos), luego las músicas (largas).
      const orden = Object.entries(indice).sort(([x], [y]) => Number(x.startsWith('musica-')) - Number(y.startsWith('musica-')));
      for (const [nombre, ruta] of orden) await traer(nombre, './' + ruta);
    } catch {
      // Sin índice o sin audio: todo sigue sintetizado.
    }
  }

  function tocar(nombre, volumen = 1) {
    const buffer = buffers.get(nombre);
    if (!buffer || !a) return false;
    try {
      const fuente = a.createBufferSource(), gan = a.createGain();
      fuente.buffer = buffer;
      gan.gain.value = volumen;
      fuente.connect(gan).connect(efectos);
      fuente.start();
      return true;
    } catch {
      return false;
    }
  }

  return { cargar, tocar, buffer: nombre => buffers.get(nombre) ?? null, salida: () => efectos };
}
