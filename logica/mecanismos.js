/*
SUME DOCBLOCK

Nombre: mecanismos
Tipo: Lógica

Entradas:
- La zona (su lista `mecanismos`, ver datos/zonas/pruebas.js), lo guardado
  de una visita anterior y, cada paso, la partida y dt.

Acciones:
- Mecanismos de mazmorra:
  · losa: se hunde con el aguacate o con un bloque encima. `fija`: ya no
    sube; `tiempo`: sigue hundida esos segundos después de bajarse.
  · palanca: cambia con ✋ o con un tajo de espada (`activa` para empezar echada).
  · reja: cierra el paso; se abre cuando están activas todas las señales de
    `abre`, o con llave si es una cerradura (`llave`: true = llave pequeña,
    que se gasta; 'grande' = la llave grande, que se queda). Nunca se cierra
    encima del aguacate, de un enemigo o de un bloque.
  · bloque: ver bloques.js (✋ lo agarra para empujar o tirar; en el agua se hunde y hace de puente).
  · estatua: ✋ la gira un cuarto de vuelta; activa cuando `mira` = `objetivo`
    (0: +x, 1: +y, 2: −x, 3: −y).
  · tronco: cuelga sobre su casilla y se balancea a lo largo de `eje`
    (`amplitud` casillas, `periodo` segundos); si da al aguacate, le hiere y
    le empuja hacia donde va.
  · cofre: aparece cuando están activas sus señales `aparece`; con ✋ da su
    premio (llave, llaveGrande, monedas o corazón).
  · trampa: al entrar en su rectángulo cierra las rejas de `cierra` y saca
    sus enemigos; cuando no queda ninguno vivo dentro, se resuelve.
  · secuencia: acertijo; sus `losas` hay que pisarlas en ese orden. Un
    error las apaga todas; acertar el orden entero la resuelve.
  · tablilla: piedra con una pista; ✋ la lee (sus `simbolos`).
  · pinchos: suben y bajan con `ritmo` (segundos), o bajan mientras estén
    activas sus señales `abre`; arriba, hieren al aguacate.
  · hierba: se corta con la espada; a veces suelta un corazón o una moneda,
    que se cogen al pasar por encima.
  Una señal es el id de otro mecanismo, activo si la losa está hundida, la
  palanca echada, la reja abierta, el cofre abierto o la trampa o la
  secuencia resueltas. '!id' es lo contrario: activa si esa pieza no lo está.
- Rehace mapa.bloqueos (cajas de las piezas sólidas) para que esLibre las
  tenga en cuenta.

Salidas:
- prepararMecanismos(partida, zona, guardados?), actualizarMecanismos(partida, dt),
  usarMecanismo(partida): boolean, tocarConEspada(partida, alcanza),
  estaActivo(partida, id): boolean. Todo cambio se anuncia con eventos.
*/

import { MECANISMOS as M } from './datos/mecanismos.js';
import { JUGADOR } from './datos/jugador.js';
import { moverBloques, bloqueAgarrado, agarrar, soltar } from './bloques.js';
import { crearEnemigo } from './fabrica.js';
import { herirJugador } from './dano.js';
import { rellenarAgua, esLibre } from './mapa.js';
import { distancia } from './util.js';
import { emitir } from './eventos.js';
import { EVENTO } from '../contratos/eventos.js';

const ESTADO_INICIAL = Object.freeze({
  losa: { activa: false, resto: 0, aceptada: false },
  palanca: { activa: false },
  reja: { abierta: false, desbloqueada: false },
  bloque: { destino: null, empuje: 0, agarrado: false, hundido: false },
  estatua: { mira: 0, activa: false },
  tronco: { desvio: 0, vel: 0 },
  cofre: { visible: false, abierto: false },
  trampa: { iniciada: false, resuelta: false },
  secuencia: { hechas: 0, resuelta: false },
  pinchos: { arriba: true },
  hierba: { cortada: false },
});

const SOLIDOS = new Set(['bloque', 'palanca', 'tablilla', 'estatua']);

const PREMIOS = Object.freeze({
  llave: (partida, n) => { partida.llaves += n; },
  llaveGrande: partida => { partida.llaveGrande = true; },
  monedas: (partida, n) => { partida.monedas += n; },
  corazon: (partida, n) => { partida.jugador.vida = Math.min(JUGADOR.vida, partida.jugador.vida + n); },
});

const de = (partida, tipo) => partida.mecanismos.filter(m => m.tipo === tipo);
const pieza = (partida, id) => partida.mecanismos.find(m => m.id === id);
const encima = (p, m, holgura) => Math.abs(p.x - m.x) < holgura && Math.abs(p.y - m.y) < holgura;
const dentroDe = (p, t, margen = 0) =>
  p.x >= t.desde[0] - margen && p.x <= t.hasta[0] + margen && p.y >= t.desde[1] - margen && p.y <= t.hasta[1] + margen;

function crear(m) {
  return { ...ESTADO_INICIAL[m.tipo], ...m, ...(m.tipo === 'bloque' ? { inicio: { x: m.x, y: m.y } } : {}) };
}

/** Lo guardado al salir de la zona, sin lo que no puede quedarse a medias. */
function restaurar(m) {
  if (m.tipo === 'trampa' && !m.resuelta) return { ...m, iniciada: false }; // sus enemigos no se guardan
  if (m.tipo === 'bloque') return { ...m, ...(m.destino ?? {}), destino: null, empuje: 0, agarrado: false };
  if (m.tipo === 'losa' && m.tiempo) return { ...m, activa: false, resto: 0 };
  return m;
}

export function estaActivo(partida, id) {
  if (id.startsWith('!')) return !estaActivo(partida, id.slice(1));
  const m = pieza(partida, id);
  return Boolean(m && (m.activa || m.abierta || m.abierto || m.resuelta));
}

const todas = (partida, ids) => (ids ?? []).every(id => estaActivo(partida, id));

function solido(m) {
  if (m.tipo === 'reja') return !m.abierta;
  if (m.tipo === 'cofre') return m.visible;
  if (m.tipo === 'bloque') return !m.hundido;
  return SOLIDOS.has(m.tipo);
}

/** ¿Hay alguien o algo encima de la caja de esta pieza? */
function ocupada(partida, m) {
  const medio = M.medio[m.tipo];
  return encima(partida.jugador, m, medio + JUGADOR.radio)
    || partida.enemigos.some(e => e.vivo && encima(e, m, medio + 0.2))
    || de(partida, 'bloque').some(b => encima(b, m, medio + M.medio.bloque));
}

function rehacerBloqueos(partida) {
  const { bloqueos } = partida.mapa;
  bloqueos.length = 0;
  for (const m of partida.mecanismos) {
    if (!solido(m)) continue;
    if (m.tipo === 'cofre' && ocupada(partida, m)) continue; // si aparece encima de alguien, aún no estorba
    bloqueos.push({ x: m.x, y: m.y, medio: M.medio[m.tipo] });
  }
}

function rejasForzadas(partida) {
  return new Set(de(partida, 'trampa').filter(t => t.iniciada && !t.resuelta).flatMap(t => t.cierra ?? []));
}

function quiereAbrir(partida, reja, forzadas) {
  if (forzadas.has(reja.id)) return false;
  return reja.llave ? reja.desbloqueada : todas(partida, reja.abre);
}

export function prepararMecanismos(partida, zona, guardados = null) {
  partida.mecanismos = guardados ? guardados.map(restaurar) : (zona.mecanismos ?? []).map(crear);
  partida.sueltos = [];
  // Estado de partida sin avisos: lo que ya está abierto al llegar no «se abre».
  const forzadas = rejasForzadas(partida);
  for (const r of de(partida, 'reja')) r.abierta = quiereAbrir(partida, r, forzadas);
  for (const c of de(partida, 'cofre')) c.visible = c.visible || todas(partida, c.aparece);
  for (const e of de(partida, 'estatua')) e.activa = e.mira === e.objetivo;
  for (const b of de(partida, 'bloque')) if (b.hundido) rellenarAgua(partida.mapa, b.x, b.y);
  rehacerBloqueos(partida);
}

// --- Señales ---------------------------------------------------------------------

/** Hunde y sube las losas; devuelve los ids de las que se acaban de pisar. */
function pisarLosas(partida, dt) {
  const bloques = de(partida, 'bloque');
  const pisadas = [];
  for (const l of de(partida, 'losa')) {
    if (l.activa && l.fija) continue;
    const pisada = distancia(partida.jugador, l) < M.radioLosa || bloques.some(b => !b.destino && encima(b, l, 0.5));
    if (l.tiempo) l.resto = pisada ? l.tiempo : Math.max(0, l.resto - dt);
    const activa = pisada || l.resto > 0;
    if (activa === l.activa) continue;
    l.activa = activa;
    if (pisada) pisadas.push(l.id);
    emitir(partida, EVENTO.LOSA, { x: l.x, y: l.y, activa });
  }
  return pisadas;
}

function fallarSecuencia(partida, s, losa) {
  s.hechas = 0;
  for (const id of s.losas) pieza(partida, id).aceptada = false;
  emitir(partida, EVENTO.SECUENCIA, { x: losa.x, y: losa.y, paso: 'mal' });
}

function revisarSecuencias(partida, pisadas) {
  for (const s of de(partida, 'secuencia')) {
    for (const id of pisadas) {
      const losa = pieza(partida, id);
      if (s.resuelta || !s.losas.includes(id) || losa.aceptada) continue;
      if (id !== s.losas[s.hechas]) {
        fallarSecuencia(partida, s, losa);
        continue;
      }
      losa.aceptada = true;
      s.hechas += 1;
      if (s.hechas < s.losas.length) continue;
      s.resuelta = true;
      emitir(partida, EVENTO.SECUENCIA, { x: losa.x, y: losa.y, paso: 'bien' });
    }
  }
}

function revisarTrampas(partida) {
  for (const t of de(partida, 'trampa')) {
    if (t.resuelta) continue;
    if (!t.iniciada) {
      if (!dentroDe(partida.jugador, t)) continue;
      t.iniciada = true;
      partida.enemigos.push(...t.enemigos.map(e => crearEnemigo(e.tipo, e.x, e.y)));
      emitir(partida, EVENTO.TRAMPA, { x: partida.jugador.x, y: partida.jugador.y, paso: 'cierra' });
    } else if (!partida.enemigos.some(e => e.vivo && dentroDe(e, t, 1))) {
      t.resuelta = true;
      emitir(partida, EVENTO.TRAMPA, { x: partida.jugador.x, y: partida.jugador.y, paso: 'resuelta' });
    }
  }
}

function abrirRejas(partida) {
  const forzadas = rejasForzadas(partida);
  for (const r of de(partida, 'reja')) {
    const quiere = quiereAbrir(partida, r, forzadas);
    if (quiere === r.abierta || (!quiere && ocupada(partida, r))) continue; // no se cierra encima de nadie
    r.abierta = quiere;
    emitir(partida, EVENTO.REJA, { x: r.x, y: r.y, abierta: quiere });
  }
}

function mostrarCofres(partida) {
  for (const c of de(partida, 'cofre')) {
    if (c.visible || !todas(partida, c.aparece)) continue;
    c.visible = true;
    emitir(partida, EVENTO.APARECE, { x: c.x, y: c.y });
  }
}

function moverPinchos(partida) {
  for (const p of de(partida, 'pinchos')) {
    if (p.abre) p.arriba = !todas(partida, p.abre);
    else if (p.ritmo) p.arriba = (partida.tiempo + (p.desfase ?? 0)) % (2 * p.ritmo) < p.ritmo;
    if (p.arriba && encima(partida.jugador, p, M.medioPinchos)) herirJugador(partida, M.danoPinchos);
  }
}

/** Troncos: se balancean; el que da al aguacate le hiere y le empuja hacia donde iba. */
function balancearTroncos(partida) {
  const j = partida.jugador;
  for (const tr of de(partida, 'tronco')) {
    const fase = (partida.tiempo + (tr.desfase ?? 0)) * Math.PI * 2 / tr.periodo;
    tr.desvio = Math.sin(fase) * tr.amplitud;
    tr.vel = Math.cos(fase);
    const ejeX = tr.eje === 'x';
    const pos = ejeX ? tr.x + tr.desvio : tr.y + tr.desvio;
    const enEje = Math.abs((ejeX ? j.x : j.y) - pos), deLado = Math.abs((ejeX ? j.y - tr.y : j.x - tr.x));
    if (enEje > M.tronco.grosor || deLado > M.tronco.largo || j.inv > 0) continue;
    herirJugador(partida, M.tronco.dano);
    empujarJugador(partida, ejeX, Math.sign(tr.vel) || 1);
  }
}

function empujarJugador(partida, ejeX, sentido) {
  const j = partida.jugador;
  for (let paso = 0; paso < M.tronco.empujon; paso += 0.1) {
    const x = j.x + (ejeX ? sentido * 0.1 : 0), y = j.y + (ejeX ? 0 : sentido * 0.1);
    if (!esLibre(partida.mapa, x, y, JUGADOR.radio, partida.puertaAbierta)) return;
    j.x = x;
    j.y = y;
  }
}

// --- Premios ---------------------------------------------------------------------

function darPremio(partida, premio, lugar, cantidad = 1) {
  PREMIOS[premio]?.(partida, cantidad);
  emitir(partida, EVENTO.PREMIO, { x: lugar.x, y: lugar.y, premio, cantidad });
}

function recogerSueltos(partida) {
  partida.sueltos = partida.sueltos.filter(s => {
    if (distancia(partida.jugador, s) >= M.radioRecoger) return true;
    darPremio(partida, s.premio, s, s.cantidad);
    return false;
  });
}

export function actualizarMecanismos(partida, dt) {
  if (!partida.mecanismos.length) return;
  moverBloques(partida, dt);
  revisarSecuencias(partida, pisarLosas(partida, dt));
  revisarTrampas(partida);
  abrirRejas(partida);
  mostrarCofres(partida);
  moverPinchos(partida);
  balancearTroncos(partida);
  recogerSueltos(partida);
  rehacerBloqueos(partida);
}

// --- ✋ y espada ------------------------------------------------------------------

function accionarPalanca(partida, p) {
  p.activa = !p.activa;
  emitir(partida, EVENTO.PALANCA, { x: p.x, y: p.y, activa: p.activa });
}

function abrirCerradura(partida, r) {
  const grande = r.llave === 'grande';
  if (grande ? !partida.llaveGrande : partida.llaves <= 0) {
    emitir(partida, EVENTO.SIN_LLAVE, { x: r.x, y: r.y, grande });
    return;
  }
  if (!grande) partida.llaves -= 1; // la llave grande no se gasta
  r.desbloqueada = true; // la reja se abre en el paso siguiente (si no la cierra una trampa)
}

function girarEstatua(partida, e) {
  e.mira = (e.mira + 1) % 4;
  e.activa = e.mira === e.objetivo;
  emitir(partida, EVENTO.ESTATUA, { x: e.x, y: e.y, mira: e.mira, activa: e.activa });
}

const USOS = Object.freeze({
  estatua: { puede: () => true, usar: girarEstatua },
  palanca: { puede: () => true, usar: accionarPalanca },
  cofre: {
    puede: c => c.visible && !c.abierto,
    usar: (partida, c) => { c.abierto = true; darPremio(partida, c.premio, c, c.cantidad); },
  },
  reja: { puede: r => r.llave && !r.desbloqueada, usar: abrirCerradura },
  bloque: { puede: b => !b.destino && !b.hundido, usar: agarrar },
  tablilla: { puede: () => true, usar: (partida, t) => emitir(partida, EVENTO.TABLILLA, { x: t.x, y: t.y, simbolos: t.simbolos }) },
});

/** ✋: suelta el bloque agarrado o usa la pieza más cercana que se pueda usar. Devuelve true si había alguna. */
export function usarMecanismo(partida) {
  const llevado = bloqueAgarrado(partida);
  if (llevado) {
    if (!llevado.destino) soltar(partida, llevado);
    return true;
  }
  let elegido = null, mejor = M.radioUso;
  for (const m of partida.mecanismos) {
    const d = distancia(partida.jugador, m);
    if (d < mejor && USOS[m.tipo]?.puede(m)) { elegido = m; mejor = d; }
  }
  if (!elegido) return false;
  USOS[elegido.tipo].usar(partida, elegido);
  return true;
}

function cortarHierba(partida, h) {
  h.cortada = true;
  emitir(partida, EVENTO.HIERBA, { x: h.x, y: h.y });
  const suerte = partida.azar();
  const premio = suerte < M.probCorazon ? 'corazon' : suerte < M.probCorazon + M.probMoneda ? 'monedas' : null;
  if (premio) partida.sueltos.push({ premio, cantidad: 1, x: h.x, y: h.y });
}

/** Un tajo: echa las palancas y corta la hierba que alcanza (alcanza(pieza) lo decide combate.js). */
export function tocarConEspada(partida, alcanza) {
  for (const m of partida.mecanismos) {
    if (m.tipo === 'palanca' && alcanza(m)) accionarPalanca(partida, m);
    else if (m.tipo === 'hierba' && !m.cortada && alcanza(m)) cortarHierba(partida, m);
  }
}
