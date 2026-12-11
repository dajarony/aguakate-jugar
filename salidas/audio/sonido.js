/*
SUME DOCBLOCK

Nombre: sonido
Tipo: Salida

Entradas:
- La ventana (para WebAudio) y notas { frecuencia, duracion, onda, volumen }.

Acciones:
- Toca tonos cortos sintetizados con un oscilador. Si el navegador no
  tiene audio, no hace nada. Crea el AudioContext al primer uso.

Salidas:
- crearSonido(ventana): { tocar(nota), contexto() } (contexto lo comparte la música).
*/

export function crearSonido(ventana) {
  let contexto = null;

  function abrir() {
    const Audio = ventana.AudioContext || ventana.webkitAudioContext;
    if (!Audio) return null;
    contexto ??= new Audio();
    if (contexto.state === 'suspended') contexto.resume();
    return contexto;
  }

  function tocar({ frecuencia = 440, duracion = 0.08, onda = 'sine', volumen = 0.045 }) {
    try {
      const a = abrir();
      if (!a) return;
      const osc = a.createOscillator(), gan = a.createGain();
      osc.type = onda;
      osc.frequency.setValueAtTime(frecuencia, a.currentTime);
      osc.frequency.exponentialRampToValueAtTime(Math.max(60, frecuencia * 0.66), a.currentTime + duracion);
      gan.gain.setValueAtTime(volumen, a.currentTime);
      gan.gain.exponentialRampToValueAtTime(0.001, a.currentTime + duracion);
      osc.connect(gan).connect(a.destination);
      osc.start();
      osc.stop(a.currentTime + duracion);
    } catch {
      // Sin audio disponible: el juego sigue en silencio.
    }
  }

  return { tocar, contexto: abrir };
}
