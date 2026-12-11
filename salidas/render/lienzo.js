/*
SUME DOCBLOCK

Nombre: lienzo
Tipo: Salida

Entradas:
- El elemento <canvas>, la ventana (tamaño y densidad de píxeles) y el
  documento (para crear capas fuera de pantalla).

Acciones:
- Ajusta el lienzo al tamaño de la ventana (máx. 2× densidad) y calcula la
  escala de la escena para que quepa en móvil y escritorio.

Salidas:
- crearLienzo(canvas, ventana, documento): { ctx, ancho, alto, dpr, escala, crearCapa }.
  crearCapa(ancho, alto) devuelve un <canvas> auxiliar, o null sin documento real.
- ajustarLienzo(lienzo, ventana): void.
*/

export function ajustarLienzo(lienzo, ventana) {
  const { canvas } = lienzo;
  lienzo.ancho = ventana.innerWidth;
  lienzo.alto = ventana.innerHeight;
  lienzo.dpr = Math.min(ventana.devicePixelRatio || 1, 2);
  canvas.width = Math.round(lienzo.ancho * lienzo.dpr);
  canvas.height = Math.round(lienzo.alto * lienzo.dpr);
  canvas.style.width = lienzo.ancho + 'px';
  canvas.style.height = lienzo.alto + 'px';
  lienzo.escala = Math.min(1.18, Math.max(0.7, Math.min(lienzo.ancho / 900, lienzo.alto / 590)));
}

function creadorDeCapas(documento) {
  if (typeof documento?.createElement !== 'function') return () => null;
  return (ancho, alto) => {
    const capa = documento.createElement('canvas');
    capa.width = Math.max(1, Math.ceil(ancho));
    capa.height = Math.max(1, Math.ceil(alto));
    return capa;
  };
}

export function crearLienzo(canvas, ventana, documento) {
  const lienzo = { canvas, ctx: canvas.getContext('2d'), ancho: 0, alto: 0, dpr: 1, escala: 1, crearCapa: creadorDeCapas(documento) };
  ajustarLienzo(lienzo, ventana);
  return lienzo;
}
