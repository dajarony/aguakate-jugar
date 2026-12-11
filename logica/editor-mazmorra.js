/*
SUME DOCBLOCK

Nombre: editor-mazmorra
Tipo: Lógica

Entradas:
- Una zona de mazmorra (datos/zonas/templo.js), el borrador guardado y las
  operaciones del propietario en el editor de mazmorras.

Acciones:
- Mantiene la mazmorra en edición: el mapa (filas de letras), el punto de
  salida, los mecanismos, los enemigos y los adornos (decoración). El historial es el del editor del
  mundo (guardarPaso, deshacer, rehacer, sobre `estado.actual`).
- Pinta casillas (muro, suelo, runa, césped, agua), pone piezas desde PLANTILLAS
  con un id nuevo, las cambia (CAMBIOS: girar, premio, ritmo…) y las conecta:
  la señal de una pieza se apunta en la lista de la que abre (CONEXION).
  Tocar otra vez la misma pieza la conecta al revés ('!id'), y una tercera
  vez la desconecta.
- Convierte el borrador en una zona jugable: los enemigos que caen dentro
  del rectángulo de una trampa pasan a ser los de esa trampa.
- Marca cada borrador con la huella de la mazmorra de la que salió: si el
  archivo cambia, el borrador viejo deja de valer.

Salidas:
- CLAVE_BORRADOR_MAZMORRA, LETRAS, PLANTILLAS, CONEXION, crearEstadoMazmorra,
  validarMazmorra, reiniciarMazmorra, pintar, poner, ponerAdorno, piezaEn, borrar, CAMBIABLES, cambiar,
  fijarSolucion, conectar,
  zonaDeBorrador, exportarMazmorra, avisosMazmorra, plantillaTemplo.
*/

import { guardarPaso } from './editor-mundo.js';

export const CLAVE_BORRADOR_MAZMORRA = 'aguakate-editor-mazmorra-v1';

// Pincel → letra del mapa (leyenda en datos/mundo.js).
export const LETRAS = Object.freeze({ muro: '#', suelo: '=', runa: 'R', cesped: '.', agua: '~' });

// Lo que se puede poner. `enemigo` va a la lista de enemigos; lo demás, a mecanismos.
export const PLANTILLAS = Object.freeze({
  losa: { tipo: 'losa' },
  losaTiempo: { tipo: 'losa', tiempo: 4 },
  losaGota: { tipo: 'losa', simbolo: 'gota' },
  losaBrote: { tipo: 'losa', simbolo: 'brote' },
  losaOlas: { tipo: 'losa', simbolo: 'olas' },
  losaHoja: { tipo: 'losa', simbolo: 'hoja' },
  palanca: { tipo: 'palanca' },
  reja: { tipo: 'reja', eje: 'x', abre: [] },
  cerradura: { tipo: 'reja', eje: 'x', llave: true },
  puertaGrande: { tipo: 'reja', eje: 'x', llave: 'grande' },
  bloque: { tipo: 'bloque' },
  estatua: { tipo: 'estatua', mira: 0, objetivo: 1 },
  pinchos: { tipo: 'pinchos' },
  pinchosRitmo: { tipo: 'pinchos', ritmo: 1 },
  tronco: { tipo: 'tronco', eje: 'y', amplitud: 1.3, periodo: 2.2 },
  cofre: { tipo: 'cofre', premio: 'monedas', cantidad: 5 },
  tablilla: { tipo: 'tablilla', simbolos: ['brote', 'hoja', 'olas', 'gota'] },
  hierba: { tipo: 'hierba' },
  acertijo: { tipo: 'secuencia', losas: [] },
  trampa: { tipo: 'trampa', cierra: [] },
  slime: { enemigo: 'slime' },
  tomate: { enemigo: 'tomato' },
  hongo: { enemigo: 'mushroom' },
  slimeAzul: { enemigo: 'slimeAzul' },
  slimeMorado: { enemigo: 'slimeMorado' },
  slimeRojo: { enemigo: 'slimeRojo' },
});

// Qué lista de cada pieza guarda las señales que la abren (o que cierra la trampa).
export const CONEXION = Object.freeze({ reja: 'abre', pinchos: 'abre', cofre: 'aparece', secuencia: 'losas', trampa: 'cierra' });
const SIN_REVES = new Set(['secuencia', 'trampa']); // sus listas no admiten '!id'
const DA_SENAL = new Set(['losa', 'palanca', 'reja', 'cofre', 'estatua', 'trampa', 'secuencia']);
const RADIO_TRAMPA = 3; // la trampa vigila un cuadrado de 7×7 casillas a su alrededor
const PREMIOS = Object.freeze([
  { premio: 'monedas', cantidad: 5 }, { premio: 'llave' }, { premio: 'llaveGrande' }, { premio: 'corazon', cantidad: 5 },
]);
const LIMITE = Object.freeze({ lado: 80, piezas: 600, enemigos: 120, adornos: 2000 });
const COPIAR = valor => JSON.parse(JSON.stringify(valor));
const numero = n => typeof n === 'number' && Number.isFinite(n);

/** Resumen corto (FNV-1a) de la mazmorra original. */
function huella(zona) {
  const texto = JSON.stringify([zona.mapa, zona.inicio, zona.mecanismos, zona.enemigos, zona.adornos]);
  let h = 0x811c9dc5;
  for (let i = 0; i < texto.length; i++) h = Math.imul(h ^ texto.charCodeAt(i), 0x01000193);
  return (h >>> 0).toString(16).padStart(8, '0');
}

/** Lo editable de una zona, sin congelar. Los enemigos de las trampas vuelven a la lista general. */
function listas(zona) {
  const mecanismos = COPIAR(zona.mecanismos ?? []);
  const deTrampas = mecanismos.filter(m => m.tipo === 'trampa').flatMap(t => t.enemigos ?? []);
  for (const t of mecanismos) if (t.tipo === 'trampa') delete t.enemigos;
  return { mapa: [...zona.mapa], inicio: { ...zona.inicio }, mecanismos, enemigos: [...COPIAR(zona.enemigos ?? []), ...COPIAR(deTrampas)], adornos: COPIAR(zona.adornos ?? []) };
}

export function validarMazmorra(valor, zona) {
  if (!valor || valor.zona !== zona.id || valor.base !== huella(zona)) return null;
  const { mapa, inicio, mecanismos, enemigos, adornos = [] } = valor;
  if (!Array.isArray(mapa) || !mapa.length || mapa.length > LIMITE.lado) return null;
  if (!mapa.every(f => typeof f === 'string' && f.length === mapa[0].length && f.length <= LIMITE.lado && [...f].every(c => Object.values(LETRAS).includes(c)))) return null;
  if (!inicio || !numero(inicio.x) || !numero(inicio.y)) return null;
  if (!Array.isArray(mecanismos) || mecanismos.length > LIMITE.piezas || !mecanismos.every(m => m && typeof m.tipo === 'string' && numero(m.x) && numero(m.y))) return null;
  if (!Array.isArray(enemigos) || enemigos.length > LIMITE.enemigos || !enemigos.every(e => e && typeof e.tipo === 'string' && numero(e.x) && numero(e.y))) return null;
  if (!Array.isArray(adornos) || adornos.length > LIMITE.adornos || !adornos.every(a => a && typeof a.tipo === 'string' && numero(a.x) && numero(a.y))) return null;
  return COPIAR({ mapa, inicio, mecanismos, enemigos, adornos });
}

export function crearEstadoMazmorra(zona, borrador = null) {
  const valido = validarMazmorra(borrador, zona);
  return { zona: zona.id, base: huella(zona), actual: valido ?? listas(zona), pasado: [], futuro: [], borradorViejo: Boolean(borrador) && !valido };
}

/** Vuelve a la mazmorra del archivo (un paso de historial). */
export function reiniciarMazmorra(estado, zona) {
  const antes = COPIAR(estado.actual);
  estado.actual = listas(zona);
  return guardarPaso(estado, antes);
}

const dentroMapa = (mapa, x, y) => y >= 0 && y < mapa.length && x >= 0 && x < mapa[0].length;

/** Cambia la letra de una casilla; false si no cambia nada. */
export function pintar(actual, x, y, letra) {
  if (!dentroMapa(actual.mapa, x, y) || actual.mapa[y][x] === letra) return false;
  const fila = actual.mapa[y];
  actual.mapa[y] = fila.slice(0, x) + letra + fila.slice(x + 1);
  return true;
}

function idNuevo(actual, tipo) {
  const usados = new Set(actual.mecanismos.map(m => m.id));
  let n = 1;
  while (usados.has(`${tipo}${n}`)) n++;
  return `${tipo}${n}`;
}

/** Pone una pieza de PLANTILLAS en la casilla; devuelve dónde quedó ({ lista, indice }). */
export function poner(actual, plantilla, x, y) {
  const p = PLANTILLAS[plantilla];
  if (!p) return null;
  if (p.enemigo) {
    actual.enemigos.push({ tipo: p.enemigo, x, y });
    return { lista: 'enemigos', indice: actual.enemigos.length - 1 };
  }
  const pieza = { ...COPIAR(p), x, y };
  if (pieza.tipo !== 'hierba') pieza.id = idNuevo(actual, pieza.tipo); // la hierba no da señales: no necesita nombre
  actual.mecanismos.push(pieza);
  return { lista: 'mecanismos', indice: actual.mecanismos.length - 1 };
}

/** Pone un adorno (decoración) en la casilla; `solido` es su radio si estorba al andar. */
export function ponerAdorno(actual, tipo, x, y, solido = 0) {
  actual.adornos.push(solido ? { tipo, x, y, solido } : { tipo, x, y });
  return { lista: 'adornos', indice: actual.adornos.length - 1 };
}

/** La pieza de la casilla (x, y): primero un enemigo cercano, luego la última pieza puesta allí. */
export function piezaEn(actual, x, y) {
  const e = actual.enemigos.findIndex(en => Math.hypot(en.x - x, en.y - y) < 0.6);
  if (e >= 0) return { lista: 'enemigos', indice: e };
  for (let i = actual.mecanismos.length - 1; i >= 0; i--) {
    const m = actual.mecanismos[i];
    if (Math.round(m.x) === Math.round(x) && Math.round(m.y) === Math.round(y)) return { lista: 'mecanismos', indice: i };
  }
  return null;
}

function siguientePremio(c) {
  const i = PREMIOS.findIndex(p => p.premio === c.premio);
  const nuevo = PREMIOS[(i + 1) % PREMIOS.length];
  delete c.cantidad;
  Object.assign(c, nuevo);
}

function siguienteLosa(l) {
  if (l.simbolo) return false;
  if (l.tiempo) { delete l.tiempo; l.fija = true; }
  else if (l.fija) delete l.fija;
  else l.tiempo = 4;
  return true;
}

// «⟳ Cambiar» según la pieza: gira, cambia de eje, de premio o de forma de funcionar.
const CAMBIOS = Object.freeze({
  estatua: e => { e.mira = (e.mira + 1) % 4; return true; },
  reja: r => { r.eje = r.eje === 'x' ? 'y' : 'x'; return true; },
  tronco: t => { t.eje = t.eje === 'x' ? 'y' : 'x'; return true; },
  palanca: p => { p.activa = !p.activa; if (!p.activa) delete p.activa; return true; },
  cofre: c => { siguientePremio(c); return true; },
  losa: siguienteLosa,
  pinchos: p => { if (p.ritmo) delete p.ritmo; else p.ritmo = 1; return true; },
});

export const CAMBIABLES = Object.freeze(Object.keys(CAMBIOS));

export function cambiar(pieza) {
  return CAMBIOS[pieza.tipo]?.(pieza) ?? false;
}

/** Quita la pieza elegida; si daba señal, también de las listas de las demás. */
export function borrar(actual, { lista, indice }) {
  const [quitada] = actual[lista].splice(indice, 1);
  if (!quitada?.id) return Boolean(quitada);
  for (const m of actual.mecanismos) {
    const clave = CONEXION[m.tipo];
    if (m[clave]) m[clave] = m[clave].filter(s => s !== quitada.id && s !== `!${quitada.id}`);
  }
  return true;
}

/** La estatua tendrá que mirar hacia donde mira ahora para estar bien. */
export function fijarSolucion(estatua) {
  if (estatua.tipo !== 'estatua' || estatua.objetivo === estatua.mira) return false;
  estatua.objetivo = estatua.mira;
  return true;
}

/** Conecta la señal de `fuente` a `destino`: normal → al revés → nada. Devuelve el estado nuevo. */
export function conectar(destino, fuente) {
  const clave = CONEXION[destino.tipo];
  if (!clave || !fuente.id || fuente === destino || !DA_SENAL.has(fuente.tipo)) return null;
  if (destino.tipo === 'trampa' && fuente.tipo !== 'reja') return null;  // la trampa solo cierra rejas
  if (destino.tipo === 'secuencia' && fuente.tipo !== 'losa') return null; // el acertijo solo lleva losas
  const lista = destino[clave] ?? (destino[clave] = []);
  const directa = lista.indexOf(fuente.id), reves = lista.indexOf(`!${fuente.id}`);
  if (directa >= 0) {
    if (SIN_REVES.has(destino.tipo)) { lista.splice(directa, 1); return 'nada'; }
    lista[directa] = `!${fuente.id}`;
    return 'reves';
  }
  if (reves >= 0) { lista.splice(reves, 1); return 'nada'; }
  lista.push(fuente.id);
  return 'normal';
}

const enTrampa = (t, e) => Math.abs(e.x - t.x) <= RADIO_TRAMPA + 0.5 && Math.abs(e.y - t.y) <= RADIO_TRAMPA + 0.5;

/** La zona jugable que sale del borrador. */
export function zonaDeBorrador(zona, actual) {
  const trampas = actual.mecanismos.filter(m => m.tipo === 'trampa');
  const libres = actual.enemigos.filter(e => !trampas.some(t => enTrampa(t, e)));
  const mecanismos = actual.mecanismos.map(m => (m.tipo !== 'trampa' ? COPIAR(m) : {
    ...COPIAR(m),
    desde: [m.x - RADIO_TRAMPA, m.y - RADIO_TRAMPA], hasta: [m.x + RADIO_TRAMPA, m.y + RADIO_TRAMPA],
    enemigos: actual.enemigos.filter(e => enTrampa(m, e) && trampas.find(t => enTrampa(t, e)) === m).map(e => ({ ...e })),
  }));
  return { ...zona, mapa: [...actual.mapa], inicio: { ...actual.inicio }, enemigos: COPIAR(libres), mecanismos, adornos: COPIAR(actual.adornos ?? []) };
}

export function exportarMazmorra(estado, fecha = new Date().toISOString()) {
  return { zona: estado.zona, fecha, base: estado.base, ...COPIAR(estado.actual) };
}

/** Problemas que el propietario debería ver (texto corto por aviso). */
export function avisosMazmorra(actual) {
  const avisos = [];
  const muro = (x, y) => actual.mapa[Math.round(y)]?.[Math.round(x)] === LETRAS.muro;
  if (muro(actual.inicio.x, actual.inicio.y)) avisos.push('la salida está en un muro');
  for (const m of actual.mecanismos) {
    if (muro(m.x, m.y)) avisos.push(`${m.id ?? m.tipo} está en un muro`);
    if (m.tipo === 'reja' && !m.llave && !m.abre?.length) avisos.push(`${m.id} no tiene nada que la abra`);
    if (m.tipo === 'secuencia' && !m.losas?.length) avisos.push(`${m.id} no tiene losas`);
  }
  return avisos;
}

/** Mazmorra vacía de 3×3 salas (7×7 casillas cada una) con puertas entre salas vecinas. */
export function plantillaTemplo() {
  const lado = 25;
  const filas = [];
  for (let y = 0; y < lado; y++) {
    let fila = '';
    for (let x = 0; x < lado; x++) {
      const muroX = x % 8 === 0, muroY = y % 8 === 0;
      const borde = x === 0 || y === 0 || x === lado - 1 || y === lado - 1;
      const puerta = !borde && ((muroX && !muroY && y % 8 === 4) || (muroY && !muroX && x % 8 === 4));
      fila += (muroX || muroY) && !puerta ? LETRAS.muro : LETRAS.suelo;
    }
    filas.push(fila);
  }
  return { mapa: filas, inicio: { x: 12, y: 20 }, mecanismos: [], enemigos: [] };
}
