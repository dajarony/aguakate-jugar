/*
SUME DOCBLOCK

Nombre: efectos
Tipo: Salida

Entradas:
- Peticiones de efecto (estallido, número flotante, sacudida, destello, onda)
  con posición de mundo, y dt para envejecerlos.

Acciones:
- Guarda y hace evolucionar los efectos puramente visuales: partículas
  (puntos y hojas), números de daño, sacudida de pantalla, destello de
  pantalla, ondas expansivas, despedidas (animación de derrota de un enemigo)
  los rayos que saltan de enemigo en enemigo (o caen del cielo), las marcas
  que deja una explosión en el suelo y las columnas de luz.
  No afectan a la jugabilidad.

Salidas:
- crearEfectos(), estallido(), numeroFlotante(), sacudir(), destellar(),
  fundir(), cortar(), despedir(), animar(), onda(), rayo(), marca(), columna(), actualizarEfectos(),
  desplazamientoSacudida().
*/

const GRAVEDAD = 3;
const MAX_PARTICULAS = 400;

export function crearEfectos() {
  return { particulas: [], numeros: [], ondas: [], cortes: [], despedidas: [], animados: [], rayos: [], marcas: [], columnas: [], sacudida: 0, destello: null, fundido: null };
}

export function estallido(ef, x, y, { color = '#fff5a0', cantidad = 12, fuerza = 1, forma = 'punto' } = {}) {
  for (let i = 0; i < cantidad && ef.particulas.length < MAX_PARTICULAS; i++) {
    const a = i * Math.PI * 2 / cantidad + Math.random() * 0.4;
    const v = (1 + Math.random() * 2) * fuerza;
    const vida = 0.6 + Math.random() * 0.5;
    ef.particulas.push({
      x, y, z: 0.2, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vz: Math.random() * 1.5 + 1,
      vida, max: vida, color, forma, giro: Math.random() * 6, vgiro: (Math.random() - 0.5) * 14,
    });
  }
}

export function numeroFlotante(ef, x, y, contenido, color = '#fff3b0') {
  ef.numeros.push({ x, y, z: 0.9, contenido, color, vida: 0.8, max: 0.8 });
}

export function sacudir(ef, fuerza) {
  ef.sacudida = Math.max(ef.sacudida, fuerza);
}

export function destellar(ef, color, duracion = 0.25) {
  ef.destello = { color, vida: duracion, max: duracion };
}

/** Pantalla en negro que se aclara (al cambiar de zona). */
export function fundir(ef, duracion = 0.5) {
  ef.fundido = { vida: duracion, max: duracion };
}

/** Marca de corte (una raya blanca que se abre y se apaga) sobre lo golpeado. */
export function cortar(ef, x, y, angulo) {
  ef.cortes.push({ x, y, angulo, vida: 0.22, max: 0.22 });
}

/** Efecto dibujado de una sola vez (p. ej. el estallido de la magia): dura «duracion» segundos. */
export function animar(ef, x, y, nombre, { alto = 40, z = 0.5, duracion = 0.3, ancla = 0.5 } = {}) {
  ef.animados.push({ x, y, z, nombre, alto, ancla, t: 0, duracion });
}

/** Despedida de un enemigo derrotado: su animación de «derrota» se reproduce una vez donde cayó. */
export function despedir(ef, x, y, tipo, duracion) {
  ef.despedidas.push({ x, y, tipo, t: 0, duracion });
}

/** Marca en el suelo tras una explosión (quemado, escarcha, tierra…): se queda un rato y se desvanece. */
export function marca(ef, x, y, { color = '#2b1a10', borde = null, radio = 1.2, duracion = 2.5 } = {}) {
  ef.marcas.push({ x, y, color, borde, radio, giro: Math.random() * 6, vida: duracion, max: duracion });
}

/** Columna de luz que sube del suelo y se apaga (poder demoledor). */
export function columna(ef, x, y, { color = '#c9a2ff', ancho = 46, duracion = 0.6 } = {}) {
  ef.columnas.push({ x, y, color, ancho, vida: duracion, max: duracion });
}

/** Rayo en zigzag que une varios puntos (de enemigo en enemigo; con z, desde el cielo) y se apaga enseguida. */
export function rayo(ef, puntos, duracion = 0.3) {
  ef.rayos.push({ puntos, vida: duracion, max: duracion });
}

/** grosor: del trazo; relleno: además un disco que se apaga (el golpe de la explosión). */
export function onda(ef, x, y, { color = '#fff6b0', radio = 1.6, duracion = 0.4, grosor = 4, relleno = false } = {}) {
  ef.ondas.push({ x, y, color, radio, grosor, relleno, vida: duracion, max: duracion });
}

function moverParticula(q, dt) {
  q.x += q.vx * dt;
  q.y += q.vy * dt;
  q.z = Math.max(0.02, q.z + q.vz * dt);
  q.vz -= GRAVEDAD * dt;
  q.giro += q.vgiro * dt;
  q.vida -= dt;
}

export function actualizarEfectos(ef, dt) {
  for (const q of ef.particulas) moverParticula(q, dt);
  ef.particulas = ef.particulas.filter(q => q.vida > 0);
  for (const n of ef.numeros) { n.z += dt * 1.1; n.vida -= dt; }
  ef.numeros = ef.numeros.filter(n => n.vida > 0);
  for (const c of ef.cortes) c.vida -= dt;
  ef.cortes = ef.cortes.filter(c => c.vida > 0);
  for (const d of ef.despedidas) d.t += dt;
  ef.despedidas = ef.despedidas.filter(d => d.t < d.duracion);
  for (const a of ef.animados) a.t += dt;
  ef.animados = ef.animados.filter(a => a.t < a.duracion);
  for (const o of ef.ondas) o.vida -= dt;
  ef.ondas = ef.ondas.filter(o => o.vida > 0);
  for (const r of ef.rayos) r.vida -= dt;
  ef.rayos = ef.rayos.filter(r => r.vida > 0);
  for (const m of ef.marcas) m.vida -= dt;
  ef.marcas = ef.marcas.filter(m => m.vida > 0);
  for (const c of ef.columnas) c.vida -= dt;
  ef.columnas = ef.columnas.filter(c => c.vida > 0);
  ef.sacudida = Math.max(0, ef.sacudida - dt * 40);
  if (ef.destello && (ef.destello.vida -= dt) <= 0) ef.destello = null;
  if (ef.fundido && (ef.fundido.vida -= dt) <= 0) ef.fundido = null;
}

export function desplazamientoSacudida(ef) {
  if (ef.sacudida <= 0) return { x: 0, y: 0 };
  return { x: (Math.random() * 2 - 1) * ef.sacudida, y: (Math.random() * 2 - 1) * ef.sacudida };
}
