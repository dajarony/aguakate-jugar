/*
SUME DOCBLOCK

Nombre: tactil
Tipo: Entrada

Entradas:
- Botones del HTML: palanca con data-palanca (y su pomo .pomo), cruceta con
  data-key y acciones con data-act.

Acciones:
- Palanca: mientras el dedo arrastra el pomo, guarda en controles.palanca el
  vector de pantalla { x, y } (cualquier dirección, largo hasta 1) y mueve el
  pomo bajo el dedo. Al soltar vuelve al centro.
- Cruceta: mantiene pulsada una dirección mientras el dedo está sobre su botón.
- Encola la acción de cada botón de acción. Marca el botón como pulsado.

Salidas:
- conectarTactil(documento, ventana, controles): void.
*/

const MARCA_MS = 140;
const ZONA_MUERTA = 0.18; // fracción del radio en la que el pomo no mueve a Aguakate

function conectarPalanca(base, controles) {
  const pomo = base.querySelector?.('.pomo');
  let dedo = null;
  const colocar = (dx, dy) => { if (pomo) pomo.style.transform = `translate(${dx}px, ${dy}px)`; };
  const seguir = e => {
    const caja = base.getBoundingClientRect();
    const radio = caja.width / 2;
    let dx = e.clientX - (caja.left + radio), dy = e.clientY - (caja.top + caja.height / 2);
    const largo = Math.hypot(dx, dy);
    if (largo > radio) { dx *= radio / largo; dy *= radio / largo; }
    colocar(dx, dy);
    controles.palanca = largo > radio * ZONA_MUERTA ? { x: dx / radio, y: dy / radio } : null;
  };
  const soltar = e => {
    if (e.pointerId !== dedo) return;
    dedo = null;
    controles.palanca = null;
    base.classList.remove('pressed');
    colocar(0, 0);
  };
  base.addEventListener('pointerdown', e => {
    e.preventDefault();
    dedo = e.pointerId;
    base.setPointerCapture?.(e.pointerId);
    base.classList.add('pressed');
    seguir(e);
  });
  base.addEventListener('pointermove', e => { if (e.pointerId === dedo) { e.preventDefault(); seguir(e); } });
  for (const nombre of ['pointerup', 'pointercancel', 'lostpointercapture']) base.addEventListener(nombre, soltar);
}

function conectarCruceta(boton, controles) {
  const direccion = boton.dataset.key;
  const bajar = e => {
    e.preventDefault();
    controles.direcciones.add(direccion);
    boton.classList.add('pressed');
    boton.setPointerCapture?.(e.pointerId);
  };
  const subir = e => {
    e.preventDefault();
    controles.direcciones.delete(direccion);
    boton.classList.remove('pressed');
  };
  boton.addEventListener('pointerdown', bajar);
  for (const nombre of ['pointerup', 'pointercancel', 'lostpointercapture']) boton.addEventListener(nombre, subir);
}

function conectarAccion(boton, ventana, controles) {
  boton.addEventListener('pointerdown', e => {
    e.preventDefault();
    controles.acciones.add(boton.dataset.act);
    boton.classList.add('pressed');
    ventana.setTimeout(() => boton.classList.remove('pressed'), MARCA_MS);
  });
}

export function conectarTactil(documento, ventana, controles) {
  documento.querySelectorAll('[data-palanca]').forEach(b => conectarPalanca(b, controles));
  documento.querySelectorAll('[data-key]').forEach(b => conectarCruceta(b, controles));
  documento.querySelectorAll('[data-act]').forEach(b => conectarAccion(b, ventana, controles));
}
