/*
SUME DOCBLOCK

Nombre: datos/enemigos
Tipo: Lógica

Entradas:
- Ninguna.

Acciones:
- Tabla de cada tipo de enemigo: vida, velocidad, retroceso, ritmo de su
  ataque cuerpo a cuerpo y qué comportamiento usa (logica/comportamientos/)
  con sus parámetros. Reglas comunes del combate enemigo.
  Un enemigo nuevo se añade aquí (y su aspecto en salidas/render/aspecto.js).

Salidas:
- ENEMIGOS: por tipo, vida, velocidad, retroceso en casillas (pequeño: el
  siguiente tajo debe seguir alcanzando), ataque cuerpo a cuerpo,
  comportamiento, parámetros y debilidades.
- IA: visión, distancias y límites comunes.
- IMPACTO: micropausa y retroceso al golpear.
- FASE_JEFE: umbrales y velocidades del Guardián.
- PROB_CURA: probabilidad de curar 1 al derrotar a un enemigo menor.
*/

const ATAQUE_BASE = Object.freeze({ preaviso: 0.48, recarga: 1.65, alcanceInicio: 1.08, alcanceGolpe: 1.18 });

export const ENEMIGOS = Object.freeze({
  tomato: Object.freeze({
    ...ATAQUE_BASE, vida: 2, vel: 1.5, retroceso: 0.22,
    comportamiento: 'embestir',
    embestida: Object.freeze({ distanciaMin: 1.7, distanciaMax: 4.5, preaviso: 0.55, velocidad: 6.5, duracion: 0.45, mareo: 0.9, recarga: 2.4, alcance: 0.7 }),
  }),
  slime: Object.freeze({ ...ATAQUE_BASE, vida: 2, vel: 1.5, retroceso: 0.22, comportamiento: 'dividirse', hijos: Object.freeze({ tipo: 'slimeChico', cantidad: 2 }) }),
  slimeChico: Object.freeze({ ...ATAQUE_BASE, vida: 1, vel: 1.9, retroceso: 0.3, preaviso: 0.4, comportamiento: 'cuerpoACuerpo' }),
  // Slimes de colores (propietario, 2026-10-16): verde < azul < morado < rojo.
  slimeAzul: Object.freeze({ ...ATAQUE_BASE, vida: 3, vel: 2.1, retroceso: 0.25, preaviso: 0.4, comportamiento: 'cuerpoACuerpo' }),
  slimeMorado: Object.freeze({ ...ATAQUE_BASE, vida: 4, vel: 1.3, retroceso: 0.16, comportamiento: 'dividirse', hijos: Object.freeze({ tipo: 'slimeMoradoChico', cantidad: 2 }) }),
  slimeMoradoChico: Object.freeze({ ...ATAQUE_BASE, vida: 2, vel: 1.8, retroceso: 0.26, preaviso: 0.4, comportamiento: 'cuerpoACuerpo' }),
  slimeRojo: Object.freeze({
    ...ATAQUE_BASE, vida: 6, vel: 1.6, retroceso: 0.12, dano: 2,
    comportamiento: 'embestir',
    embestida: Object.freeze({ distanciaMin: 1.7, distanciaMax: 5, preaviso: 0.5, velocidad: 7.2, duracion: 0.45, mareo: 0.8, recarga: 2.2, alcance: 0.75 }),
  }),
  mushroom: Object.freeze({
    ...ATAQUE_BASE, vida: 3, vel: 1.3, retroceso: 0.18,
    comportamiento: 'esporas',
    esporas: Object.freeze({ distancia: 3, alcance: 5.5, preaviso: 0.5, recarga: 2.6, velocidad: 3.6, duracion: 2.2, radio: 0.55, lento: 2.2 }),
  }),
  // Pimiento morado (propietario, 2026-10-17): el pimiento fuerte; guarda la distancia y lanza bolas de fuego.
  pimientoMorado: Object.freeze({
    ...ATAQUE_BASE, vida: 4, vel: 1.1, retroceso: 0.15,
    comportamiento: 'esporas',
    esporas: Object.freeze({ clase: 'fuego', distancia: 3.4, alcance: 6, preaviso: 0.7, recarga: 2.2, velocidad: 4.6, duracion: 1.8, radio: 0.5, dano: 1, rafaga: 2, entreDisparos: 0.35 }),
  }),
  golem: Object.freeze({
    ...ATAQUE_BASE, vida: 5, vel: 0.95, retroceso: 0.08,
    comportamiento: 'golpeSuelo',
    onda: Object.freeze({ distancia: 1.9, preaviso: 0.85, radio: 2.2, recarga: 2.8 }),
  }),
  zarzal: Object.freeze({
    preaviso: 0.5, recarga: 1.8, alcanceInicio: 1.6, alcanceGolpe: 1.75,
    vida: 3, vel: 0.9, retroceso: 0.12,
    comportamiento: 'emboscada',
    emboscada: Object.freeze({ despertar: 2.4, emerger: 0.5 }),
  }),
  espina: Object.freeze({
    ...ATAQUE_BASE, vida: 3, vel: 0.8, retroceso: 0.15,
    comportamiento: 'rodar',
    // Ataque sorpresa (propietario, 2026-10-17): espera escondida como un arbusto y sale rodando con un aviso corto.
    emboscada: Object.freeze({ despertar: 3.2 }),
    rodar: Object.freeze({ alcance: 5, preaviso: 0.5, sorpresa: 0.35, velocidad: 5.2, duracion: 1.6, mareo: 1.3, recarga: 1.2, alcanceGolpe: 0.7 }),
  }),
  cebolla: Object.freeze({
    ...ATAQUE_BASE, vida: 3, vel: 1.1, retroceso: 0.2, vuela: true,
    comportamiento: 'fantasma',
    fantasma: Object.freeze({
      distancia: 3, alcance: 5.5, preaviso: 0.45, recarga: 2.8,
      velocidad: 3.2, duracion: 2.4, radio: 0.45, giro: 1.5,
      dano: 2, rafaga: 3, entreDisparos: 0.3, // propietario (2026-10-17): tres espíritus seguidos que quitan 2 corazones
      cicloIntangible: 4.5, intangible: 1.6,
    }),
  }),
  pimiento: Object.freeze({
    ...ATAQUE_BASE, vida: 4, vel: 1.2, retroceso: 0.15,
    debilidad: Object.freeze({ magia: 2 }),
    comportamiento: 'llamarada',
    llamarada: Object.freeze({ distancia: 1.8, alcance: 2.4, preaviso: 0.6, duracion: 0.45, apertura: 0.5, recarga: 2.6, fuegos: 3, vidaFuego: 3, radioFuego: 0.42 }),
  }),
  colmena: Object.freeze({
    ...ATAQUE_BASE, vida: 5, vel: 0, retroceso: 0,
    comportamiento: 'colmena',
    colmena: Object.freeze({ cada: 3.5, maximo: 3, despertar: 7, hijo: 'abeja' }),
  }),
  abeja: Object.freeze({ preaviso: 0.35, recarga: 1.2, alcanceInicio: 0.85, alcanceGolpe: 0.95, vida: 1, vel: 2.4, retroceso: 0.4, vuela: true, comportamiento: 'cuerpoACuerpo' }),
  boss: Object.freeze({
    vida: 12, vel: 0.76, retroceso: 0.03,
    preaviso: 0.75, recarga: 2.6, alcanceInicio: 1.8, alcanceGolpe: 1.85,
    jefe: true,
    comportamiento: 'guardian',
    onda: Object.freeze({ distancia: 2.4, preaviso: 0.9, radio: 2.8, recarga: 3.4 }),
    pilares: Object.freeze({ alcance: 7, aviso: 0.9, activo: 0.35, radio: 0.65, separacion: 1.1, recarga: 4.2 }),
    refuerzos: Object.freeze({ tipo: 'slimeChico', cantidad: 2 }),
  }),
});

export const IA = Object.freeze({
  vision: 6.1,
  distanciaMinima: 0.8,     // no se pega más que esto
  distanciaParada: 1.1,     // los menores se paran aquí; el jefe sigue
  radio: 0.2,
  invTrasGolpe: 0.21,
  aturdimiento: 0.2,
  separacion: 0.65,         // distancia mínima entre enemigos
});

export const IMPACTO = Object.freeze({
  pausa: 0.06,              // micropausa (hitstop) al acertar
  duracionRetroceso: 0.15,
});

export const FASE_JEFE = Object.freeze({ umbral: 6, vel: 1.27, umbralFinal: 3, ritmoFinal: 0.7 });

export const PROB_CURA = 0.6;
