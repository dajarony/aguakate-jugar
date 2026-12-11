/*
SUME DOCBLOCK

Nombre: aspecto
Tipo: Salida

Entradas:
- Ninguna.

Acciones:
- Tabla de qué sprite usa cada cosa del juego y a qué altura (px de escena;
  un adorno puede llevar `pie`, px bajo el centro de su casilla, y `ancla`):
  enemigos (pose quieto, preaviso, herido y fase), árboles, adornos, muros,
  puerta y puente, y las piezas del Templo de la Raíz (muro del templo y
  mecanismos). Cambiar el aspecto = tocar esta tabla.

Salidas:
- ASPECTO_HEROE, COLOR_HECHIZO (magias del mago), ASPECTO_ENEMIGOS, ASPECTO_VECINOS, ARBOLES, ASPECTO_ADORNOS, MURO, PUERTA, PUENTE,
  TEMPLO (por pieza: sprite, alto, ancla y casilla, que es lo que ocupa su base en casillas),
  alturaEnemigo(tipo), spriteDeAdorno(adorno), todosLosSprites().
*/

import { BALDOSAS, SUELOS_TEMPLO } from './baldosas.js';
import { ANIMACIONES } from './animaciones.js';
import { CASILLA } from './iso.js';
import { PIEZAS_TEMPLO } from './templo-piezas.js';

/*
 * Por enemigo: altura en escena y sprite de cada pose.
 * quieto, aviso (preaviso genérico), avisos[ataque], estados[estado], derecha (sus animaciones miran a la derecha),
 * herido, fase / final (Guardián).
 */
export const ASPECTO_ENEMIGOS = Object.freeze({
  tomato: {
    // anim: sus animaciones por fotogramas (animaciones.js); los sprites sueltos quedan por si no cargan.
    alto: 54, anim: 'tomate', altoAnim: 50, quieto: 'enemigos-1/tomate', aviso: 'enemigos-1/tomate-giro', herido: 'enemigos-1/tomate-herido',
    estados: { embistiendo: 'enemigos-1/tomate-embestida', mareado: 'enemigos-1/tomate-herido' },
  },
  slime: { arrastra: true, baba: '#9fe06399', alto: 48, anim: 'slime-verde', altoAnim: 44, quieto: 'enemigos-1/slime', aviso: 'enemigos-1/slime-salto', herido: 'enemigos-1/slime-herido' },
  slimeChico: { arrastra: true, baba: '#9fe06399', alto: 32, anim: 'slime-verde', altoAnim: 28, quieto: 'enemigos-1/slime-verde', aviso: 'enemigos-1/slime-salto', herido: 'enemigos-1/slime-herido' },
  // Slimes de colores: solo animaciones; su dibujo de respaldo es su primer «quieto».
  slimeAzul: { arrastra: true, baba: '#6fc6f099', alto: 46, anim: 'slime-azul', altoAnim: 46, quieto: 'anim/slime-azul/quieto/000', aviso: 'anim/slime-azul/aviso/000', herido: 'anim/slime-azul/golpe/000' },
  slimeMorado: { arrastra: true, baba: '#b48be899', alto: 52, anim: 'slime-morado', altoAnim: 52, quieto: 'anim/slime-morado/quieto/000', aviso: 'anim/slime-morado/aviso/000', herido: 'anim/slime-morado/golpe/000' },
  slimeMoradoChico: { arrastra: true, baba: '#b48be899', alto: 32, anim: 'slime-morado', altoAnim: 32, quieto: 'anim/slime-morado/quieto/000', aviso: 'anim/slime-morado/aviso/000', herido: 'anim/slime-morado/golpe/000' },
  slimeRojo: { arrastra: true, baba: '#e0584e99', alto: 60, anim: 'slime-rojo', altoAnim: 60, quieto: 'anim/slime-rojo/quieto/000', aviso: 'anim/slime-rojo/aviso/000', herido: 'anim/slime-rojo/golpe/000' },
  // Hongo: láminas del propietario (estándar de 9, 2026-10-17); sus dibujos miran a la derecha.
  mushroom: { alto: 58, anim: 'hongo', altoAnim: 54, derecha: true, quieto: 'enemigos-1/hongo', aviso: 'enemigos-1/hongo-esporas', herido: 'enemigos-1/hongo-herido' },
  // Pimiento morado: solo animaciones (láminas del propietario, 2026-10-17); su dibujo de respaldo es su primer «quieto».
  pimientoMorado: { alto: 62, anim: 'pimiento-morado', altoAnim: 58, derecha: true, quieto: 'anim/pimiento-morado/quieto/000', aviso: 'anim/pimiento-morado/aviso/000', herido: 'anim/pimiento-morado/golpe/000' },
  golem: {
    // anim: láminas del propietario (estándar, 2026-10-17): quieto, andar, aviso, ataque, golpe y derrota.
    // derecha: sus dibujos miran a la derecha (los de antes miraban a la izquierda), así se voltea al revés.
    alto: 98, anim: 'golem', altoAnim: 96, derecha: true, quieto: 'enemigos-2/golem', aviso: 'enemigos-2/golem-punetazo', herido: 'enemigos-2/golem',
    avisos: { onda: 'enemigos-2/golem-golpe-suelo' },
  },
  zarzal: {
    // anim: láminas del propietario (2026-10-17): quieto, andar, emergiendo (salta del arbusto), aviso, ataque, golpe y derrota.
    // Escondido (oculto) no tiene animación: sigue siendo el arbusto.
    alto: 56, anim: 'zarzal', altoAnim: 54, derecha: true, quieto: 'enemigos-1/zarzal', aviso: 'enemigos-1/zarzal-latigo', herido: 'enemigos-1/zarzal-negro',
    estados: { oculto: 'naturaleza/arbusto', emergiendo: 'enemigos-1/zarzal-emerge' },
  },
  espina: {
    // anim: láminas del propietario (2026-10-17): quieto, andar, aviso (gira), rodando, mareado, golpe y derrota.
    alto: 56, anim: 'espina', altoAnim: 54, derecha: true, quieto: 'enemigos-2/espina', aviso: 'enemigos-2/espina-rodando', herido: 'enemigos-2/espina-herida',
    estados: { oculto: 'naturaleza/arbusto', rodando: 'enemigos-2/espina-rodando-2', mareado: 'enemigos-2/espina-herida' },
  },
  // Cebolla: láminas del propietario (2026-10-17): quieto, 4 direcciones y aviso (carga el espíritu); golpe y derrota, su dibujo de siempre.
  cebolla: { alto: 64, anim: 'cebolla', altoAnim: 62, derecha: true, quieto: 'enemigos-2/cebolla-quieta', aviso: 'enemigos-2/cebolla-dispara', herido: 'enemigos-2/cebolla-torbellino' },
  pimiento: {
    // anim: láminas del propietario (2026-10-17): quieto, andar en 4 direcciones, aviso, llameando (escupe fuego), golpe y derrota.
    alto: 62, anim: 'pimiento', altoAnim: 58, derecha: true, quieto: 'enemigos-2/pimiento', aviso: 'enemigos-2/pimiento-salto', herido: 'enemigos-2/pimiento-explota',
    estados: { llameando: 'enemigos-2/pimiento-fuego' },
  },
  colmena: { alto: 68, quieto: 'colmena-guardian/colmena', aviso: 'colmena-guardian/colmena', herido: 'colmena-guardian/colmena-marron' },
  abeja: { alto: 30, quieto: 'colmena-guardian/abeja', aviso: 'colmena-guardian/abeja-furiosa', herido: 'colmena-guardian/abeja-sorpresa' },
  boss: {
    alto: 165,
    quieto: 'colmena-guardian/guardian-fase-1',
    fase: 'colmena-guardian/guardian-fase-2',
    final: 'colmena-guardian/guardian-fase-3',
    aviso: 'colmena-guardian/guardian',
    herido: 'colmena-guardian/guardian-fase-1',
  },
});

/** El héroe: sprite por pose. El ataque trae el remolino de hojas, por eso es más grande. */
export const ASPECTO_HEROE = Object.freeze({
  alto: 66,
  quieto: 'aguacate/quieto', correr: 'aguacate/correr', salto: 'aguacate/salto',
  dormido: 'aguacate/dormido', saludo: 'aguacate/saludo',
  // Altura de las animaciones por fotogramas (animaciones.js: andar, atacar, golpe).
  altoAnim: 62,
  ataque: 'aguacate-ataque-1/pose', altoAtaque: 150, anclaAtaque: 0.74,
  // Preparación, corte y remate. Cada lámina dibuja al aguacate a un tamaño distinto:
  // alto/ancla/dx igualan el cuerpo (medido por la semilla) para que no crezca ni salte.
  ataques: [
    { sprite: 'aguacate-ataque-3/pose', alto: 127, ancla: 0.829, dx: 11 },
    { sprite: 'aguacate-ataque-2/pose', alto: 148, ancla: 0.61, dx: 9 },
    { sprite: 'aguacate-ataque-1/pose', alto: 96, ancla: 0.91, dx: 23 },
  ],
});

/** Altura visible del enemigo: la usan barra de vida, aviso y marcador. */
export function alturaEnemigo(tipo) {
  return ASPECTO_ENEMIGOS[tipo]?.alto ?? 60;
}

export const ARBOLES = Object.freeze([
  { sprite: 'naturaleza/arbol-frondoso', alto: 150 },
  { sprite: 'naturaleza/arbol-pequeno', alto: 112 },
  { sprite: 'naturaleza/arbol-frutas', alto: 138 },
  { sprite: 'naturaleza/arbol-flor', alto: 138 },
  { sprite: 'naturaleza/pino-grande', alto: 156 },
  { sprite: 'naturaleza/pino-pequeno', alto: 118 },
]);

const ADORNOS = Object.freeze({
  cottage: { sprite: 'aldea/casa', alto: 135 },
  sign: { sprite: 'aldea/cartel', alto: 56 },
  chest: { sprite: 'objetos/cofre', alto: 40 },
  lamp: { sprite: 'aldea/farol', alto: 84 },
  obelisk: { sprite: 'ruinas/pilar', alto: 100 },
  shrine: { sprite: 'ruinas/estatua', alto: 92 },
  mushrooms: { sprite: 'naturaleza/hongos', alto: 40 },
  huerto: { sprite: 'naturaleza/huerto-tomate', alto: 52 },
  huertoZanahoria: { sprite: 'naturaleza/huerto-zanahoria', alto: 52 },
  barril: { sprite: 'objetos/barril', alto: 36 },
  caja: { sprite: 'objetos/caja', alto: 32 },
  arbusto: { sprite: 'naturaleza/arbusto-florido', alto: 46 },
  flores: { sprite: 'naturaleza/flores', alto: 34 },
  planta: { sprite: 'naturaleza/planta-grande', alto: 54 },
  rocas: { sprite: 'naturaleza/rocas-medianas', alto: 44 },
  pilarRoto: { sprite: 'ruinas/pilar-roto-alto', alto: 86 },
  escombros: { sprite: 'ruinas/rocas-musgo', alto: 48 },
  tocon: { sprite: 'objetos/tocon', alto: 38 },
  fuente: { sprite: 'objetos/fuente', alto: 135 },
  mercado: { sprite: 'aldea-2/puesto-rojo', alto: 118 },
  huertoRepollo: { sprite: 'naturaleza/huerto-repollo', alto: 52 },
  huertoCalabaza: { sprite: 'naturaleza/huerto-calabaza', alto: 52 },
  banco: { sprite: 'aldea-2/banco', alto: 40 },
  cajaVerduras: { sprite: 'objetos/caja-verduras', alto: 36 },
  cesta: { sprite: 'objetos/cesta', alto: 32 },
  // Rincón del leñador (lámina del propietario, 2026-10-20).
  toconHacha: { sprite: 'aserradero/tocon-hacha', alto: 46 },
  pilaTroncos: { sprite: 'aserradero/pila-troncos', alto: 52 },
  caballete: { sprite: 'aserradero/caballete', alto: 44 },
  carretillaLena: { sprite: 'aserradero/carretilla', alto: 42 },
  cajaLena: { sprite: 'aserradero/caja-lena', alto: 36 },
  // Adornos de la panadería: no se usan en el pueblo generado; están para ponerlos con el editor (?editor).
  panPuesto: { sprite: 'panaderia/puesto', alto: 110 },
  panMesa: { sprite: 'panaderia/mesa', alto: 44 },
  panEstanteria: { sprite: 'panaderia/estanteria', alto: 60 },
  panCesta: { sprite: 'panaderia/cesta', alto: 34 },
  panSaco: { sprite: 'panaderia/saco', alto: 38 },
  panCaja: { sprite: 'panaderia/caja', alto: 36 },
  panBarrilTrigo: { sprite: 'panaderia/barril-trigo', alto: 44 },
  panLechera: { sprite: 'panaderia/lechera', alto: 36 },
  panPizarra: { sprite: 'panaderia/pizarra', alto: 50 },
  panBuzon: { sprite: 'panaderia/buzon', alto: 48 },
  panBanco: { sprite: 'panaderia/banco', alto: 42 },
  panMantel: { sprite: 'panaderia/mantel', alto: 26 },
  panJardinera: { sprite: 'panaderia/jardinera', alto: 32 },
  panCarretilla: { sprite: 'panaderia/carretilla', alto: 44 },
  panFarol: { sprite: 'panaderia/farol', alto: 70 },
  panValla: { sprite: 'panaderia/valla', alto: 40 },
  // Banderines del mercado (lámina del propietario, 2026-10-22): seis vistas.
  banderas: { sprite: 'aldea-2/banderas/recta-1', alto: 58 },
  banderas2: { sprite: 'aldea-2/banderas/recta-2', alto: 60 },
  banderasLadeadas: { sprite: 'aldea-2/banderas/ladeada-1', alto: 60 },
  banderasLadeadas2: { sprite: 'aldea-2/banderas/ladeada-2', alto: 68 },
  banderasX: { sprite: 'aldea-2/banderas/eje-x', alto: 77 },   // a lo largo de x (╲ en pantalla)
  banderasY: { sprite: 'aldea-2/banderas/eje-y', alto: 75 },   // a lo largo de y (╱ en pantalla)
  arbol: { sprite: 'naturaleza/arbol-frondoso', alto: 150 },
  pino: { sprite: 'naturaleza/pino-grande', alto: 150 },
  maceta: { sprite: 'objetos/maceta', alto: 40 },
  valla: { sprite: 'aldea/cerca-florida', alto: 44 },
  tronco: { sprite: 'objetos/tronco', alto: 34 },
  // Aldea grande (láminas aldea-2)
  arbolGigante: { sprite: 'aldea-2/arbol-gigante', alto: 380 },
  molinoAgua: { sprite: 'aldea-2/molino-agua', alto: 260 },
  embarcadero: { sprite: 'aldea-2/embarcadero', alto: 90 },
  arbolCaido: { sprite: 'aldea-2/arbol-caido', alto: 82 },
  tablon: { sprite: 'aldea-2/tablon', alto: 110 },
  pozo: { sprite: 'aldea-2/pozo', alto: 118 },
  casaRoja: { sprite: 'aldea-2/casa-roja', alto: 235 },
  posada: { sprite: 'aldea-2/posada', alto: 290 },
  casita: { sprite: 'aldea-2/casita', alto: 215 },
  granero: { sprite: 'aldea-2/granero', alto: 260 },
  // Edificios de oficio (láminas del propietario, 2026-10-20).
  panaderia: { sprite: 'aldea-2/panaderia', alto: 270 },
  carpinteria: { sprite: 'aldea-2/carpinteria', alto: 265 },
  botica: { sprite: 'aldea-2/botica', alto: 265 },
  armeria: { sprite: 'aldea-2/armeria', alto: 265 },
  colmenar: { sprite: 'aldea-2/colmenar', alto: 265 },
  puestoAzul: { sprite: 'aldea-2/puesto-azul', alto: 150 },
  puestoAmarillo: { sprite: 'aldea-2/puesto-amarillo', alto: 150 },
  puestoVerde: { sprite: 'aldea-2/puesto-verde', alto: 150 },
  carroVerduras: { sprite: 'aldea-2/carro-verduras', alto: 92 },
  espantapajaros: { sprite: 'aldea-2/espantapajaros', alto: 96 },
  carretilla: { sprite: 'aldea-2/carretilla', alto: 56 },
  vallaX: { sprite: 'aldea-2/vallas-a/corta', alto: 40 },   // a lo largo de x (╲ en pantalla)
  vallaY: { sprite: 'aldea-2/vallas-b/corta', alto: 40 },   // a lo largo de y (╱ en pantalla)
  molinoViento: {
    // Molino nuevo (laboratorio molino-aspas-2d, 2026-10-17): edificio fijo y rotor hueco que gira sobre el eje del dibujo.
    // Medidas en píxeles de las láminas (ver molino-aspas-2d/entrega-transparente/montaje.json en el laboratorio).
    sprite: 'aldea-2/molino-viento-2', alto: 300,
    aspas: {
      sprite: 'aldea-2/aspas-huecas', lado: 1254,
      eje: { x: 448, y: 498 },               // punta del eje en el edificio (1231 × 1278)
      hueco: { x: 603.526, y: 614.816 },     // centro del agujero del rotor
      escala: 0.43, proyeccion: 0.8053, enderezar: 1.2418, // el rotor viene dibujado en elipse: se endereza, gira y se vuelve a proyectar
      punta: { rx: 13, ry: 19 },             // la punta del eje se redibuja por delante del buje
      vel: 1.05,                             // radianes por segundo (una vuelta cada ~6 s)
    },
  },
  orilla: { sprites: Array.from({ length: 20 }, (_, i) => `aldea-2/orillas/orilla-${i + 1}`), alto: 46 },
});

// Piezas del Templo de la Raíz como adornos (`templo-<pieza>`): su losa de base asoma media casilla por delante.
export const PIE_TEMPLO = 40;
export const ASPECTO_ADORNOS = Object.freeze({
  ...ADORNOS,
  ...Object.fromEntries(Object.entries(PIEZAS_TEMPLO).map(([nombre, p]) => [`templo-${nombre}`, { sprite: p.sprite, alto: p.alto, pie: PIE_TEMPLO, ancla: 1 }])),
});

/** Sprite de un adorno: fijo, o elegido por su variante si el aspecto tiene varios. */
export function spriteDeAdorno(adorno) {
  const aspecto = ASPECTO_ADORNOS[adorno.tipo];
  if (!aspecto) return null;
  if (aspecto.sprites) return aspecto.sprites[((adorno.variante ?? 1) - 1) % aspecto.sprites.length];
  return aspecto.sprite;
}

/** Vecinos de las zonas: sprite (también su cara en la charla) y altura; anim/altoAnim si tienen animaciones (animaciones.js). */
export const ASPECTO_VECINOS = Object.freeze({
  // Granjero Bigotes nuevo (láminas del propietario, 2026-10-16): anda en 4 direcciones.
  granjero: { sprite: 'anim/granjero/andar-frente/000', alto: 74, anim: 'granjero', altoAnim: 74 },
  // Jardinera nueva (láminas del propietario, 2026-10-17): 4 direcciones, quieto, hablar y regar el huerto.
  jardinera: { sprite: 'anim/jardinera/quieto/000', alto: 66, anim: 'jardinera', altoAnim: 66 },
  // Conejo nuevo (láminas del propietario, 2026-10-17): salta en 4 direcciones, quieto y saluda (la pesca está recortada en el laboratorio, sin usar por ahora).
  conejo: { sprite: 'anim/conejo/quieto/000', alto: 46, anim: 'conejo', altoAnim: 50 },
  zanahoria: { sprite: 'verduras/zanahoria-a', alto: 44, anim: 'zanahoria', altoAnim: 44 },
  tomatito: { sprite: 'verduras/tomate-a', alto: 38, anim: 'tomatito', altoAnim: 38 },
  cebollita: { sprite: 'verduras/cebolla-a', alto: 40, anim: 'cebollita', altoAnim: 40 },
  coliflor: { sprite: 'verduras/coliflor-a', alto: 40, anim: 'coliflor', altoAnim: 40 },
  abuelo: { sprite: 'aldea-2/vecino-abuelo/paso-1', pasos: ['aldea-2/vecino-abuelo/paso-1', 'aldea-2/vecino-abuelo/paso-2'], alto: 70 },
  // Florista nueva (láminas del propietario, 2026-10-16): 4 direcciones, quieto, hablar y sus flores.
  florista: { sprite: 'anim/florista/quieto/000', alto: 66, anim: 'florista', altoAnim: 66 },
  // Panadero nuevo (láminas del propietario, 2026-10-16): 4 direcciones, quieto, hablar y enseñar el pan.
  panadero: { sprite: 'anim/panadero/quieto/000', alto: 70, anim: 'panadero', altoAnim: 70 },
  // Panadera nueva (láminas del propietario, 2026-10-17): 4 direcciones, quieto, hablar y amasar el pan.
  panadera: { sprite: 'anim/panadera/quieto/000', alto: 66, anim: 'panadera', altoAnim: 66 },
  // Tendero nuevo (láminas del propietario, 2026-10-17): 4 direcciones, quieto, hablar y enseñar su mercancía.
  tendero: { sprite: 'anim/tendero/quieto/000', alto: 64, anim: 'tendero', altoAnim: 64 },
  // Hortelano nuevo (láminas del propietario, 2026-10-17): 4 direcciones, quieto, hablar, cavar y regar.
  // Leñador rábano (2026-10-20): quieto y 4 direcciones (láminas del estándar) y hachazo (laboratorio linea-animacion-2d).
  lenador: { sprite: 'anim/lenador/quieto/000', alto: 70, anim: 'lenador', altoAnim: 72 },
  hortelano: { sprite: 'anim/hortelano/quieto/000', alto: 68, anim: 'hortelano', altoAnim: 68 },
  apicultora: { sprite: 'anim/apicultora/quieto/000', alto: 66, anim: 'apicultora', altoAnim: 66 },
  // Carpintero nuevo (láminas del propietario, 2026-10-16): 4 direcciones, quieto, hablar y martillear.
  carpintero: { sprite: 'anim/carpintero/quieto/000', alto: 68, anim: 'carpintero', altoAnim: 68 },
  brocoli: { sprite: 'verduras/brocoli-a', alto: 46, anim: 'brocoli', altoAnim: 46 },
  pepino: { sprite: 'verduras/pepino-a', alto: 46, anim: 'pepino', altoAnim: 46 },
  pimentito: { sprite: 'verduras/pimiento-a', alto: 42, anim: 'pimentito', altoAnim: 42 },
  bokchoy: { sprite: 'verduras/bokchoy', alto: 50, anim: 'bokchoy', altoAnim: 50 },
  zanahorito: { sprite: 'verduras/zanahoria-b', alto: 42, anim: 'zanahorito', altoAnim: 42 },
  // Exploradora nueva (láminas del propietario, 2026-10-17): 4 direcciones, quieto, hablar y recoger hierbas.
  exploradora: { sprite: 'anim/exploradora/quieto/000', alto: 68, anim: 'exploradora', altoAnim: 68 },
  // Vecinos nuevos (láminas del propietario): solo animaciones; su cara en la charla es su primer dibujo «quieto».
  'tomatera': { sprite: 'anim/tomatera/quieto/000', alto: 56, anim: 'tomatera', altoAnim: 56 },
  'zanahoria-aventurera': { sprite: 'anim/zanahoria-aventurera/quieto/000', alto: 56, anim: 'zanahoria-aventurera', altoAnim: 56 },
  'brocoli-caballero': { sprite: 'anim/brocoli-caballero/quieto/000', alto: 62, anim: 'brocoli-caballero', altoAnim: 62 },
  'mago': { sprite: 'anim/mago/quieto/000', alto: 60, anim: 'mago', altoAnim: 60 },
  'calabaza-granjera': { sprite: 'anim/calabaza-granjera/quieto/000', alto: 54, anim: 'calabaza-granjera', altoAnim: 54 },
  'fresa-curandera': { sprite: 'anim/fresa-curandera/quieto/000', alto: 52, anim: 'fresa-curandera', altoAnim: 52 },
  'ajo-sabio': { sprite: 'anim/ajo-sabio/quieto/000', alto: 52, anim: 'ajo-sabio', altoAnim: 52 },
  'nabo-carpintero': { sprite: 'anim/nabo-carpintero/quieto/000', alto: 52, anim: 'nabo-carpintero', altoAnim: 52 },
  'maiz-bardo': { sprite: 'anim/maiz-bardo/quieto/000', alto: 54, anim: 'maiz-bardo', altoAnim: 54 },
});

export const MURO = Object.freeze({ sprite: 'ruinas/muro-ruina', alto: 84 });
export const PUERTA = Object.freeze({ sprite: 'ruinas/arco', alto: 104 });
export const PUENTE = Object.freeze({ sprite: 'aldea/puente', alto: 58, voltear: true });

/*
 * Piezas del Templo de la Raíz (laboratorio, templo-raiz-assets/sprites/datos.json):
 * alto y pie de la lámina y ancho de su base en píxeles; casilla = cuántas casillas
 * ocupa esa base en el juego. Así la base de cada pieza encaja en su rombo.
 */
function pieza(nombre, alto, pie, base, casilla = 1) {
  return Object.freeze({ sprite: `templo/${nombre}`, alto: alto * CASILLA.ancho * casilla / base, ancla: pie / alto, casilla });
}
const losaTemplo = nombre => pieza(nombre, 167, 163, 165, 0.92);
export const TEMPLO = Object.freeze({
  muro: pieza('muro', 325, 321, 224),
  rejaCerrada: pieza('reja-abierta', 249, 245, 195),   // las raíces de pie cierran el paso…
  rejaAbierta: pieza('reja-cerrada', 249, 245, 195),   // …y tumbadas en el suelo lo dejan libre
  puertaCerrada: pieza('puerta-cerrada', 393, 389, 374, 1.5),
  puertaAbierta: pieza('puerta-abierta', 393, 389, 374, 1.5),
  losaSubida: losaTemplo('losa-subida'),
  losaHundida: losaTemplo('losa-hundida'),
  losaAcertada: losaTemplo('losa-acertada'),
  losaGota: losaTemplo('losa-gota'),
  losaBrote: losaTemplo('losa-brote'),
  losaOlas: losaTemplo('losa-olas'),
  losaHoja: losaTemplo('losa-hoja'),
  bloque: pieza('bloque', 257, 253, 184, 0.95),
  bloqueHundido: pieza('bloque-hundido', 263, 259, 339, 1.25),
  espinasArriba: pieza('espinas-arriba', 220, 216, 200),
  espinasAbajo: pieza('espinas-abajo', 220, 216, 200),
  // La estatua según hacia dónde mira (0: +x, 1: +y, 2: −x, 3: −y).
  estatuas: Object.freeze([
    pieza('estatua-derecha', 188, 184, 126, 0.8),
    pieza('estatua-izquierda', 188, 184, 126, 0.8),
    pieza('estatua-espalda', 188, 184, 126, 0.8),
    pieza('estatua-espalda', 188, 184, 126, 0.8),
  ]),
  tronco: pieza('tronco', 365, 302, 285, 1.1),
  cofreCerrado: pieza('cofre-cerrado', 243, 239, 195, 0.7),
  cofreAbierto: pieza('cofre-abierto', 243, 239, 195, 0.7),
  tablilla: pieza('tablilla', 225, 221, 228, 0.8),
  palancaQuieta: pieza('palanca-izquierda', 290, 286, 216, 0.7),
  palancaEchada: pieza('palanca-derecha', 290, 286, 216, 0.7),
});

/** Colores de cada magia del mago: chispas (claras y oscuras) y ondas. */
export const COLOR_HECHIZO = Object.freeze({
  fuego: Object.freeze({ chispa: '#ffe27a', brasa: '#ff6a2a', onda: '#ffb347' }),
  hielo: Object.freeze({ chispa: '#f2fdff', brasa: '#7fd6ff', onda: '#bdeeff' }),
  enredadera: Object.freeze({ chispa: '#d8ff9a', brasa: '#5fae3c', onda: '#8fdc5a' }),
  rayo: Object.freeze({ chispa: '#fff6a8', brasa: '#3aa0ff', onda: '#8fd0ff' }),
  invocacion: Object.freeze({ chispa: '#f3d9ff', brasa: '#8a4dff', onda: '#c9a2ff' }),
});

export function todosLosSprites() {
  const nombres = new Set([MURO.sprite, PUERTA.sprite, PUENTE.sprite, ...Object.values(BALDOSAS).flat(), ...Object.values(SUELOS_TEMPLO).flat()]);
  for (const a of Object.values(ASPECTO_ENEMIGOS)) {
    for (const [k, v] of Object.entries(a)) if (typeof v === 'string' && k !== 'anim' && k !== 'baba') nombres.add(v); // anim y baba no son dibujos
    for (const grupo of [a.estados, a.avisos]) for (const v of Object.values(grupo ?? {})) nombres.add(v);
  }
  for (const v of Object.values(ASPECTO_HEROE)) if (typeof v === 'string') nombres.add(v);
  for (const v of ASPECTO_HEROE.ataques) nombres.add(v.sprite);
  for (const personaje of Object.values(ANIMACIONES)) for (const a of Object.values(personaje)) for (const s of a.sprites) nombres.add(s);
  nombres.add('enemigos-2/espiritu');
  nombres.add('colmena-guardian/guardian-pilares');
  for (const a of ARBOLES) nombres.add(a.sprite);
  for (const a of Object.values(ASPECTO_ADORNOS)) for (const s of [...(a.sprites ?? [a.sprite]), a.aspas?.sprite].filter(Boolean)) nombres.add(s);
  for (const a of Object.values(ASPECTO_VECINOS)) for (const s of [a.sprite, ...(a.pasos ?? [])]) nombres.add(s);
  for (const p of Object.values(TEMPLO).flat()) nombres.add(p.sprite);
  return [...nombres];
}
