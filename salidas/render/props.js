/*
SUME DOCBLOCK

Nombre: props
Tipo: Salida

Entradas:
- Un adorno de la zona ({ tipo, x, y, voltear? }) y una vista de la partida
  ({ cofreAbierto, cofreCerca, santuarioActivo, t }).

Acciones:
- Dibuja cada adorno con su sprite (aspecto.js) y sus añadidos (aviso del
  cofre, brillo del santuario, aspas del molino girando). Sin sprite, o con el cofre ya abierto, usa
  su función por código de la tabla DIBUJOS.

Salidas:
- dibujarProp(adorno, vista).
*/

import { pincel, poligono, elipse, circulo, linea, texto } from './pincel.js';
import { iso } from './iso.js';
import { dibujarSprite, copiaSprite, imagenSprite } from './sprites.js';
import { ASPECTO_ADORNOS, spriteDeAdorno } from './aspecto.js';

function casa() {
  elipse(0, 5, 49, 15, '#2d462d66');
  poligono([[-37, -4], [-37, -46], [-4, -60], [32, -45], [32, -4], [-4, 13]], '#ebc88a', '#6f5939', 3);
  poligono([[-44, -42], [-4, -86], [43, -43], [-1, -47]], '#4c843f', '#29552a', 4);
  poligono([[-4, -86], [43, -43], [43, -34], [-4, -76]], '#78ad48', '#4f7436', 2);
  poligono([[-13, 9], [-13, -26], [6, -34], [6, 13]], '#704c2e', '#c79d5a', 2);
  circulo(0, -12, 2.8, '#f7d25d');
  circulo(23, -25, 8, '#ffef9d', '#975b30', 3);
  linea(-29, -59, -20, -55, '#cde57c', 6);
}

function cartel() {
  linea(0, 0, 0, -36, '#604224', 7);
  poligono([[-29, -46], [26, -46], [33, -35], [24, -25], [-30, -25]], '#a16a36', '#624121', 3);
  linea(-13, -37, 13, -37, '#f6d999', 2);
}

function cofre(vista) {
  elipse(0, 1, 20, 7, '#25362066');
  if (vista.cofreAbierto) {
    poligono([[-18, -17], [0, -9], [18, -17], [18, -30], [0, -38], [-18, -30]], '#9b5d2f', '#55351d', 2);
    poligono([[-18, -8], [0, 0], [18, -8], [18, -22], [0, -15], [-18, -22]], '#8d5228', '#50351b', 2);
    circulo(0, -25, 5, '#ffe373');
    return;
  }
  poligono([[-18, -7], [0, 0], [18, -7], [18, -21], [0, -29], [-18, -21]], '#8b542b', '#50351b', 2);
  poligono([[-20, -22], [0, -33], [20, -22], [0, -13]], '#c68b42', '#654425', 3);
  linea(0, -32, 0, -7, '#f8cc6b', 5);
  circulo(0, -15, 5, '#ffe7a3', '#a87535', 1.5);
  if (vista.cofreCerca) texto('E / ✋', 0, -47, { fuente: 'bold 15px system-ui', relleno: '#fff4bc' });
}

function farol() {
  linea(0, 0, 0, -51, '#513b2b', 7);
  linea(-10, -50, 10, -50, '#523720', 4);
  circulo(0, -56, 10, '#ffd86b77');
  poligono([[-9, -52], [0, -69], [9, -52], [7, -38], [-7, -38]], '#e7b654', '#654021', 3);
  circulo(0, -51, 4, '#fff6a9');
  linea(0, -38, 0, -29, '#ffcd64', 3);
}

function obelisco() {
  elipse(0, 3, 22, 8, '#18352766');
  poligono([[-17, -5], [0, 3], [17, -5], [17, -56], [0, -65], [-17, -56]], '#858f76', '#475e4b', 3);
  poligono([[-17, -56], [0, -65], [17, -56], [0, -47]], '#b6b99b', '#5f7c59', 2);
  circulo(0, -38, 8, '#b7ff6c88');
  circulo(0, -38, 3, '#efffc5');
  linea(-14, -12, 14, -12, '#4b7c43', 3);
}

function santuario(vista) {
  const g = pincel();
  elipse(0, 2, 42, 16, '#1b3c2777');
  poligono([[-36, -4], [0, -23], [36, -4], [0, 12]], '#c5bc84', '#626e52', 3);
  poligono([[-20, -24], [0, -50], [20, -24], [19, -5], [0, 4], [-19, -5]], '#819574', '#4e6648', 3);
  circulo(0, -23, 13, '#a8ef6388', '#eff0a8', 2);
  circulo(0, -23, 6, '#e4ffb1');
  if (!vista.santuarioActivo) return;
  g.globalAlpha = 0.6 + 0.3 * Math.sin(vista.t * 3);
  circulo(0, -23, 21, '#d0ff7e77');
  g.globalAlpha = 1;
}

function setas() {
  for (let i = 0; i < 3; i++) {
    const dx = (i - 1) * 12, dy = Math.sin(i) * 3;
    linea(dx, dy, dx, dy - 9, '#e8caaa', 5);
    elipse(dx, dy - 12, 8, 5, i % 2 ? '#a4569a' : '#c66a56');
    circulo(dx - 3, dy - 14, 2, '#ffe9c7');
  }
}

const DIBUJOS = Object.freeze({
  cottage: casa, sign: cartel, chest: cofre, lamp: farol,
  obelisk: obelisco, shrine: santuario, mushrooms: setas,
});

const EXTRAS = Object.freeze({
  molinoViento: (s, alto, vista, adorno) => {
    const { sprite, aspas: a } = ASPECTO_ADORNOS.molinoViento;
    const lamina = imagenSprite(sprite);
    if (!lamina) return;
    // Se trabaja en píxeles de la lámina del edificio, colocada igual que la dibuja dibujarSprite (ancla 0.96).
    const W = lamina.naturalWidth, H = lamina.naturalHeight, k = alto / H;
    const edificio = copiaSprite(sprite, alto), rotor = copiaSprite(a.sprite, a.lado * k * a.escala);
    if (!edificio || !rotor) return;
    const g = pincel();
    g.save();
    g.translate(s.x, s.y + 4);
    if (adorno.voltear) g.scale(-1, 1);
    g.scale(k, k);
    g.translate(-W / 2, -H * 0.96);
    // Rotor: proyección fija del plano de las aspas; dentro gira el dibujo ya enderezado y centrado en su agujero.
    g.save();
    g.translate(a.eje.x, a.eje.y);
    g.scale(a.escala * a.proyeccion, a.escala);
    g.rotate(vista.t * a.vel);
    g.scale(a.enderezar, 1);
    g.translate(-a.hueco.x, -a.hueco.y);
    g.drawImage(rotor, 0, 0, a.lado, a.lado);
    g.restore();
    // La punta original del eje, por delante del buje.
    g.beginPath();
    g.ellipse(a.eje.x, a.eje.y, a.punta.rx, a.punta.ry, 0, 0, Math.PI * 2);
    g.clip();
    g.drawImage(edificio, 0, 0, W, H);
    g.restore();
  },
  chest: (s, alto, vista) => {
    if (vista.cofreCerca) texto('E / ✋', s.x, s.y - alto - 8, { fuente: 'bold 15px system-ui', relleno: '#fff4bc', borde: '#4a3216', grosor: 4 });
  },
  shrine: (s, alto, vista) => {
    if (!vista.santuarioActivo) return;
    const g = pincel();
    g.globalAlpha = 0.5 + 0.3 * Math.sin(vista.t * 3);
    circulo(s.x, s.y - alto * 0.45, 26, '#d0ff7e66');
    g.globalAlpha = 1;
  },
});

function dibujarConSprite(adorno, s, vista) {
  const aspecto = ASPECTO_ADORNOS[adorno.tipo];
  if (!aspecto || (adorno.tipo === 'chest' && vista.cofreAbierto)) return false;
  const opciones = { alto: aspecto.alto, voltear: Boolean(adorno.voltear), ancla: aspecto.ancla ?? 0.96 };
  if (!dibujarSprite(spriteDeAdorno(adorno), s.x, s.y + (aspecto.pie ?? 4), opciones)) return false;
  EXTRAS[adorno.tipo]?.(s, aspecto.alto, vista, adorno);
  return true;
}

export function dibujarProp(adorno, vista) {
  const g = pincel();
  const s = iso(adorno.x, adorno.y);
  if (dibujarConSprite(adorno, s, vista)) return;
  g.save();
  g.translate(s.x, s.y);
  DIBUJOS[adorno.tipo]?.(vista);
  g.restore();
}
