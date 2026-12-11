/*
SUME DOCBLOCK

Nombre: combate
Tipo: Lógica

Entradas:
- La partida, el enemigo o jugador afectado, el daño y el origen del golpe.

Acciones:
- Tajo de espada en cono (también echa palancas y corta hierba, ver mecanismos.js), lanzamiento y vuelo de la magia (apuntada y
  guiada, ver apuntado.js), daño a enemigos según la fuente (espada o
  magia): inmunidades (oculto, rodando, intangible ante la espada),
  debilidades (pimiento x2 con magia), micropausa y retroceso. Al morir:
  el slime se divide y la colmena se lleva a sus abejas.
- Vestido de mago, la magia lleva el hechizo elegido y explota al chocar
  (con un enemigo o con una pared): fuego daña también a los de alrededor,
  hielo congela al enemigo y la enredadera atrapa a todos los cercanos
  (sin moverse ni atacar; el jefe, la mitad de tiempo). Los quemados arden
  un momento, pero siguen moviéndose. El rayo salta del tocado a los más
  cercanos y los electrocuta; la invocación abre un portal (portales.js).
  Cada magia tiene su coste y su velocidad (si no, los de MAGIA).

Salidas:
- atacar(), lanzarMagia(), moverDisparos(), golpearEnemigo(partida, e, dano, origen, fuente, hechizo?),
  hechizar(partida, e, tipo, segundos),
  herirJugador() (reexportado de dano.js).
  Todo cambio se anuncia con eventos (contratos/eventos.js).
*/

import { JUGADOR, ESPADA, MAGIA, HECHIZOS } from './datos/jugador.js';
import { ENEMIGOS, IA, IMPACTO, PROB_CURA } from './datos/enemigos.js';
import { esLibre } from './mapa.js';
import { buscarObjetivo, direccionHacia, guiarDisparo } from './apuntado.js';
import { distancia } from './util.js';
import { emitir } from './eventos.js';
import { crearEnemigo } from './fabrica.js';
import { herirJugador } from './dano.js';
import { tocarConEspada } from './mecanismos.js';

export { herirJugador };
import { EVENTO } from '../contratos/eventos.js';

function alcanzaEspada(j, e) {
  const d = distancia(j, e);
  const frente = ((e.x - j.x) * j.dir.x + (e.y - j.y) * j.dir.y) / Math.max(0.01, d);
  return d < ESPADA.alcance && (frente > ESPADA.conoMinimo || d < ESPADA.alcanceCerca);
}

export function atacar(partida) {
  const j = partida.jugador;
  if (j.cdEspada > 0) return;
  j.cdEspada = ESPADA.recarga;
  j.tajo = ESPADA.duracionTajo;
  let aciertos = 0;
  for (const e of [...partida.enemigos]) { // copia: los hijos que nacen de este tajo no lo reciben
    if (e.vivo && alcanzaEspada(j, e) && golpearEnemigo(partida, e, ESPADA.dano, j, 'espada')) aciertos++;
  }
  tocarConEspada(partida, m => alcanzaEspada(j, m));
  emitir(partida, EVENTO.TAJO, { x: j.x, y: j.y, dir: { ...j.dir }, acierto: aciertos > 0, arma: j.traje === 'mago' ? 'baston' : 'espada' });
}

export function lanzarMagia(partida) {
  const j = partida.jugador;
  if (j.cdMagia > 0) return;
  const hechizo = j.traje === 'mago' ? j.hechizo : null;
  const coste = HECHIZOS[hechizo]?.coste ?? MAGIA.coste;
  const velocidad = HECHIZOS[hechizo]?.velocidad ?? MAGIA.velocidad;
  if (j.mana < coste) {
    emitir(partida, EVENTO.SIN_ENERGIA);
    return;
  }
  j.mana -= coste;
  j.cdMagia = MAGIA.recarga;
  const objetivo = buscarObjetivo(partida);
  const dir = objetivo ? direccionHacia(j, objetivo) : j.dir;
  partida.disparos.push({
    x: j.x, y: j.y, z: MAGIA.altura,
    vx: dir.x * velocidad, vy: dir.y * velocidad,
    vida: MAGIA.duracion, objetivo, hechizo,
  });
  emitir(partida, EVENTO.DISPARO, { x: j.x, y: j.y, apuntado: objetivo !== null, hechizo });
}

const HECHIZO_JEFE = 0.5; // el jefe se suelta antes

/** Congela, atrapa o electrocuta: ni se mueve ni ataca (y pierde el ataque que estaba avisando). */
export function hechizar(partida, e, tipo, segundos) {
  const t = segundos * (ENEMIGOS[e.tipo].jefe ? HECHIZO_JEFE : 1);
  e.hechizo = { tipo, t: Math.max(t, e.hechizo?.tipo === tipo ? e.hechizo.t : 0) };
  e.aturdido = Math.max(e.aturdido, t);
  e.preaviso = 0;
  e.ataque = null;
}

/** El rayo salta del tocado al enemigo vivo más cercano que no haya tocado aún, «saltos» veces. */
function saltarRayo(partida, h, desde) {
  const puntos = [{ x: desde.x, y: desde.y }];
  const tocados = new Set([desde]);
  let actual = desde;
  for (let i = 0; i < h.saltos; i++) {
    const siguiente = partida.enemigos
      .filter(e => e.vivo && !tocados.has(e) && distancia(e, actual) < h.alcanceSalto)
      .sort((a, b) => distancia(a, actual) - distancia(b, actual))[0];
    if (!siguiente) break;
    tocados.add(siguiente);
    puntos.push({ x: siguiente.x, y: siguiente.y });
    golpearEnemigo(partida, siguiente, h.danoSalto, actual, 'magia', 'rayo');
    if (siguiente.vivo) hechizar(partida, siguiente, 'rayo', h.electrocuta);
    actual = siguiente;
  }
  if (puntos.length > 1) emitir(partida, EVENTO.RAYO, { x: desde.x, y: desde.y, puntos });
}

/** La magia del mago explota donde choca: el golpe al enemigo tocado (si hay) y lo de alrededor según el hechizo. */
function explotarHechizo(partida, disparo, tocado) {
  const h = HECHIZOS[disparo.hechizo];
  if (h.portal) { // la invocación no explota aún: abre un portal (portales.js)
    partida.portales.push({ x: disparo.x, y: disparo.y, t: 0 });
    emitir(partida, EVENTO.PORTAL, { x: disparo.x, y: disparo.y, alcance: h.portal.alcance });
    return;
  }
  const origen = { x: disparo.x - disparo.vx, y: disparo.y - disparo.vy };
  emitir(partida, EVENTO.EXPLOSION, { x: disparo.x, y: disparo.y, hechizo: disparo.hechizo, radio: h.radio });
  if (tocado) golpearEnemigo(partida, tocado, h.dano, origen, 'magia', disparo.hechizo);
  for (const e of [...partida.enemigos]) {
    if (!e.vivo || distancia(e, disparo) >= h.radio) continue;
    if (h.danoAlrededor && e !== tocado) golpearEnemigo(partida, e, h.danoAlrededor, disparo, 'magia', disparo.hechizo);
    if (h.atrapa) hechizar(partida, e, 'enredadera', h.atrapa);
    if (h.arde && e.vivo && !e.hechizo) e.hechizo = { tipo: 'fuego', t: h.arde }; // solo se ve: no lo para
  }
  if (h.congela && tocado?.vivo) hechizar(partida, tocado, 'hielo', h.congela);
  if (h.saltos && tocado) {
    if (tocado.vivo) hechizar(partida, tocado, 'rayo', h.electrocuta);
    saltarRayo(partida, h, tocado);
  }
}

function impactarDisparo(partida, disparo) {
  for (const e of partida.enemigos) {
    if (!e.vivo || distancia(e, disparo) >= MAGIA.radioImpacto) continue;
    const origen = { x: disparo.x - disparo.vx, y: disparo.y - disparo.vy };
    if (disparo.hechizo) explotarHechizo(partida, disparo, e);
    else golpearEnemigo(partida, e, MAGIA.dano, origen, 'magia');
    disparo.vida = 0;
    return;
  }
}

export function moverDisparos(partida, dt) {
  for (const s of partida.disparos) {
    guiarDisparo(s, dt);
    s.x += s.vx * dt;
    s.y += s.vy * dt;
    s.vida -= dt;
    if (!esLibre(partida.mapa, s.x, s.y, MAGIA.radioChoque, partida.puertaAbierta)) {
      s.vida = 0;
      if (s.hechizo) explotarHechizo(partida, s, null); // la magia del mago también estalla contra la pared
    }
    if (s.vida > 0) impactarDisparo(partida, s);
  }
  partida.disparos = partida.disparos.filter(s => s.vida > 0);
}

/** Empuja al enemigo lejos del origen; el peso de cada tipo decide cuánto. */
function empujar(e, origen) {
  const d = Math.max(0.01, distancia(e, origen));
  const fuerza = ENEMIGOS[e.tipo].retroceso / IMPACTO.duracionRetroceso;
  e.retroceso = { x: (e.x - origen.x) / d * fuerza, y: (e.y - origen.y) / d * fuerza };
  e.tRetroceso = IMPACTO.duracionRetroceso;
}

function dividir(partida, e) {
  const { tipo, cantidad } = ENEMIGOS[e.tipo].hijos;
  for (let i = 0; i < cantidad; i++) {
    const angulo = i * Math.PI * 2 / cantidad;
    const hijo = crearEnemigo(tipo, e.x + Math.cos(angulo) * 0.35, e.y + Math.sin(angulo) * 0.35);
    hijo.cdAtaque = 0.8;
    hijo.aturdido = 0.3;
    partida.enemigos.push(hijo);
  }
  emitir(partida, EVENTO.DIVISION, { x: e.x, y: e.y });
}

function caerHijos(partida, e) {
  for (const h of partida.enemigos) {
    if (!h.vivo || h.padre !== e) continue;
    h.vivo = false;
    emitir(partida, EVENTO.ENEMIGO_DERROTADO, { x: h.x, y: h.y, enemigo: h.tipo, jefe: false });
  }
}

function efectosAlMorir(partida, e) {
  if (ENEMIGOS[e.tipo].hijos) dividir(partida, e);
  caerHijos(partida, e);
}

function derrotarEnemigo(partida, e) {
  const jefe = Boolean(ENEMIGOS[e.tipo].jefe);
  e.vivo = false;
  emitir(partida, EVENTO.ENEMIGO_DERROTADO, { x: e.x, y: e.y, enemigo: e.tipo, jefe });
  efectosAlMorir(partida, e);
  if (jefe) {
    partida.ganado = true;
    partida.activo = false;
    emitir(partida, EVENTO.VICTORIA);
    return;
  }
  if (partida.azar() < PROB_CURA) {
    const j = partida.jugador;
    j.vida = Math.min(JUGADOR.vida, j.vida + 1);
    emitir(partida, EVENTO.CURACION, { x: j.x, y: j.y, cantidad: 1 });
  }
}

function inmune(e, fuente) {
  if (e.estado === 'oculto' || e.estado === 'rodando') return true;
  return fuente === 'espada' && e.intangible > 0;
}

/** Devuelve true si el golpe entró. fuente: 'espada' | 'magia'; hechizo: la magia del mago, si la hay. */
export function golpearEnemigo(partida, e, dano, origen, fuente = 'espada', hechizo = null) {
  if (!e.vivo || e.inv > 0) return false;
  if (inmune(e, fuente)) {
    emitir(partida, EVENTO.REBOTE, { x: e.x, y: e.y });
    return false;
  }
  dano *= ENEMIGOS[e.tipo].debilidad?.[fuente] ?? 1;
  e.vida = Math.max(0, e.vida - dano);
  e.inv = IA.invTrasGolpe;
  e.aturdido = IA.aturdimiento;
  empujar(e, origen);
  partida.pausaImpacto = IMPACTO.pausa;
  emitir(partida, EVENTO.GOLPE, { x: e.x, y: e.y, dano, enemigo: e.tipo, jefe: Boolean(ENEMIGOS[e.tipo].jefe), fuente, hechizo, desde: { x: origen.x, y: origen.y } });
  if (e.vida === 0) derrotarEnemigo(partida, e);
  return true;
}
