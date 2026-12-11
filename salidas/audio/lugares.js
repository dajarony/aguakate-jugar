/*
SUME DOCBLOCK

Nombre: lugares
Tipo: Salida

Entradas:
- El sonido (su AudioContext), las grabaciones, la salida de la música (para que
  el botón de la música también los calle) y, cada fotograma, la partida (solo
  lectura: adornos de la zona, mapa y posición del jugador).

Acciones:
- Sonidos de cada sitio en bucle: la fuente, el molino de agua, el molino de
  viento y el agua cercana (ríos y arroyos del mapa). Cada uno suena más
  fuerte cuanto más cerca está Aguakate y se apaga lejos (FOCOS).
- Si la grabación aún no ha llegado, no suena nada (no hay versión sintetizada).

Salidas:
- crearLugares(sonido, grabaciones, salida): { actualizar(partida) };
  volumenDe(distancia, foco): número entre 0 y foco.volumen.
*/

import { tipoCasilla } from '../../logica/mapa.js';

/** Cada sitio que suena: qué adorno (o 'agua': casillas de agua), su grabación, hasta dónde se oye y lo fuerte. */
export const FOCOS = Object.freeze([
  Object.freeze({ adorno: 'fuente', nombre: 'lugar-fuente', alcance: 7, volumen: 1.5 }),
  Object.freeze({ adorno: 'molinoAgua', nombre: 'lugar-molino-agua', alcance: 9, volumen: 1 }),
  Object.freeze({ adorno: 'molinoViento', nombre: 'lugar-molino-viento', alcance: 9, volumen: 0.8 }),
  Object.freeze({ adorno: 'agua', nombre: 'lugar-arroyo', alcance: 5, volumen: 1.2 }),
]);

/** Más fuerte cerca y nada a partir del alcance (curva suave). */
export function volumenDe(distancia, foco) {
  const f = Math.max(0, 1 - distancia / foco.alcance);
  return f * f * foco.volumen;
}

/** Distancia del jugador al agua más cercana (casillas de agua del mapa), o Infinity. */
function distanciaAlAgua(partida, alcance) {
  const { x, y } = partida.jugador;
  let mejor = Infinity;
  for (let cy = Math.floor(y - alcance); cy <= y + alcance; cy++) {
    for (let cx = Math.floor(x - alcance); cx <= x + alcance; cx++) {
      if (tipoCasilla(partida.mapa, cx, cy, false) !== 'water') continue;
      mejor = Math.min(mejor, Math.hypot(cx + 0.5 - x, cy + 0.5 - y));
    }
  }
  return mejor;
}

function distanciaA(partida, foco) {
  if (foco.adorno === 'agua') return partida.mapa ? distanciaAlAgua(partida, foco.alcance) : Infinity;
  let mejor = Infinity;
  for (const a of partida.adornos ?? []) {
    if (a.tipo === foco.adorno) mejor = Math.min(mejor, Math.hypot(a.x - partida.jugador.x, a.y - partida.jugador.y));
  }
  return mejor;
}

export function crearLugares(sonido, grabaciones, salida) {
  const sonando = new Map(); // nombre → { gan }
  let cuenta = 0;

  function bucle(a, foco) {
    const buffer = grabaciones.buffer(foco.nombre);
    const destino = salida();
    if (!buffer || !destino) return null;
    const fuente = a.createBufferSource(), gan = a.createGain();
    fuente.buffer = buffer;
    fuente.loop = true;
    gan.gain.value = 0.0001;
    fuente.connect(gan).connect(destino);
    fuente.start();
    const s = { gan };
    sonando.set(foco.nombre, s);
    return s;
  }

  return {
    actualizar(partida) {
      if (++cuenta % 6 || !salida()) return; // unas 10 veces por segundo, y solo cuando ya suena la música
      const a = sonido.contexto();
      if (!a) return;
      for (const foco of FOCOS) {
        const volumen = partida.activo ? volumenDe(distanciaA(partida, foco), foco) : 0;
        const s = sonando.get(foco.nombre) ?? (volumen > 0 ? bucle(a, foco) : null);
        if (s) s.gan.gain.setTargetAtTime(Math.max(0.0001, volumen), a.currentTime, 0.3);
      }
    },
  };
}
