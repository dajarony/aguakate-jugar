/*
SUME DOCBLOCK

Nombre: main
Tipo: Entrada (punto de arranque)

Entradas:
- El documento y la ventana del navegador (o falsos, en las pruebas).

Acciones:
- Conecta las piezas y lleva el bucle de fotogramas:
  controles → lógica (actualizar) → eventos → salidas (efectos, sonido,
  interfaz, HUD, escena). No contiene reglas ni dibujo propios.
- Con ?ring=<tipos> la partida empieza en el ring de animación (logica/ring.js).
- Con ?editor abre el editor de la Aldea, con ?editor=mazmorra el de
  mazmorras; ?editor=probar y ?editor=probar-mazmorra juegan su borrador.

Salidas:
- iniciarJuego(documento, ventana): { estado() } para inspección y pruebas.
*/

import { crearControles } from './entradas/controles.js';
import { conectarTeclado } from './entradas/teclado.js';
import { conectarTactil } from './entradas/tactil.js';
import { zonaPedida, velocidadPedida, ringPedido, editorPedido, trajePedido, magiasPedidas } from './entradas/url.js';
import { leerBorrador } from './entradas/editor-almacen.js';
import { iniciarEditor } from './entradas/editor-mundo.js';
import { iniciarEditorMazmorra } from './entradas/editor-mazmorra.js';
import { CLAVE_BORRADOR_MAZMORRA, validarMazmorra, zonaDeBorrador } from './logica/editor-mazmorra.js';
import { estrenarZona } from './logica/zonas.js';
import { TEMPLO } from './logica/datos/zonas/templo.js';
import { validarBorrador } from './logica/editor-mundo.js';
import { ALDEA } from './logica/datos/zonas/aldea.js';
import { crearMapa } from './logica/mapa.js';
import { crearVecinos } from './logica/vecinos.js';
import { ZONAS } from './logica/datos/zonas/indice.js';
import { crearPartida, actualizar } from './logica/partida.js';
import { prepararRing } from './logica/ring.js';
import { ENEMIGOS } from './logica/datos/enemigos.js';
import { TRAJES, TRAJE_INICIAL, ORDEN_HECHIZOS } from './logica/datos/jugador.js';
import { crearLienzo, ajustarLienzo } from './salidas/render/lienzo.js';
import { crearCamara } from './salidas/render/camara.js';
import { crearEfectos, actualizarEfectos } from './salidas/render/efectos.js';
import { reaccionarVisual } from './salidas/render/reacciones.js';
import { dibujarEscena } from './salidas/render/escena.js';
import { cargarSprites } from './salidas/render/sprites.js';
import { todosLosSprites } from './salidas/render/aspecto.js';
import { crearSonido } from './salidas/audio/sonido.js';
import { reaccionarSonido } from './salidas/audio/reacciones.js';
import { crearMusica } from './salidas/audio/musica.js';
import { crearGrabaciones } from './salidas/audio/grabaciones.js';
import { crearPasos } from './salidas/audio/pasos.js';
import { crearLugares } from './salidas/audio/lugares.js';
import { conectarBotonMusica } from './entradas/boton-musica.js';
import { crearDialogo } from './salidas/ui/dialogo.js';
import { crearCharla } from './salidas/ui/charla.js';
import { crearHud } from './salidas/ui/hud.js';
import { ocultarModal } from './salidas/ui/modal.js';
import { reaccionarInterfaz } from './salidas/ui/reacciones.js';
import { SALUDO } from './salidas/ui/textos.js';

const DT_MAXIMO = 0.04;
const DT_INICIAL = 0.016;

export function iniciarJuego(documento, ventana) {
  const modoEditor = editorPedido(ventana);
  if (modoEditor === 'editar') return iniciarEditor(documento, ventana);
  if (modoEditor === 'mazmorra') return iniciarEditorMazmorra(documento, ventana);
  const controles = crearControles();
  const lienzo = crearLienzo(documento.getElementById('game'), ventana, documento);
  const sonido = crearSonido(ventana);
  const grabaciones = crearGrabaciones(ventana, sonido); // música y efectos de ElevenLabs (si están)
  const musica = crearMusica(sonido, grabaciones);
  const pasos = crearPasos(grabaciones); // los pasos de Aguakate al andar
  const lugares = crearLugares(sonido, grabaciones, musica.salida); // fuente, molinos y agua: más fuerte cerca
  const dialogo = crearDialogo(documento.getElementById('speech'));
  const charla = crearCharla(documento);
  const hud = crearHud(documento);
  cargarSprites(documento, ventana, todosLosSprites());
  const ZONA_DE_PRUEBA = { probar: 'aldea', probarMazmorra: TEMPLO.id };
  const zonaInicial = ZONA_DE_PRUEBA[modoEditor] ?? zonaPedida(ventana, Object.keys(ZONAS)) ?? undefined;
  const velocidad = velocidadPedida(ventana);
  const ring = modoEditor ? null : ringPedido(ventana, Object.keys(ENEMIGOS)); // ?ring=slimeRojo,… → arena de pruebas
  // El traje y las magias se ganan con las misiones del mago. Para probar: ?magias=todas (en el ring, todas de serie) o ?traje=mago.
  const magias = magiasPedidas(ventana, ORDEN_HECHIZOS) ?? (ring ? [...ORDEN_HECHIZOS] : null);
  const traje = magias ? 'mago' : trajePedido(ventana, TRAJES, TRAJE_INICIAL);
  const vestir = p => {
    p.jugador.traje = traje;
    if (magias) Object.assign(p.jugador, { magias: [...magias], hechizo: magias[0] });
    return p;
  };
  const nuevaPartida = () => vestir(crearPartidaPedida());
  const crearPartidaPedida = () => {
    if (!ring) {
      const p = crearPartida({ zona: zonaInicial });
      if (modoEditor === 'probar') {
        const borrador = validarBorrador(leerBorrador(ventana), ALDEA);
        if (borrador) {
          p.adornos = borrador.adornos;
          p.vecinos = crearVecinos({ ...ALDEA, vecinos: borrador.vecinos });
          p.mapa = crearMapa({ ...ALDEA, adornos: borrador.adornos });
        }
      }
      if (modoEditor === 'probarMazmorra') {
        const borrador = validarMazmorra(leerBorrador(ventana, CLAVE_BORRADOR_MAZMORRA), TEMPLO);
        if (borrador) estrenarZona(p, zonaDeBorrador(TEMPLO, borrador));
      }
      return p;
    }
    const p = crearPartida({ zona: 'ring' });
    prepararRing(p, ring);
    return p;
  };
  let partida = nuevaPartida();
  let efectos = crearEfectos();
  let camara = crearCamara();
  let reloj = 0;
  let ultimo = 0;

  function reiniciar() {
    partida = nuevaPartida();
    efectos = crearEfectos();
    camara = crearCamara();
    controles.soltarTodo();
  }

  function empezar() {
    if (partida.ganado || partida.perdido) reiniciar();
    partida.activo = true;
    musica.iniciar(); // el navegador solo deja sonar tras un toque del jugador
    grabaciones.cargar();
    ocultarModal(documento);
    dialogo.decir(SALUDO, reloj);
  }

  function repartirEventos() {
    for (const evento of partida.eventos) {
      reaccionarVisual(efectos, evento);
      reaccionarSonido(sonido, evento, grabaciones);
      reaccionarInterfaz(documento, { dialogo, charla }, evento, reloj);
    }
    partida.eventos.length = 0;
  }

  function fotograma(ms) {
    const dt = Math.min(DT_MAXIMO, (ms - ultimo) / 1000 || DT_INICIAL) * velocidad;
    ultimo = ms;
    reloj += dt;
    const congelado = partida.pausaImpacto > 0;
    actualizar(partida, { mover: controles.mover(), acciones: controles.acciones }, dt);
    if (!congelado) controles.acciones.clear(); // durante la micropausa las pulsaciones esperan
    repartirEventos();
    actualizarEfectos(efectos, dt);
    dialogo.refrescar(reloj);
    charla.refrescar(partida, reloj);
    musica.actualizar(partida);
    pasos.actualizar(partida);
    lugares.actualizar(partida);
    hud.pintar(partida);
    dibujarEscena(lienzo, partida, efectos, camara, reloj);
    ventana.requestAnimationFrame(fotograma);
  }

  conectarTeclado(documento, ventana, controles, () => { reiniciar(); empezar(); });
  conectarTactil(documento, ventana, controles);
  conectarBotonMusica(documento, ventana, musica);
  documento.getElementById('start').onclick = empezar;
  ventana.addEventListener('resize', () => ajustarLienzo(lienzo, ventana));
  ventana.requestAnimationFrame(fotograma);

  return { estado: () => partida };
}
