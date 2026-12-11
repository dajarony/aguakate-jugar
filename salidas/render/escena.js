/*
SUME DOCBLOCK

Nombre: escena
Tipo: Salida

Entradas:
- El lienzo, la partida, los efectos visuales, la cámara y el reloj.

Acciones:
- Compone un fotograma en capas (los efectos pintados a mano, como la bola de
  hojas y su estallido, salen de efectos-dibujados.js): cielo → (cámara + sacudida) suelo fijo
  con agua animada → losas de los mecanismos →
  avisos de ataque y fuego en el suelo → ondas y anillo del objetivo →
  objetos por profundidad → ambiente (mariposas, humo, hojas) → pilares y proyectiles enemigos → rombo del
  objetivo → disparos, partículas y números → viñeta → destello de pantalla.
  Solo dibuja los objetos que caen dentro de la pantalla.

Salidas:
- dibujarEscena(lienzo, partida, efectos, camara, t): void.
*/

import { fijarPincel } from './pincel.js';
import { dibujarCielo, dibujarVineta } from './atmosfera.js';
import { crearSuelo, dibujarSuelo } from './suelo.js';
import { fijarResolucion } from './sprites.js';
import { iso } from './iso.js';
import { dibujarObjetos } from './dibujables.js';
import { dibujarLosas } from './mecanismos.js';
import { dibujarAnilloObjetivo, dibujarRomboObjetivo } from './marcador.js';
import { dibujarAvisosSuelo, dibujarAmenazasAltas } from './amenazas.js';
import { dibujarAmbiente } from './ambiente.js';
import { dibujarAnimados, dibujarPortales } from './efectos-dibujados.js';
import { dibujarDisparos, dibujarParticulas, dibujarOndas, dibujarRayos, dibujarMarcas, dibujarColumnas, dibujarNumeros, dibujarCortes, dibujarDespedidas, dibujarDestello, dibujarFundido } from './dibujo-efectos.js';
import { seguirJugador } from './camara.js';
import { desplazamientoSacudida } from './efectos.js';

const suelo = crearSuelo();
const MARGEN = Object.freeze({ lado: 160, arriba: 40, abajo: 230 });

/** ¿Puede verse algo apoyado en (x, y)? Los objetos crecen hacia arriba desde los pies. */
function filtroVisible(lienzo, camara) {
  return (x, y) => {
    const p = iso(x, y);
    const sx = camara.x + p.x * lienzo.escala, sy = camara.y + p.y * lienzo.escala;
    return sx > -MARGEN.lado && sx < lienzo.ancho + MARGEN.lado && sy > -MARGEN.arriba && sy < lienzo.alto + MARGEN.abajo;
  };
}

/** ¿Se ve algo de este rectángulo de escena? */
function rectVisible(lienzo, camara) {
  return r => {
    const x = camara.x + r.x * lienzo.escala, y = camara.y + r.y * lienzo.escala;
    return x < lienzo.ancho && y < lienzo.alto && x + r.ancho * lienzo.escala > 0 && y + r.alto * lienzo.escala > 0;
  };
}

function dibujarMundo(lienzo, partida, efectos, camara, t) {
  const g = lienzo.ctx;
  const temblor = desplazamientoSacudida(efectos);
  g.save();
  g.translate(camara.x + temblor.x, camara.y + temblor.y);
  g.scale(lienzo.escala, lienzo.escala);
  dibujarSuelo(suelo, lienzo, partida, t, rectVisible(lienzo, camara));
  dibujarLosas(partida, t);
  dibujarAvisosSuelo(partida, t);
  dibujarMarcas(efectos);
  dibujarOndas(efectos);
  dibujarAnilloObjetivo(partida, t);
  dibujarPortales(partida, t); // detrás de los enemigos que arrastra
  const visible = filtroVisible(lienzo, camara);
  dibujarObjetos(partida, t, visible);
  dibujarDespedidas(efectos);
  dibujarAmbiente(partida, t, visible);
  dibujarAmenazasAltas(partida, t);
  dibujarRomboObjetivo(partida, t);
  dibujarDisparos(partida.disparos, t);
  dibujarAnimados(efectos);
  dibujarParticulas(efectos);
  dibujarCortes(efectos);
  dibujarColumnas(efectos);
  dibujarRayos(efectos);
  dibujarNumeros(efectos);
  g.restore();
}

export function dibujarEscena(lienzo, partida, efectos, camara, t) {
  fijarPincel(lienzo.ctx);
  fijarResolucion(lienzo.escala * lienzo.dpr);
  lienzo.ctx.setTransform(lienzo.dpr, 0, 0, lienzo.dpr, 0, 0);
  dibujarCielo(lienzo.ancho, lienzo.alto);
  if (!camara.manual) seguirJugador(camara, partida.jugador, lienzo, partida.zona, partida.mapa);
  dibujarMundo(lienzo, partida, efectos, camara, t);
  dibujarVineta(lienzo.ancho, lienzo.alto);
  dibujarDestello(efectos, lienzo.ancho, lienzo.alto);
  dibujarFundido(efectos, lienzo.ancho, lienzo.alto);
}
