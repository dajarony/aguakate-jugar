/*
SUME DOCBLOCK

Nombre: pincel
Tipo: Salida

Entradas:
- El contexto 2D del lienzo (fijarPincel) y formas a dibujar.

Acciones:
- Primitivas de dibujo compartidas: polígono, elipse, círculo, línea, texto
  y relleno de trazados. Un "tinte" opcional sustituye todos los colores
  (se usa para el destello blanco al recibir un golpe).

Salidas:
- fijarPincel(ctx), pincel(), conTinte(color, dibujar), rellenar(color, trazo, grosor),
  poligono(), elipse(), circulo(), linea(), texto().
*/

let g = null;
let tinte = null;

export function fijarPincel(ctx) {
  g = ctx;
}

export function pincel() {
  return g;
}

/** Dibuja todo lo que haga `dibujar` con un único color. */
export function conTinte(color, dibujar) {
  const anterior = tinte;
  tinte = color;
  try {
    dibujar();
  } finally {
    tinte = anterior;
  }
}

function color(c) {
  return tinte ?? c;
}

/** Rellena (y opcionalmente perfila) el trazado actual. */
export function rellenar(relleno, trazo = null, grosor = 1) {
  g.fillStyle = color(relleno);
  g.fill();
  if (!trazo) return;
  g.strokeStyle = color(trazo);
  g.lineWidth = grosor;
  g.stroke();
}

export function poligono(puntos, relleno, trazo = null, grosor = 1) {
  g.beginPath();
  g.moveTo(puntos[0][0], puntos[0][1]);
  for (let i = 1; i < puntos.length; i++) g.lineTo(puntos[i][0], puntos[i][1]);
  g.closePath();
  rellenar(relleno, trazo, grosor);
}

export function elipse(x, y, rx, ry, relleno, trazo = null, grosor = 1) {
  g.beginPath();
  g.ellipse(x, y, Math.max(0.01, rx), Math.max(0.01, ry), 0, 0, Math.PI * 2);
  rellenar(relleno, trazo, grosor);
}

export function circulo(x, y, r, relleno, trazo = null, grosor = 1) {
  g.beginPath();
  g.arc(x, y, Math.max(0.01, r), 0, Math.PI * 2);
  rellenar(relleno, trazo, grosor);
}

export function linea(x1, y1, x2, y2, trazo, grosor = 2) {
  g.strokeStyle = color(trazo);
  g.lineWidth = grosor;
  g.lineCap = 'round';
  g.beginPath();
  g.moveTo(x1, y1);
  g.lineTo(x2, y2);
  g.stroke();
}

export function texto(contenido, x, y, { fuente = 'bold 16px system-ui', relleno = '#fff', borde = null, grosor = 4 } = {}) {
  g.font = fuente;
  g.textAlign = 'center';
  if (borde) {
    g.strokeStyle = borde;
    g.lineWidth = grosor;
    g.lineJoin = 'round';
    g.strokeText(contenido, x, y);
  }
  g.fillStyle = relleno;
  g.fillText(contenido, x, y);
}
