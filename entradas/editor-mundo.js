/*
SUME DOCBLOCK

Nombre: editor-mundo (entrada)
Tipo: Entrada

Entradas:
- Punteros, rueda, botones y almacenamiento del navegador; datos de la Aldea.

Acciones:
- Abre una sesión de edición aislada con cámara manual, paleta, arrastre,
  zoom, historial, avisos y descarga JSON. No ejecuta la simulación del juego.

Salidas:
- iniciarEditor(documento, ventana): { estado() }.
*/

import { ALDEA } from '../logica/datos/zonas/aldea.js';
import { crearPartida } from '../logica/partida.js';
import { crearMapa } from '../logica/mapa.js';
import { crearVecinos } from '../logica/vecinos.js';
import { crearEstadoEditor, guardarPaso, deshacer, rehacer, reiniciarEdicion, exportarAldea, avisosVecinos, SOLIDO_NUEVO } from '../logica/editor-mundo.js';
import { leerBorrador, escribirBorrador } from './editor-almacen.js';
import { crearLienzo, ajustarLienzo } from '../salidas/render/lienzo.js';
import { crearCamara } from '../salidas/render/camara.js';
import { dibujarEscena } from '../salidas/render/escena.js';
import { crearEfectos } from '../salidas/render/efectos.js';
import { cargarSprites, imagenSprite } from '../salidas/render/sprites.js';
import { todosLosSprites, ASPECTO_ADORNOS, ASPECTO_VECINOS, spriteDeAdorno } from '../salidas/render/aspecto.js';
import { iso, desiso } from '../salidas/render/iso.js';

const COPIA = valor => JSON.parse(JSON.stringify(valor));
const AJUSTE = valor => Math.round(valor * 2) / 2;
const LIMITES_ZOOM = [0.32, 2.8];

const NOMBRES = Object.freeze({
  cottage: 'Casa', sign: 'Cartel', chest: 'Cofre', lamp: 'Farol', obelisk: 'Obelisco', shrine: 'Santuario',
  mushrooms: 'Hongos', huerto: 'Huerto de tomates', huertoZanahoria: 'Huerto de zanahorias', barril: 'Barril',
  caja: 'Caja', arbusto: 'Arbusto', flores: 'Flores', planta: 'Planta', rocas: 'Rocas', pilarRoto: 'Pilar roto',
  escombros: 'Escombros', tocon: 'Tocón', fuente: 'Fuente', mercado: 'Mercado', huertoRepollo: 'Huerto de repollos',
  huertoCalabaza: 'Huerto de calabazas', banco: 'Banco', cajaVerduras: 'Caja de verduras', cesta: 'Cesta',
  banderas: 'Banderas', arbol: 'Árbol', pino: 'Pino', maceta: 'Maceta', valla: 'Valla', tronco: 'Tronco',
  arbolGigante: 'Árbol gigante', molinoAgua: 'Molino de agua', embarcadero: 'Embarcadero', arbolCaido: 'Árbol caído',
  tablon: 'Tablón', pozo: 'Pozo', casaRoja: 'Casa roja', posada: 'Posada', casita: 'Casita', granero: 'Granero',
  panaderia: 'Panadería', carpinteria: 'Carpintería', botica: 'Botica', armeria: 'Armería', colmenar: 'Colmenar',
  puestoAzul: 'Puesto azul', puestoAmarillo: 'Puesto amarillo', puestoVerde: 'Puesto verde',
  carroVerduras: 'Carro de verduras', espantapajaros: 'Espantapájaros', carretilla: 'Carretilla',
  vallaX: 'Valla diagonal X', vallaY: 'Valla diagonal Y', molinoViento: 'Molino de viento', orilla: 'Orilla',
  panPuesto: 'Puesto de pan',
  panMesa: 'Mesa de pan',
  panEstanteria: 'Estantería de pan',
  panCesta: 'Cesta de pan',
  panSaco: 'Saco de harina',
  panCaja: 'Caja de panadería',
  panBarrilTrigo: 'Barril de trigo',
  panLechera: 'Lechera',
  panPizarra: 'Pizarra de precios',
  panBuzon: 'Buzón',
  panBanco: 'Banco de panadería',
  panMantel: 'Mantel de pícnic',
  panJardinera: 'Jardinera',
  panCarretilla: 'Carretilla de pan',
  panFarol: 'Farol de panadería',
  panValla: 'Valla de panadería',
});

function grupo(tipo) {
  if (/^pan[A-Z]/.test(tipo)) return 'Panadería';
  if (/arbol|pino|flores|arbusto|planta|huerto|hongo|roca|tocon|tronco|orilla|escombros/i.test(tipo)) return 'Naturaleza';
  if (/casa|posada|granero|panaderia|carpinteria|botica|armeria|colmenar|molino|casita|cottage/i.test(tipo)) return 'Edificios';
  if (/mercado|puesto|carro|cajaVerduras|cesta/i.test(tipo)) return 'Mercado';
  return 'Objetos y adornos';
}

function paletaHTML() {
  const grupos = new Map();
  for (const [tipo, aspecto] of Object.entries(ASPECTO_ADORNOS)) {
    const nombre = grupo(tipo);
    if (!grupos.has(nombre)) grupos.set(nombre, []);
    grupos.get(nombre).push({ tipo, aspecto });
  }
  return [...grupos].map(([nombre, entradas]) => `<h3>${nombre}</h3><div class="editor-grid">${entradas.map(({ tipo, aspecto }) =>
    `<button type="button" class="editor-tile" data-tipo="${tipo}" title="${NOMBRES[tipo] ?? tipo}"><img loading="lazy" src="assets/sprites/${aspecto.sprites?.[0] ?? aspecto.sprite}.webp" alt=""><span>${NOMBRES[tipo] ?? tipo}</span></button>`).join('')}</div>`).join('');
}

function crearInterfaz(documento) {
  documento.body.classList.add('editor-mode');
  const ui = documento.createElement('div');
  ui.id = 'editor-ui';
  ui.innerHTML = `<div class="editor-top"><strong>🌿 Editor de la Aldea</strong><span id="editor-info">Toca una pieza para moverla</span><span id="editor-warning" role="status"></span></div>
    <div id="editor-paleta" class="editor-paleta" hidden><div class="editor-paleta-head"><strong>Añadir dibujos</strong><button type="button" id="editor-cerrar-paleta" aria-label="Cerrar paleta">✕</button></div>${paletaHTML()}</div>
    <div class="editor-tools" role="toolbar" aria-label="Herramientas del editor">
      <button type="button" id="editor-paleta-btn">＋ Añadir</button><button type="button" id="editor-voltear">↔ Voltear</button>
      <button type="button" id="editor-borrar">🗑 Borrar</button><button type="button" id="editor-ajuste" aria-pressed="true">▦ Media casilla</button>
      <button type="button" id="editor-deshacer">↶ Deshacer</button><button type="button" id="editor-rehacer">↷ Rehacer</button>
      <button type="button" id="editor-guardar" class="editor-primary">↓ Guardar</button>
      <button type="button" id="editor-probar" class="editor-primary">▶ Jugar aquí</button>
      <button type="button" id="editor-reiniciar">Empezar de cero</button>
    </div>`;
  documento.body.append(ui);
  return ui;
}

export function iniciarEditor(documento, ventana) {
  const estado = crearEstadoEditor(ALDEA, leerBorrador(ventana));
  const partida = crearPartida({ zona: 'aldea' });
  partida.enemigos = [];
  partida.peligros = [];
  partida.disparos = [];
  partida.proyectiles = [];
  partida.objetos = [];
  partida.cofre = null;
  const lienzo = crearLienzo(documento.getElementById('game'), ventana, documento);
  const camara = crearCamara();
  camara.manual = true;
  const foco = iso(ALDEA.inicio.x, ALDEA.inicio.y);
  camara.x = lienzo.ancho * .5 - foco.x * lienzo.escala;
  camara.y = lienzo.alto * .52 - foco.y * lienzo.escala;
  const efectos = crearEfectos();
  const ui = crearInterfaz(documento);
  const $ = id => ui.querySelector(`#${id}`);
  let seleccionado = null;
  let tipoAñadir = null;
  let ajustar = true;
  let avisos = [];
  let arrastre = null;
  let pinza = null;
  const punteros = new Map();
  const pixel = documento.createElement('canvas');
  pixel.width = 1; pixel.height = 1;
  const pixelCtx = pixel.getContext('2d', { willReadFrequently: true });
  cargarSprites(documento, ventana, todosLosSprites());

  function sincronizar() {
    partida.adornos = estado.actual.adornos;
    partida.vecinos = crearVecinos({ ...ALDEA, vecinos: estado.actual.vecinos });
    partida.mapa = crearMapa({ ...ALDEA, adornos: estado.actual.adornos });
    avisos = avisosVecinos(ALDEA, estado.actual);
    $('editor-warning').textContent = avisos.length ? `⚠ ${avisos.length} vecino${avisos.length === 1 ? '' : 's'} mal colocado${avisos.length === 1 ? '' : 's'}` : '';
    actualizarInfo();
    $('editor-deshacer').disabled = estado.pasado.length === 0;
    $('editor-rehacer').disabled = estado.futuro.length === 0;
  }

  function actualizarInfo() {
    const item = seleccionado && estado.actual[seleccionado.lista]?.[seleccionado.indice];
    $('editor-info').textContent = tipoAñadir ? `Toca el mapa para añadir ${NOMBRES[tipoAñadir] ?? tipoAñadir}` :
      item ? `${seleccionado.lista === 'vecinos' ? item.id : NOMBRES[item.tipo] ?? item.tipo} · ${item.x.toFixed(1)}, ${item.y.toFixed(1)}` :
        estado.borradorViejo ? 'El pueblo ha cambiado: tu borrador anterior ya no vale, empiezas desde el nuevo' :
          'Toca una pieza para moverla · arrastra el fondo para explorar';
    $('editor-borrar').disabled = !item;
    $('editor-voltear').disabled = !item;
    $('editor-paleta-btn').classList.toggle('active', Boolean(tipoAñadir));
    $('editor-paleta-btn').textContent = tipoAñadir ? '✕ Dejar de añadir' : '＋ Añadir';
  }

  function persistir() { estado.borradorViejo = false; escribirBorrador(ventana, exportarAldea(estado)); }
  function confirmar(antes) { if (guardarPaso(estado, antes)) persistir(); sincronizar(); }
  function coordenada(ev) {
    const rect = lienzo.canvas.getBoundingClientRect();
    return { x: (ev.clientX - rect.left) * lienzo.ancho / rect.width,
      y: (ev.clientY - rect.top) * lienzo.alto / rect.height };
  }
  function mundo(p) { return desiso((p.x - camara.x) / lienzo.escala, (p.y - camara.y) / lienzo.escala); }
  function escena(p) { return { x: (p.x - camara.x) / lienzo.escala, y: (p.y - camara.y) / lienzo.escala }; }
  function nombreSprite(lista, item) {
    return lista === 'adornos' ? spriteDeAdorno(item) : ASPECTO_VECINOS[item.id]?.sprite;
  }
  function altura(lista, item) {
    const a = lista === 'adornos' ? ASPECTO_ADORNOS[item.tipo] : ASPECTO_VECINOS[item.id];
    return a?.alto ?? 50;
  }
  function elegir(p) {
    const q = escena(p);
    const candidatos = [];
    for (const lista of ['adornos', 'vecinos']) {
      estado.actual[lista].forEach((item, indice) => {
        const base = iso(item.x, item.y);
        const h = altura(lista, item);
        const img = imagenSprite(nombreSprite(lista, item));
        const w = img ? img.naturalWidth / img.naturalHeight * h : h * .85;
        const dx = Math.abs(q.x - base.x), dy = q.y - (base.y + 4);
        if (dx <= Math.max(14, w * .5) && dy >= -h * .96 && dy <= h * .04) {
          if (img) {
            const sx = Math.floor((q.x - base.x + w / 2) / w * img.naturalWidth);
            const sy = Math.floor((dy + h * .96) / h * img.naturalHeight);
            if (sx < 0 || sy < 0 || sx >= img.naturalWidth || sy >= img.naturalHeight) return;
            pixelCtx.clearRect(0, 0, 1, 1);
            pixelCtx.drawImage(img, sx, sy, 1, 1, 0, 0, 1, 1);
            if (pixelCtx.getImageData(0, 0, 1, 1).data[3] < 30) return;
          }
          candidatos.push({ lista, indice, profundidad: item.x + item.y, ajuste: dx / w + Math.abs(dy + h * .5) / h });
        }
      });
    }
    candidatos.sort((a, b) => b.profundidad - a.profundidad || a.ajuste - b.ajuste);
    return candidatos[0] ? { lista: candidatos[0].lista, indice: candidatos[0].indice } : null;
  }
  function zoom(factor, p) {
    const anterior = lienzo.escala;
    const nueva = Math.max(LIMITES_ZOOM[0], Math.min(LIMITES_ZOOM[1], anterior * factor));
    camara.x = p.x - (p.x - camara.x) * nueva / anterior;
    camara.y = p.y - (p.y - camara.y) * nueva / anterior;
    lienzo.escala = nueva;
  }
  function inicioPinza() {
    if (punteros.size < 2) return;
    const [a, b] = [...punteros.values()];
    pinza = { distancia: Math.hypot(a.x - b.x, a.y - b.y), centro: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 } };
    if (arrastre?.modo === 'pieza') { estado.actual = arrastre.antes; sincronizar(); }
    arrastre = null;
  }
  function alBajar(ev) {
    ev.preventDefault();
    lienzo.canvas.setPointerCapture?.(ev.pointerId);
    const p = coordenada(ev);
    punteros.set(ev.pointerId, p);
    if (punteros.size === 2) { inicioPinza(); return; }
    if (punteros.size > 2) return;
    if (tipoAñadir) {
      const pos = mundo(p), antes = COPIA(estado.actual);
      const nuevo = { tipo: tipoAñadir, x: ajustar ? AJUSTE(pos.x) : +pos.x.toFixed(2),
        y: ajustar ? AJUSTE(pos.y) : +pos.y.toFixed(2) };
      const originalSolido = ALDEA.adornos.find(a => a.tipo === nuevo.tipo && a.solido)?.solido ?? SOLIDO_NUEVO[nuevo.tipo];
      if (originalSolido) nuevo.solido = originalSolido;
      if (nuevo.tipo === 'orilla') nuevo.variante = 1;
      estado.actual.adornos.push(nuevo);
      seleccionado = { lista: 'adornos', indice: estado.actual.adornos.length - 1 };
      tipoAñadir = null;
      confirmar(antes);
      return;
    }
    seleccionado = elegir(p);
    actualizarInfo();
    if (seleccionado) {
      const item = estado.actual[seleccionado.lista][seleccionado.indice];
      arrastre = { modo: 'pieza', puntero: ev.pointerId, inicio: mundo(p), inicioPantalla: p,
        original: { x: item.x, y: item.y }, antes: COPIA(estado.actual), movido: false };
    } else arrastre = { modo: 'mapa', puntero: ev.pointerId, anterior: p };
  }
  function alMover(ev) {
    if (!punteros.has(ev.pointerId)) return;
    ev.preventDefault();
    const p = coordenada(ev);
    punteros.set(ev.pointerId, p);
    if (punteros.size >= 2) {
      const [a, b] = [...punteros.values()];
      const centro = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      const distancia = Math.hypot(a.x - b.x, a.y - b.y);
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
    } else if (seleccionado) {
      if (Math.hypot(p.x - arrastre.inicioPantalla.x, p.y - arrastre.inicioPantalla.y) < 6 && !arrastre.movido) return;
      arrastre.movido = true;
      const pos = mundo(p);
      const item = estado.actual[seleccionado.lista][seleccionado.indice];
      const nx = arrastre.original.x + pos.x - arrastre.inicio.x;
      const ny = arrastre.original.y + pos.y - arrastre.inicio.y;
      item.x = ajustar ? AJUSTE(nx) : +nx.toFixed(2);
      item.y = ajustar ? AJUSTE(ny) : +ny.toFixed(2);
      sincronizar();
    }
  }
  function alSubir(ev) {
    if (!punteros.has(ev.pointerId)) return;
    punteros.delete(ev.pointerId);
    if (arrastre?.puntero === ev.pointerId && arrastre.modo === 'pieza' && arrastre.movido) confirmar(arrastre.antes);
    arrastre = null;
    pinza = null;
  }
  lienzo.canvas.addEventListener('pointerdown', alBajar);
  lienzo.canvas.addEventListener('pointermove', alMover);
  lienzo.canvas.addEventListener('pointerup', alSubir);
  lienzo.canvas.addEventListener('pointercancel', alSubir);
  lienzo.canvas.addEventListener('wheel', ev => { ev.preventDefault(); zoom(Math.exp(-ev.deltaY * .001), coordenada(ev)); }, { passive: false });

  $('editor-paleta-btn').onclick = () => {
    if (tipoAñadir) { tipoAñadir = null; $('editor-paleta').hidden = true; actualizarInfo(); return; }
    $('editor-paleta').hidden = !$('editor-paleta').hidden;
  };
  $('editor-cerrar-paleta').onclick = () => { tipoAñadir = null; $('editor-paleta').hidden = true; actualizarInfo(); };
  ui.querySelectorAll('[data-tipo]').forEach(boton => boton.onclick = () => {
    tipoAñadir = boton.dataset.tipo;
    $('editor-paleta').hidden = true;
    actualizarInfo();
  });
  $('editor-ajuste').onclick = () => { ajustar = !ajustar; $('editor-ajuste').setAttribute('aria-pressed', String(ajustar)); };
  $('editor-voltear').onclick = () => {
    if (!seleccionado) return;
    const antes = COPIA(estado.actual), item = estado.actual[seleccionado.lista][seleccionado.indice];
    item.voltear = !item.voltear;
    confirmar(antes);
  };
  $('editor-borrar').onclick = () => {
    if (!seleccionado) return;
    const antes = COPIA(estado.actual);
    estado.actual[seleccionado.lista].splice(seleccionado.indice, 1);
    seleccionado = null;
    confirmar(antes);
  };
  $('editor-deshacer').onclick = () => { if (deshacer(estado)) { seleccionado = null; persistir(); sincronizar(); } };
  $('editor-rehacer').onclick = () => { if (rehacer(estado)) { seleccionado = null; persistir(); sincronizar(); } };
  $('editor-reiniciar').onclick = () => {
    tipoAñadir = null; seleccionado = null;
    if (reiniciarEdicion(estado, ALDEA)) persistir();
    sincronizar();
  };
  $('editor-guardar').onclick = () => {
    const datos = exportarAldea(estado);
    escribirBorrador(ventana, datos);
    const blob = new Blob([JSON.stringify(datos, null, 2) + '\n'], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = documento.createElement('a');
    a.href = url; a.download = 'aldea-editada.json';
    documento.body.append(a); a.click(); a.remove();
    ventana.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  $('editor-probar').onclick = () => { persistir(); ventana.location.href = `${ventana.location.pathname}?editor=probar`; };
  documento.addEventListener('keydown', ev => {
    if (ev.key === 'Escape') { tipoAñadir = null; $('editor-paleta').hidden = true; actualizarInfo(); }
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

  function dibujarSeleccion() {
    const g = lienzo.ctx;
    g.save();
    g.setTransform(lienzo.dpr, 0, 0, lienzo.dpr, 0, 0);
    g.translate(camara.x, camara.y);
    g.scale(lienzo.escala, lienzo.escala);
    for (const aviso of avisos) {
      const v = estado.actual.vecinos[aviso.indice], p = iso(v.x, v.y);
      g.beginPath(); g.ellipse(p.x, p.y, 20, 10, 0, 0, Math.PI * 2);
      g.fillStyle = '#ff333388'; g.fill(); g.strokeStyle = '#ff1b1b'; g.lineWidth = 4; g.stroke();
    }
    const item = seleccionado && estado.actual[seleccionado.lista]?.[seleccionado.indice];
    if (item) {
      const p = iso(item.x, item.y);
      g.beginPath(); g.ellipse(p.x, p.y, 23, 12, 0, 0, Math.PI * 2);
      g.strokeStyle = '#fff06b'; g.lineWidth = 4; g.stroke();
      g.beginPath(); g.ellipse(p.x, p.y, 27, 16, 0, 0, Math.PI * 2);
      g.strokeStyle = '#184b29'; g.lineWidth = 2; g.stroke();
    }
    g.restore();
  }
  function fotograma(ms) {
    dibujarEscena(lienzo, partida, efectos, camara, ms / 1000);
    dibujarSeleccion();
    ventana.requestAnimationFrame(fotograma);
  }
  sincronizar();
  ventana.requestAnimationFrame(fotograma);
  return { estado: () => estado };
}
