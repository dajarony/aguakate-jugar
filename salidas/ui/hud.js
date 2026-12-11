/*
SUME DOCBLOCK

Nombre: hud
Tipo: Salida

Entradas:
- El documento y la partida (solo lectura).

Acciones:
- Pinta corazones, energía, enemigos restantes, nombre de la zona, misión, consejo
  (o llaves y monedas, si se tienen) y el cartel del Guardián. Solo toca el DOM cuando un valor cambia.
- Vestido de mago: el botón de ataque pasa a «Bastón», el de magia lleva el
  icono y el color de la última magia (la repite) y encima salen las
  burbujas de las magias que ya sabe (se ganan con las misiones del mago):
  tocar una la lanza. Las que no se pueden pagar con la energía que queda, se apagan.

Salidas:
- crearHud(documento): { pintar(partida) }.
*/

import { JUGADOR, MAGIA, HECHIZOS, ORDEN_HECHIZOS } from '../../logica/datos/jugador.js';
import { buscarJefe } from '../../logica/jefe.js';
import { distancia } from '../../logica/util.js';
import { MISION, CONSEJOS, BOTONES } from './textos.js';
import { ZONAS } from '../../logica/datos/zonas/indice.js';
import { encargoEnCurso } from '../../logica/encargos.js';

const DISTANCIA_CARTEL_JEFE = 5;

/** Botón con icono y nombre debajo (como en index.html). */
function etiqueta({ icono, nombre }) {
  return `${icono}<small>${nombre}</small>`;
}

function textoMision(partida) {
  const encargo = encargoEnCurso(partida);
  if (encargo && MISION.encargos[encargo.id]?.[encargo.estado]) return MISION.encargos[encargo.id][encargo.estado];
  if (MISION.zonas[partida.zona]) return MISION.zonas[partida.zona];
  const encendidas = partida.runas.filter(r => r.encendida).length;
  if (encendidas < partida.runas.length) return MISION.runas(encendidas, partida.runas.length);
  return buscarJefe(partida)?.vivo ? MISION.jefe : MISION.fin;
}

function textoExtra(partida) {
  if (partida.llaves > 0 || partida.monedas > 0 || partida.llaveGrande) return CONSEJOS.bolsa(partida.llaves, partida.monedas, partida.llaveGrande);
  return partida.cofreAbierto ? CONSEJOS.cofre : CONSEJOS.inicio;
}

function cartelJefeVisible(partida) {
  const jefe = buscarJefe(partida);
  return Boolean(jefe?.vivo && partida.puertaAbierta && distancia(partida.jugador, jefe) < DISTANCIA_CARTEL_JEFE);
}

export function crearHud(documento) {
  const cache = new Map();
  const poner = (id, texto) => {
    if (cache.get(id) === texto) return;
    cache.set(id, texto);
    documento.getElementById(id).textContent = texto;
  };
  const ponerHtml = (id, html) => {
    if (cache.get(id) === html) return;
    cache.set(id, html);
    documento.getElementById(id).innerHTML = html;
  };
  const pintarEnergia = j => { // cada magia se apaga si no hay energía para ella (la invocación cuesta más)
    const clave = j.traje === 'mago' ? `${j.mana}|${j.hechizo}` : '';
    if (cache.get('sin-energia') === clave) return;
    cache.set('sin-energia', clave);
    const falta = h => j.traje === 'mago' && j.mana < (HECHIZOS[h]?.coste ?? MAGIA.coste);
    documento.querySelectorAll('#hechizos [data-act]').forEach(b => b.classList.toggle('sin-energia', falta(b.dataset.act)));
    documento.getElementById('boton-magia').classList.toggle('sin-energia', falta(j.hechizo));
  };
  const pintarTraje = j => { // solo salen las burbujas de las magias que ya sabe
    const mago = j.traje === 'mago';
    const clave = mago ? `${j.hechizo}|${j.magias.join(',')}` : '';
    if (cache.get('traje') === clave) return;
    cache.set('traje', clave);
    documento.getElementById('hechizos').hidden = !mago || !j.magias.length;
    documento.querySelectorAll('#hechizos [data-act]').forEach(b => { b.hidden = !j.magias.includes(b.dataset.act); });
    ponerHtml('boton-ataque', etiqueta(mago ? BOTONES.baston : BOTONES.espada));
    ponerHtml('boton-magia', etiqueta(mago && j.hechizo ? BOTONES[j.hechizo] : BOTONES.magia));
    const magia = documento.getElementById('boton-magia');
    for (const h of ORDEN_HECHIZOS) magia.classList.toggle(h, mago && h === j.hechizo);
    documento.querySelectorAll('#hechizos [data-act]').forEach(b => b.classList.toggle('elegido', b.dataset.act === j.hechizo));
  };
  return {
    pintar(partida) {
      const j = partida.jugador;
      pintarTraje(j);
      pintarEnergia(j);
      poner('hearts', '♥'.repeat(j.vida) + '♡'.repeat(JUGADOR.vida - j.vida));
      poner('mana', '✦'.repeat(j.mana) + '·'.repeat(JUGADOR.mana - j.mana));
      poner('enemies-count', 'Enemigos: ' + partida.enemigos.filter(e => e.vivo).length);
      poner('mission', textoMision(partida));
      poner('zona-nombre', '· ' + ZONAS[partida.zona].nombre);
      poner('extra-stats', textoExtra(partida));
      documento.getElementById('boss-banner').classList.toggle('visible', cartelJefeVisible(partida));
    },
  };
}
