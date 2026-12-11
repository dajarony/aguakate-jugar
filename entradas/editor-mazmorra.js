/*
SUME DOCBLOCK

Nombre: editor-mazmorra (entrada)
Tipo: Entrada

Entradas:
- Punteros, rueda, botones y almacenamiento del navegador; el Templo de la
  Raíz (logica/datos/zonas/templo.js).

Acciones:
- Abre el editor de mazmorras (?editor=mazmorra), aislado como el de la
  Aldea: cámara manual, zoom con pellizco o rueda, historial y borrador.
- Pinceles para pintar muro, suelo, losa con runa, césped y agua arrastrando el dedo.
- Paleta para poner piezas (losas, palancas, rejas, bloques, estatuas,
  espinas, troncos, cofres, acertijos, trampas…), enemigos y la decoración
  del templo (suelos, muros, puertas, columnas, bordes del abismo, luces…);
  se siguen poniendo hasta dejar de añadir.
- Toca una pieza para elegirla y arrástrala para moverla. ⟳ Cambiar la gira
  o cambia su forma de funcionar (a la decoración la voltea); 🎯 fija la solución de una estatua.
- 🔗 Conectar: con una reja, cofre, espinas, acertijo o trampa elegidos, toca
  las piezas que la abren (otra vez = al revés, otra más = nada). Las
  conexiones se ven como líneas: amarillas normales, rojas al revés.
- 🏁 Salida: dónde empieza el aguacate. ↓ Guardar descarga
  mazmorra-templo.json (se aplica con tools/aplicar_mazmorra.mjs) y ▶ Jugar
  aquí prueba el borrador (?editor=probar-mazmorra).

Salidas:
- iniciarEditorMazmorra(documento, ventana): { estado() }.
*/

import { TEMPLO } from '../logica/datos/zonas/templo.js';
import { crearPartida } from '../logica/partida.js';
import { estrenarZona } from '../logica/zonas.js';
import { crearEnemigo } from '../logica/fabrica.js';
import { guardarPaso, deshacer, rehacer } from '../logica/editor-mundo.js';
import {
  CLAVE_BORRADOR_MAZMORRA, LETRAS, PLANTILLAS, CONEXION, CAMBIABLES, crearEstadoMazmorra, reiniciarMazmorra,
  pintar, poner, ponerAdorno, borrar, cambiar, fijarSolucion, conectar, zonaDeBorrador, exportarMazmorra, avisosMazmorra,
} from '../logica/editor-mazmorra.js';
import { leerBorrador, escribirBorrador } from './editor-almacen.js';
import { crearLienzo, ajustarLienzo } from '../salidas/render/lienzo.js';
import { crearCamara } from '../salidas/render/camara.js';
import { dibujarEscena } from '../salidas/render/escena.js';
import { crearEfectos } from '../salidas/render/efectos.js';
import { cargarSprites } from '../salidas/render/sprites.js';
import { todosLosSprites, ASPECTO_ENEMIGOS, ASPECTO_ADORNOS } from '../salidas/render/aspecto.js';
import { PIEZAS_TEMPLO } from '../salidas/render/templo-piezas.js';
import { iso, desiso } from '../salidas/render/iso.js';

const COPIA = valor => JSON.parse(JSON.stringify(valor));
const LIMITES_ZOOM = [0.25, 2.8];
const RADIO_TRAMPA = 3;
const INVISIBLES = new Set(['secuencia', 'trampa']); // no tienen dibujo en el juego: se tocan por su rótulo

// Paleta: grupo → [plantilla, nombre, dibujo (sprite) o emoji].
const PALETA = [
  ['Losas', [
    ['losa', 'Losa', 'templo/losa-subida'], ['losaTiempo', 'Losa con tiempo', 'templo/losa-hundida'],
    ['losaGota', 'Losa gota', 'templo/losa-gota'], ['losaBrote', 'Losa brote', 'templo/losa-brote'],
    ['losaOlas', 'Losa olas', 'templo/losa-olas'], ['losaHoja', 'Losa hoja', 'templo/losa-hoja'],
  ]],
  ['Abrir y cerrar', [
    ['palanca', 'Palanca', 'templo/palanca-izquierda'], ['reja', 'Reja de raíces', 'templo/reja-abierta'],
    ['cerradura', 'Cerradura (llave)', 'templo/reja-abierta'], ['puertaGrande', 'Puerta grande', 'templo/puerta-cerrada'],
    ['acertijo', 'Acertijo (orden de losas)', '🧩'], ['trampa', 'Trampa (cierra y salen enemigos)', '⚔️'],
  ]],
  ['Puzles', [
    ['bloque', 'Bloque', 'templo/bloque'], ['estatua', 'Estatua', 'templo/estatua-frente'], ['tablilla', 'Tablilla', 'templo/tablilla'],
  ]],
  ['Peligros', [
    ['pinchos', 'Espinas', 'templo/espinas-arriba'], ['pinchosRitmo', 'Espinas que suben y bajan', 'templo/espinas-abajo'],
    ['tronco', 'Tronco que se balancea', 'templo/tronco'],
  ]],
  ['Premios', [['cofre', 'Cofre', 'templo/cofre-cerrado'], ['hierba', 'Hierba', 'naturaleza/arbusto']]],
  ['Enemigos', [
    ['slime', 'Slime', ASPECTO_ENEMIGOS.slime.quieto], ['tomate', 'Tomate', ASPECTO_ENEMIGOS.tomato.quieto],
    ['hongo', 'Hongo', ASPECTO_ENEMIGOS.mushroom.quieto], ['slimeAzul', 'Slime azul', ASPECTO_ENEMIGOS.slimeAzul.quieto],
    ['slimeMorado', 'Slime morado', ASPECTO_ENEMIGOS.slimeMorado.quieto], ['slimeRojo', 'Slime rojo', ASPECTO_ENEMIGOS.slimeRojo.quieto],
  ]],
];
// Decoración del templo: un grupo de la paleta por grupo de piezas.
const ADORNO = 'adorno:';
const NO_ESTORBAN = /^(suelo|agua|rejilla|boton|espinas|arco|escalera|puente)/; // se pisan o se pasa por debajo
const RADIO_ADORNO = 0.45;
for (const [nombre, p] of Object.entries(PIEZAS_TEMPLO)) {
  const grupo = `Templo: ${p.grupo}`;
  let entrada = PALETA.find(([g]) => g === grupo);
  if (!entrada) PALETA.push(entrada = [grupo, []]);
  entrada[1].push([`${ADORNO}templo-${nombre}`, nombre.replace(/-/g, ' '), p.sprite]);
}
const NOMBRE = Object.fromEntries(PALETA.flatMap(([, piezas]) => piezas.map(([id, nombre]) => [id, nombre])));
const PINCELES = Object.freeze([['muro', '🧱 Muro'], ['suelo', '⬜ Suelo'], ['runa', '✨ Runa'], ['cesped', '🌿 Césped'], ['agua', '🌊 Agua']]);
const MIRA = Object.freeze(['↘', '↙', '↖', '↗']); // 0: +x, 1: +y, 2: −x, 3: −y en pantalla
const PREMIO = Object.freeze({ monedas: 'monedas', llave: 'llave', llaveGrande: 'llave grande', corazon: 'corazones' });

function paletaHTML() {
  return PALETA.map(([grupo, piezas]) => `<h3>${grupo}</h3><div class="editor-grid">${piezas.map(([id, nombre, dibujo]) => {
    const imagen = dibujo.includes('/') ? `<img loading="lazy" src="assets/sprites/${dibujo}.webp" alt="">` : `<b style="font-size:34px">${dibujo}</b>`;
    return `<button type="button" class="editor-tile" data-plantilla="${id}" title="${nombre}">${imagen}<span>${nombre}</span></button>`;
  }).join('')}</div>`).join('');
}

function crearInterfaz(documento) {
  documento.body.classList.add('editor-mode');
  const ui = documento.createElement('div');
  ui.id = 'editor-ui';
  ui.innerHTML = `<div class="editor-top"><strong>🏛 Editor de mazmorras</strong><span id="editor-info"></span><span id="editor-warning" role="status"></span></div>
    <div id="editor-paleta" class="editor-paleta" hidden><div class="editor-paleta-head"><strong>Poner piezas</strong><button type="button" id="editor-cerrar-paleta" aria-label="Cerrar paleta">✕</button></div>${paletaHTML()}</div>
    <div class="editor-tools" role="toolbar" aria-label="Herramientas del editor de mazmorras">
      ${PINCELES.map(([id, nombre]) => `<button type="button" data-pincel="${id}" aria-pressed="false">${nombre}</button>`).join('')}
      <button type="button" id="editor-paleta-btn">＋ Pieza</button>
      <button type="button" id="editor-cambiar">⟳ Cambiar</button><button type="button" id="editor-solucion">🎯 Solución</button>
      <button type="button" id="editor-conectar" aria-pressed="false">🔗 Conectar</button>
      <button type="button" id="editor-borrar">🗑 Borrar</button><button type="button" id="editor-salida" aria-pressed="false">🏁 Salida</button>
      <button type="button" id="editor-deshacer">↶ Deshacer</button><button type="button" id="editor-rehacer">↷ Rehacer</button>
      <button type="button" id="editor-guardar" class="editor-primary">↓ Guardar</button>
      <button type="button" id="editor-probar" class="editor-primary">▶ Jugar aquí</button>
      <button type="button" id="editor-reiniciar">Empezar de cero</button>
    </div>`;
  documento.body.append(ui);
  return ui;
}

/** Texto corto de una pieza: su nombre y lo que importa de ella. */
function describir(item, lista) {
  if (lista === 'enemigos') return `Enemigo: ${item.tipo}`;
  if (lista === 'adornos') return `Decoración: ${item.tipo.replace(/^templo-/, '')}${item.voltear ? ' · volteada' : ''}`;
  const partes = [item.id ?? item.tipo];
  if (item.tipo === 'estatua') partes.push(`mira ${MIRA[item.mira]}`, `solución ${MIRA[item.objetivo]}`);
  if (item.tipo === 'reja' || item.tipo === 'tronco') partes.push(`eje ${item.eje}`);
  if (item.llave) partes.push(item.llave === 'grande' ? 'llave grande' : 'llave pequeña');
  if (item.tipo === 'cofre') partes.push(`premio: ${item.cantidad ? `${item.cantidad} ` : ''}${PREMIO[item.premio]}`);
  if (item.tipo === 'losa') partes.push(item.simbolo ?? (item.tiempo ? `${item.tiempo} s` : item.fija ? 'se queda hundida' : 'normal'));
  if (item.tipo === 'palanca' && item.activa) partes.push('empieza echada');
  if (item.tipo === 'pinchos') partes.push(item.ritmo ? 'suben y bajan' : item.abre?.length ? 'bajan con señal' : 'siempre arriba');
  const clave = CONEXION[item.tipo];
  if (clave && item[clave]?.length) partes.push(`${clave}: ${item[clave].join(', ')}`);
  return partes.join(' · ');
}

export function iniciarEditorMazmorra(documento, ventana) {
  const estado = crearEstadoMazmorra(TEMPLO, leerBorrador(ventana, CLAVE_BORRADOR_MAZMORRA));
  const partida = crearPartida({ zona: TEMPLO.id });
  const lienzo = crearLienzo(documento.getElementById('game'), ventana, documento);
  const camara = crearCamara();
  camara.manual = true;
  const foco = iso(estado.actual.inicio.x, estado.actual.inicio.y);
  camara.x = lienzo.ancho * .5 - foco.x * lienzo.escala;
  camara.y = lienzo.alto * .45 - foco.y * lienzo.escala;
  const efectos = crearEfectos();
  const ui = crearInterfaz(documento);
  const $ = id => ui.querySelector(`#${id}`);
  let modo = 'mover';          // mover | pincel | poner | conectar | salida
  let pincel = null, plantilla = null;
  let seleccionado = null;     // { lista, indice }
  let aviso = '';
  let arrastre = null, pinza = null;
  const punteros = new Map();
  cargarSprites(documento, ventana, todosLosSprites());

  const elegido = () => (seleccionado ? estado.actual[seleccionado.lista]?.[seleccionado.indice] ?? null : null);

  function sincronizar() {
    estrenarZona(partida, zonaDeBorrador(TEMPLO, estado.actual)); // cada cambio empieza limpio
    partida.enemigos = estado.actual.enemigos.map(({ tipo, x, y }) => crearEnemigo(tipo, x, y)); // también los de las trampas
    const avisos = avisosMazmorra(estado.actual);
    $('editor-warning').textContent = avisos.length ? `⚠ ${avisos[0]}${avisos.length > 1 ? ` (+${avisos.length - 1})` : ''}` : '';
    actualizarInfo();
  }

  function actualizarInfo() {
    const item = elegido();
    const textos = {
      pincel: () => `Pinta ${PINCELES.find(([id]) => id === pincel)?.[1] ?? ''}: toca o arrastra por el mapa`,
      poner: () => `Toca el mapa para poner ${NOMBRE[plantilla]} (puedes poner varias)`,
      conectar: () => `🔗 ${item?.id}: toca lo que lo abre (otra vez = al revés, otra = quitar). ${aviso}`,
      salida: () => 'Toca dónde empieza el aguacate',
    };
    $('editor-info').textContent = textos[modo]?.() ?? (item ? describir(item, seleccionado.lista)
      : estado.borradorViejo ? 'El templo ha cambiado: tu borrador anterior ya no vale, empiezas desde el nuevo'
        : 'Toca una pieza para elegirla y moverla · arrastra el fondo para explorar');
    const mecanismo = seleccionado?.lista === 'mecanismos' ? item : null;
    $('editor-borrar').disabled = !item;
    $('editor-cambiar').disabled = !(seleccionado?.lista === 'adornos' || (mecanismo && CAMBIABLES.includes(mecanismo.tipo)));
    $('editor-solucion').disabled = mecanismo?.tipo !== 'estatua';
    $('editor-conectar').disabled = !mecanismo || !CONEXION[mecanismo.tipo];
    $('editor-conectar').setAttribute('aria-pressed', String(modo === 'conectar'));
    $('editor-salida').setAttribute('aria-pressed', String(modo === 'salida'));
    ui.querySelectorAll('[data-pincel]').forEach(b => b.setAttribute('aria-pressed', String(modo === 'pincel' && b.dataset.pincel === pincel)));
    $('editor-paleta-btn').classList.toggle('active', modo === 'poner');
    $('editor-paleta-btn').textContent = modo === 'poner' ? '✕ Dejar de poner' : '＋ Pieza';
    $('editor-deshacer').disabled = estado.pasado.length === 0;
    $('editor-rehacer').disabled = estado.futuro.length === 0;
  }

  function cambiarModo(nuevo) {
    modo = nuevo;
    aviso = '';
    $('editor-paleta').hidden = true; // al elegir pieza o herramienta, el mapa queda libre
    actualizarInfo();
  }

  function persistir() { estado.borradorViejo = false; escribirBorrador(ventana, exportarMazmorra(estado), CLAVE_BORRADOR_MAZMORRA); }
  function confirmar(antes) { if (guardarPaso(estado, antes)) persistir(); sincronizar(); }
  function editar(cambio) { const antes = COPIA(estado.actual); cambio(); confirmar(antes); }

  function coordenada(ev) {
    const rect = lienzo.canvas.getBoundingClientRect();
    return { x: (ev.clientX - rect.left) * lienzo.ancho / rect.width, y: (ev.clientY - rect.top) * lienzo.alto / rect.height };
  }
  function mundo(p) { return desiso((p.x - camara.x) / lienzo.escala, (p.y - camara.y) / lienzo.escala); }
  function casilla(p) { const m = mundo(p); return { x: Math.round(m.x), y: Math.round(m.y) }; }
/** La pieza cuyo dibujo está bajo el dedo (las altas tapan casillas de detrás): la de más delante. */
  function piezaTocada(p) {
    const q = { x: (p.x - camara.x) / lienzo.escala, y: (p.y - camara.y) / lienzo.escala };
    let mejor = null;
    for (const lista of ['mecanismos', 'enemigos', 'adornos']) {
      estado.actual[lista].forEach((item, indice) => {
        const base = iso(item.x, item.y), dx = Math.abs(q.x - base.x), dy = q.y - base.y;
        const aspecto = lista === 'adornos' ? ASPECTO_ADORNOS[item.tipo] : null;
        const abajo = aspecto?.pie ?? 20, alto = aspecto?.alto ?? (INVISIBLES.has(item.tipo) ? 16 : 70);
        if (dx > 34 || dy > abajo || dy < abajo - alto) return;
        const delante = item.x + item.y, cerca = dx + Math.abs(dy + alto / 3);
        if (!mejor || delante > mejor.delante || (delante === mejor.delante && cerca < mejor.cerca)) mejor = { lista, indice, delante, cerca };
      });
    }
    return mejor && { lista: mejor.lista, indice: mejor.indice };
  }
  function zoom(factor, p) {
    const anterior = lienzo.escala;
    const nueva = Math.max(LIMITES_ZOOM[0], Math.min(LIMITES_ZOOM[1], anterior * factor));
    camara.x = p.x - (p.x - camara.x) * nueva / anterior;
    camara.y = p.y - (p.y - camara.y) * nueva / anterior;
    lienzo.escala = nueva;
  }

  // Un toque según el modo; devuelve el arrastre que empieza (o null).
  const TOQUES = {
    pincel(p, ev) {
      const antes = COPIA(estado.actual), c = casilla(p);
      if (pintar(estado.actual, c.x, c.y, LETRAS[pincel])) sincronizar();
      return { modo: 'pincel', puntero: ev.pointerId, antes };
    },
    poner(p) {
      const c = casilla(p);
      editar(() => {
        if (!plantilla.startsWith(ADORNO)) { seleccionado = poner(estado.actual, plantilla, c.x, c.y); return; }
        const tipo = plantilla.slice(ADORNO.length);
        seleccionado = ponerAdorno(estado.actual, tipo, c.x, c.y, NO_ESTORBAN.test(tipo.replace(/^templo-/, '')) ? 0 : RADIO_ADORNO);
      });
      return null;
    },
    salida(p) {
      const c = casilla(p);
      editar(() => { estado.actual.inicio = { x: c.x, y: c.y }; });
      cambiarModo('mover');
      return null;
    },
    conectar(p) {
      const destino = elegido(), toque = piezaTocada(p);
      const fuente = toque?.lista === 'mecanismos' ? estado.actual.mecanismos[toque.indice] : null;
      if (!fuente || fuente === destino) { cambiarModo('mover'); return null; }
      let resultado = null;
      editar(() => { resultado = conectar(destino, fuente); });
      aviso = { normal: `✔ ${fuente.id} lo abre`, reves: `✔ ${fuente.id} al revés (cuando NO está activa)`, nada: `✖ ${fuente.id} quitada` }[resultado]
        ?? `✖ ${fuente.id ?? fuente.tipo} no sirve aquí`;
      actualizarInfo();
      return null;
    },
    mover(p, ev) {
      const c = casilla(p);
      seleccionado = piezaTocada(p);
      actualizarInfo();
      if (!seleccionado) return { modo: 'mapa', puntero: ev.pointerId, anterior: p };
      const item = elegido();
      return { modo: 'pieza', puntero: ev.pointerId, inicio: c, original: { x: item.x, y: item.y }, antes: COPIA(estado.actual), movido: false };
    },
  };

  function alBajar(ev) {
    ev.preventDefault();
    lienzo.canvas.setPointerCapture?.(ev.pointerId);
    const p = coordenada(ev);
    punteros.set(ev.pointerId, p);
    if (punteros.size === 2) {
      if (arrastre?.antes && arrastre.modo !== 'mapa') { estado.actual = arrastre.antes; sincronizar(); } // dos dedos: era zoom, no edición
      const [a, b] = [...punteros.values()];
      pinza = { distancia: Math.hypot(a.x - b.x, a.y - b.y), centro: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 } };
      arrastre = null;
      return;
    }
    if (punteros.size > 2) return;
    arrastre = TOQUES[modo](p, ev);
  }

  function alMover(ev) {
    if (!punteros.has(ev.pointerId)) return;
    ev.preventDefault();
    const p = coordenada(ev);
    punteros.set(ev.pointerId, p);
    if (punteros.size >= 2) {
      const [a, b] = [...punteros.values()];
      const centro = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, distancia = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinza) {
        camara.x += centro.x - pinza.centro.x;
        camara.y += centro.y - pinza.centro.y;
        if (pinza.distancia > 0) zoom(distancia / pinza.distancia, centro);
      }
      pinza = { distancia, centro };
      return;
    }
    if (!arrastre || arrastre.puntero !== ev.pointerId) return;
    if (arrastre.modo === 'mapa') {
      camara.x += p.x - arrastre.anterior.x;
      camara.y += p.y - arrastre.anterior.y;
      arrastre.anterior = p;
    } else if (arrastre.modo === 'pincel') {
      const c = casilla(p);
      if (pintar(estado.actual, c.x, c.y, LETRAS[pincel])) sincronizar();
    } else if (arrastre.modo === 'pieza') {
      const c = casilla(p), item = elegido();
      const x = arrastre.original.x + c.x - arrastre.inicio.x, y = arrastre.original.y + c.y - arrastre.inicio.y;
      if (!item || (item.x === x && item.y === y)) return;
      item.x = x;
      item.y = y;
      arrastre.movido = true;
      sincronizar();
    }
  }

  function alSubir(ev) {
    if (!punteros.has(ev.pointerId)) return;
    punteros.delete(ev.pointerId);
    if (arrastre?.puntero === ev.pointerId && (arrastre.modo === 'pincel' || arrastre.movido)) confirmar(arrastre.antes);
    arrastre = null;
    pinza = null;
  }

  lienzo.canvas.addEventListener('pointerdown', alBajar);
  lienzo.canvas.addEventListener('pointermove', alMover);
  lienzo.canvas.addEventListener('pointerup', alSubir);
  lienzo.canvas.addEventListener('pointercancel', alSubir);
  lienzo.canvas.addEventListener('wheel', ev => { ev.preventDefault(); zoom(Math.exp(-ev.deltaY * .001), coordenada(ev)); }, { passive: false });

  ui.querySelectorAll('[data-pincel]').forEach(boton => boton.onclick = () => {
    const mismo = modo === 'pincel' && pincel === boton.dataset.pincel;
    pincel = boton.dataset.pincel;
    cambiarModo(mismo ? 'mover' : 'pincel');
  });
  $('editor-paleta-btn').onclick = () => {
    if (modo === 'poner') { cambiarModo('mover'); return; }
    $('editor-paleta').hidden = !$('editor-paleta').hidden;
  };
  $('editor-cerrar-paleta').onclick = () => { $('editor-paleta').hidden = true; };
  ui.querySelectorAll('[data-plantilla]').forEach(boton => boton.onclick = () => {
    plantilla = boton.dataset.plantilla;
    cambiarModo('poner');
  });
  $('editor-cambiar').onclick = () => {
    const item = elegido();
    if (!item) return;
    if (seleccionado.lista !== 'adornos') { editar(() => cambiar(item)); return; }
    editar(() => { if (item.voltear) delete item.voltear; else item.voltear = true; });
  };
  $('editor-solucion').onclick = () => { const item = elegido(); if (item) editar(() => fijarSolucion(item)); };
  $('editor-conectar').onclick = () => cambiarModo(modo === 'conectar' ? 'mover' : 'conectar');
  $('editor-salida').onclick = () => cambiarModo(modo === 'salida' ? 'mover' : 'salida');
  $('editor-borrar').onclick = () => {
    if (!seleccionado) return;
    const sel = seleccionado;
    seleccionado = null;
    editar(() => borrar(estado.actual, sel));
    cambiarModo('mover');
  };
  $('editor-deshacer').onclick = () => { if (deshacer(estado)) { seleccionado = null; persistir(); sincronizar(); } };
  $('editor-rehacer').onclick = () => { if (rehacer(estado)) { seleccionado = null; persistir(); sincronizar(); } };
  $('editor-reiniciar').onclick = () => {
    seleccionado = null;
    if (reiniciarMazmorra(estado, TEMPLO)) persistir();
    cambiarModo('mover');
    sincronizar();
  };
  $('editor-guardar').onclick = () => {
    const datos = exportarMazmorra(estado);
    escribirBorrador(ventana, datos, CLAVE_BORRADOR_MAZMORRA);
    const url = URL.createObjectURL(new Blob([JSON.stringify(datos, null, 2) + '\n'], { type: 'application/json' }));
    const a = documento.createElement('a');
    a.href = url; a.download = 'mazmorra-templo.json';
    documento.body.append(a); a.click(); a.remove();
    ventana.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  $('editor-probar').onclick = () => { persistir(); ventana.location.href = `${ventana.location.pathname}?editor=probar-mazmorra`; };
  documento.addEventListener('keydown', ev => {
    if (ev.key === 'Escape') cambiarModo('mover');
    if (ev.key === 'Delete' || ev.key === 'Backspace') $('editor-borrar').click();
    if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'z') { ev.preventDefault(); $('editor-deshacer').click(); }
    if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'y') { ev.preventDefault(); $('editor-rehacer').click(); }
  });
  ventana.addEventListener('resize', () => {
    const viejo = { ancho: lienzo.ancho, alto: lienzo.alto, escala: lienzo.escala };
    const centro = { x: (viejo.ancho / 2 - camara.x) / viejo.escala, y: (viejo.alto / 2 - camara.y) / viejo.escala };
    ajustarLienzo(lienzo, ventana);
    lienzo.escala = viejo.escala;
    camara.x = lienzo.ancho / 2 - centro.x * lienzo.escala;
    camara.y = lienzo.alto / 2 - centro.y * lienzo.escala;
  });

  // --- Ayudas que solo se ven en el editor ---
  function aro(g, x, y, color, rx = 24, ry = 12) {
    const p = iso(x, y);
    g.beginPath(); g.ellipse(p.x, p.y, rx, ry, 0, 0, Math.PI * 2);
    g.strokeStyle = color; g.lineWidth = 4; g.stroke();
  }
  function rotulo(g, texto, x, y, dy = -58) {
    const p = iso(x, y);
    g.font = '700 12px system-ui,sans-serif'; g.textAlign = 'center';
    g.lineWidth = 4; g.strokeStyle = '#102a1ecc'; g.strokeText(texto, p.x, p.y + dy);
    g.fillStyle = '#fff3c4'; g.fillText(texto, p.x, p.y + dy);
  }
  function conexiones(g) {
    const porId = new Map(estado.actual.mecanismos.filter(m => m.id).map(m => [m.id, m]));
    for (const m of estado.actual.mecanismos) {
      for (const senal of m[CONEXION[m.tipo]] ?? []) {
        const reves = senal.startsWith('!'), fuente = porId.get(reves ? senal.slice(1) : senal);
        if (!fuente) continue;
        const a = iso(fuente.x, fuente.y), b = iso(m.x, m.y);
        g.setLineDash(reves ? [8, 6] : []);
        g.beginPath(); g.moveTo(a.x, a.y - 10); g.lineTo(b.x, b.y - 10);
        g.strokeStyle = reves ? '#ff6a5ae6' : '#ffe066e6'; g.lineWidth = 3; g.stroke();
        g.setLineDash([]);
        g.beginPath(); g.arc(b.x, b.y - 10, 5, 0, Math.PI * 2); g.fillStyle = g.strokeStyle; g.fill();
      }
    }
  }
  function invisibles(g) {
    for (const m of estado.actual.mecanismos) {
      if (m.tipo === 'trampa') {
        const esquinas = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy]) => iso(m.x + sx * (RADIO_TRAMPA + 0.5), m.y + sy * (RADIO_TRAMPA + 0.5)));
        g.beginPath(); esquinas.forEach((e, i) => (i ? g.lineTo(e.x, e.y) : g.moveTo(e.x, e.y))); g.closePath();
        g.fillStyle = '#ff5a4a1c'; g.fill(); g.setLineDash([10, 7]); g.strokeStyle = '#ff7a5acc'; g.lineWidth = 3; g.stroke(); g.setLineDash([]);
        rotulo(g, `⚔️ ${m.id}`, m.x, m.y, -6);
      }
      if (m.tipo === 'secuencia') rotulo(g, `🧩 ${m.id}${m.losas.length ? `: ${m.losas.join(' → ')}` : ''}`, m.x, m.y, -6);
    }
  }
  function ayudas() {
    const g = lienzo.ctx;
    g.save();
    g.setTransform(lienzo.dpr, 0, 0, lienzo.dpr, 0, 0);
    g.translate(camara.x, camara.y);
    g.scale(lienzo.escala, lienzo.escala);
    conexiones(g);
    invisibles(g);
    rotulo(g, '🏁', estado.actual.inicio.x, estado.actual.inicio.y, -70);
    const item = elegido();
    if (modo === 'conectar' || modo === 'poner') for (const m of estado.actual.mecanismos) if (m.id && m !== item) rotulo(g, m.id, m.x, m.y);
    if (item) {
      aro(g, item.x, item.y, modo === 'conectar' ? '#7fd6ff' : '#fff06b');
      rotulo(g, item.id ?? item.tipo, item.x, item.y);
    }
    g.restore();
  }

  function fotograma(ms) {
    dibujarEscena(lienzo, partida, efectos, camara, ms / 1000);
    ayudas();
    ventana.requestAnimationFrame(fotograma);
  }
  sincronizar();
  ventana.requestAnimationFrame(fotograma);
  return { estado: () => estado };
}
