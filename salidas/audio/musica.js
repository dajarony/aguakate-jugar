/*
SUME DOCBLOCK

Nombre: musica
Tipo: Salida

Entradas:
- El sonido (para usar su AudioContext) y, cada fotograma, la partida (zona
  actual y si hay enemigos cerca del jugador).

Acciones:
- Toca la música de la zona (temas.js) sintetizada con WebAudio: melodía
  suave, bajo y, si hay enemigos cerca, un tambor discreto. Programa las
  notas un poco por adelantado para que suene sin cortes.
- Ambiente: pájaros que cantan de vez en cuando y el murmullo del río
  (ruido filtrado). Al cambiar de zona cambia el tema sin cortes bruscos.
- Si ya hay música grabada con ElevenLabs para la zona (PISTAS; la del jefe
  cuando se pelea con él), suena esa en bucle, enlazando cada vuelta con un
  fundido, y la melodía sintetizada calla.
- Si hay ambiente grabado para la zona (AMBIENTES: pájaros, arroyo, bosque),
  suena en bucle y callan los pájaros y el río sintetizados.
- Se puede silenciar; sin WebAudio (pruebas) no hace nada.

Salidas:
- crearMusica(sonido, grabaciones?): { iniciar(), actualizar(partida), silenciar(bool), silenciada(), salida() };
  salida(): el volumen general de música y ambiente (null hasta iniciar), para los sonidos de cada sitio.
  pistaDe(partida): nombre de la música grabada que toca; ambienteDe(zona): el ambiente grabado o null.
*/

import { temaDe } from './temas.js';
import { buscarJefe } from '../../logica/jefe.js';

/** Música grabada de cada zona (las que no salen aquí usan la del sendero). */
const PISTAS = Object.freeze({ aldea: 'musica-aldea', sendero: 'musica-sendero', bosque: 'musica-bosque', templo: 'musica-templo', pruebas: 'musica-templo', ring: 'musica-jefe' });
/** Ambiente grabado de cada zona (las demás, sin ambiente grabado). */
const AMBIENTES = Object.freeze({ aldea: 'ambiente-aldea', sendero: 'ambiente-sendero', bosque: 'ambiente-bosque' });
// Salieron muy bajitos (medido: rms 0,004 la aldea, 0,012 el sendero, 0,009 el bosque): se igualan.
const VOLUMEN_AMBIENTE = Object.freeze({ 'ambiente-aldea': 5, 'ambiente-sendero': 2, 'ambiente-bosque': 2.5 });

export const ambienteDe = zona => AMBIENTES[zona] ?? null;
const CRUCE = 2;            // segundos de fundido entre vueltas y al cambiar de pista
const VOLUMEN_PISTA = 0.6;
const CERCA_DEL_JEFE = 9;

/** Qué música grabada toca: la del jefe si se pelea con él; si no, la de la zona. */
export function pistaDe(partida) {
  const jefe = buscarJefe(partida);
  if (jefe?.vivo && partida.puertaAbierta && Math.hypot(jefe.x - partida.jugador.x, jefe.y - partida.jugador.y) < CERCA_DEL_JEFE) return 'musica-jefe';
  return PISTAS[partida.zona] ?? 'musica-sendero';
}

const ADELANTO = 0.35;      // segundos programados por adelantado
const VOLUMEN = 0.55;
const midi = n => 440 * 2 ** ((n - 69) / 12);

function grado(tema, g) {
  const e = tema.escala, n = e.length;
  const octava = Math.floor(g / n);
  return tema.base + octava * 12 + e[((g % n) + n) % n];
}

export function crearMusica(sonido, grabaciones = null) {
  let a = null, maestro = null, ruido = null, rio = null;
  let pista = null; // { nombre, fuente, gan, fin }
  let ambiente = null, rioCallado = false; // ambiente: { nombre, fuente, gan }
  let tema = null, zonaActual = null, siguiente = 0, paso = 0, combate = false;
  let silencio = false, proximoPajaro = 0;

  function nota(frecuencia, cuando, duracion, { onda = 'triangle', volumen = 0.06, ataque = 0.02 } = {}) {
    const osc = a.createOscillator(), gan = a.createGain();
    osc.type = onda;
    osc.frequency.setValueAtTime(frecuencia, cuando);
    gan.gain.setValueAtTime(0.0001, cuando);
    gan.gain.exponentialRampToValueAtTime(volumen, cuando + ataque);
    gan.gain.exponentialRampToValueAtTime(0.0001, cuando + duracion);
    osc.connect(gan).connect(maestro);
    osc.start(cuando);
    osc.stop(cuando + duracion + 0.05);
  }

  function tambor(cuando) {
    const src = a.createBufferSource(), filtro = a.createBiquadFilter(), gan = a.createGain();
    src.buffer = ruido;
    filtro.type = 'lowpass';
    filtro.frequency.value = 180;
    gan.gain.setValueAtTime(0.25, cuando);
    gan.gain.exponentialRampToValueAtTime(0.0001, cuando + 0.18);
    src.connect(filtro).connect(gan).connect(maestro);
    src.start(cuando, Math.random(), 0.2);
  }

  function pajaro(cuando) {
    const veces = 2 + Math.floor(Math.random() * 3), base = 2200 + Math.random() * 1400;
    for (let i = 0; i < veces; i++) {
      const t = cuando + i * 0.11, osc = a.createOscillator(), gan = a.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(base, t);
      osc.frequency.exponentialRampToValueAtTime(base * 1.35, t + 0.06);
      gan.gain.setValueAtTime(0.0001, t);
      gan.gain.exponentialRampToValueAtTime(0.025, t + 0.015);
      gan.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);
      osc.connect(gan).connect(maestro);
      osc.start(t);
      osc.stop(t + 0.1);
    }
  }

  function crearRuido() {
    const buffer = a.createBuffer(1, a.sampleRate * 2, a.sampleRate);
    const datos = buffer.getChannelData(0);
    for (let i = 0; i < datos.length; i++) datos[i] = Math.random() * 2 - 1;
    return buffer;
  }

  function crearRio() {
    const src = a.createBufferSource(), filtro = a.createBiquadFilter(), gan = a.createGain();
    src.buffer = ruido;
    src.loop = true;
    filtro.type = 'bandpass';
    filtro.frequency.value = 700;
    filtro.Q.value = 0.6;
    gan.gain.value = 0;
    src.connect(filtro).connect(gan).connect(maestro);
    src.start();
    return gan;
  }

  /** Empieza una vuelta de la pista grabada en «cuando», con fundido de entrada. */
  function sonarPista(nombre, buffer, cuando) {
    const fuente = a.createBufferSource(), gan = a.createGain();
    fuente.buffer = buffer;
    gan.gain.setValueAtTime(0.0001, cuando);
    gan.gain.exponentialRampToValueAtTime(VOLUMEN_PISTA, cuando + CRUCE);
    fuente.connect(gan).connect(maestro);
    fuente.start(cuando);
    pista = { nombre, fuente, gan, fin: cuando + buffer.duration };
  }

  function apagarPista(cuando) {
    if (!pista) return;
    pista.gan.gain.setTargetAtTime(0.0001, cuando, CRUCE / 3);
    pista.fuente.stop(cuando + CRUCE * 2);
    pista = null;
  }

  /** Pone el ambiente grabado de la zona en bucle; devuelve false si no hay (suenan los pájaros y el río sintetizados). */
  function ambienteGrabado(zona, ahora) {
    const nombre = ambienteDe(zona);
    const buffer = nombre && grabaciones?.buffer(nombre);
    if (ambiente && ambiente.nombre !== (buffer ? nombre : null)) {
      ambiente.gan.gain.setTargetAtTime(0.0001, ahora, CRUCE / 3);
      ambiente.fuente.stop(ahora + CRUCE * 2);
      ambiente = null;
    }
    if (!buffer) return false;
    if (!ambiente) {
      const fuente = a.createBufferSource(), gan = a.createGain();
      fuente.buffer = buffer;
      fuente.loop = true; // ElevenLabs lo hizo en bucle sin corte
      gan.gain.setValueAtTime(0.0001, ahora);
      gan.gain.exponentialRampToValueAtTime(VOLUMEN_AMBIENTE[nombre] ?? 1, ahora + CRUCE);
      fuente.connect(gan).connect(maestro);
      fuente.start(ahora);
      ambiente = { nombre, fuente, gan };
    }
    return true;
  }

  /** Toca la música grabada que pide la partida; devuelve false si no hay (suena la sintetizada). */
  function grabada(partida, ahora) {
    const nombre = pistaDe(partida);
    const buffer = grabaciones?.buffer(nombre);
    if (!buffer) {
      apagarPista(ahora);
      return false;
    }
    if (pista?.nombre !== nombre) {
      apagarPista(ahora);
      sonarPista(nombre, buffer, ahora);
    } else if (ahora > pista.fin - CRUCE) { // la siguiente vuelta entra mientras la anterior se va
      const vieja = pista;
      sonarPista(nombre, buffer, ahora);
      vieja.gan.gain.setTargetAtTime(0.0001, ahora, CRUCE / 3);
    }
    return true;
  }

  function programar(ahora, conMelodia = true, conPajaros = true) {
    const corchea = 60 / tema.tempo / 2;
    while (siguiente < ahora + ADELANTO) {
      if (!conMelodia) { // la música grabada manda: solo avanza el reloj
        siguiente += corchea;
        paso++;
        continue;
      }
      const g = tema.melodia[paso % tema.melodia.length];
      if (g !== null && g !== undefined) nota(midi(grado(tema, g) + 12), siguiente, corchea * 1.8, { volumen: 0.05 });
      if (paso % 8 === 0) {
        const b = tema.bajo[Math.floor(paso / 8) % tema.bajo.length];
        nota(midi(grado(tema, b) - 12), siguiente, corchea * 7.5, { onda: 'sine', volumen: 0.07, ataque: 0.08 });
      }
      if (paso % 4 === 2) nota(midi(grado(tema, (paso % 8) / 2 + 2)), siguiente, corchea * 1.2, { onda: 'sine', volumen: 0.025 });
      if (combate && paso % 2 === 0) tambor(siguiente);
      siguiente += corchea;
      paso++;
    }
    if (conPajaros && tema.pajaros && ahora > proximoPajaro) {
      pajaro(ahora + 0.05);
      proximoPajaro = ahora + 2.5 + Math.random() * 5;
    }
  }

  return {
    iniciar() {
      if (a) return;
      try {
        a = sonido.contexto();
        if (!a) return;
        maestro = a.createGain();
        maestro.gain.value = silencio ? 0 : VOLUMEN;
        maestro.connect(a.destination);
        ruido = crearRuido();
        rio = crearRio();
        siguiente = a.currentTime + 0.1;
      } catch {
        a = null; // sin audio: el juego sigue en silencio
      }
    },
    actualizar(partida) {
      if (!a) return;
      const zona = partida.zona;
      combate = partida.enemigos.some(e => e.vivo && Math.hypot(e.x - partida.jugador.x, e.y - partida.jugador.y) < 6);
      const conAmbiente = ambienteGrabado(zona, a.currentTime);
      if (zona !== zonaActual || conAmbiente !== rioCallado) { // el río sintetizado calla si hay ambiente grabado
        if (zona !== zonaActual) {
          tema = temaDe(zona);
          paso = 0;
          siguiente = Math.max(siguiente, a.currentTime + 0.05);
        }
        zonaActual = zona;
        rioCallado = conAmbiente;
        rio.gain.setTargetAtTime(conAmbiente ? 0 : tema.rio, a.currentTime, 0.8);
      }
      programar(a.currentTime, !grabada(partida, a.currentTime), !conAmbiente);
    },
    silenciar(si) {
      silencio = si;
      if (maestro) maestro.gain.setTargetAtTime(si ? 0 : VOLUMEN, a.currentTime, 0.1);
    },
    silenciada: () => silencio,
    salida: () => maestro,
  };
}
