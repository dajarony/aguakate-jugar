/*
SUME DOCBLOCK

Nombre: eventos
Tipo: Contrato

Entradas:
- Ninguna.

Acciones:
- Define los eventos que la lógica emite en `partida.eventos` en cada paso.
  La lógica nunca dibuja ni suena: las salidas reaccionan a estos eventos.

Salidas:
- EVENTO: objeto congelado con el nombre de cada evento.
  Todos llevan `tipo`; los que ocurren en un lugar llevan también `x` e `y`.
*/

export const EVENTO = Object.freeze({
  TAJO: 'tajo',                           // { x, y, dir, acierto, arma: espada|baston }
  DISPARO: 'disparo',                     // { x, y, apuntado, hechizo }
  SIN_ENERGIA: 'sin_energia',
  GOLPE: 'golpe',                         // { x, y, dano, enemigo, jefe, fuente, hechizo, desde }
  ENEMIGO_DERROTADO: 'enemigo_derrotado', // { x, y, enemigo, jefe }
  CURACION: 'curacion',                   // { x, y, cantidad }
  JUGADOR_HERIDO: 'jugador_herido',       // { x, y, dano }
  JUGADOR_DERROTADO: 'jugador_derrotado',
  GOLPE_JEFE: 'golpe_jefe',               // { x, y }
  PREAVISO: 'preaviso',                   // { x, y, enemigo, ataque }
  ESQUIVA: 'esquiva',                     // { x, y }
  RUNA: 'runa',                           // { x, y, indice }
  PUERTA_ABIERTA: 'puerta_abierta',
  PUERTA_CERRADA: 'puerta_cerrada',
  PISTA_RUNA: 'pista_runa',
  PISTA_USAR: 'pista_usar',
  COFRE: 'cofre',                         // { x, y }
  FASE_JEFE: 'fase_jefe',                 // { x, y }
  VICTORIA: 'victoria',
  REBOTE: 'rebote',                       // { x, y } golpe sin efecto (inmune)
  EMBESTIDA: 'embestida',                 // { x, y, dir } tomate o espina
  DIVISION: 'division',                   // { x, y } slime partido en dos
  ONDA: 'onda',                           // { x, y, radio, jefe } golpe de suelo
  EMERGE: 'emerge',                       // { x, y } zarzal sale de su escondite
  INTANGIBLE: 'intangible',               // { x, y } cebolla se vuelve intangible
  PROYECTIL: 'proyectil',                 // { x, y, clase } esporas o espíritu
  RALENTIZADO: 'ralentizado',             // { x, y } esporas en el jugador
  LLAMARADA: 'llamarada',                 // { x, y, dir, alcance, apertura }
  ABEJA: 'abeja',                         // { x, y } la colmena suelta una abeja
  PILARES: 'pilares',                     // { x, y } el Guardián invoca pilares
  REFUERZOS: 'refuerzos',                 // { x, y } el Guardián llama ayuda
  CAMBIO_ZONA: 'cambio_zona',             // { zona, nombre } el jugador entra en otra zona
  HABLAR: 'hablar',                       // { x, y, vecino, linea, charla } charla con un vecino
  ENCARGO: 'encargo',                     // { id, paso: inicio|pendiente|listo|fin, vecino, habla, pagina, x, y, charla } (habla: quién dice esta página)
  // Mecanismos de mazmorra (logica/mecanismos.js)
  LOSA: 'losa',                           // { x, y, activa } se hunde o sube
  PALANCA: 'palanca',                     // { x, y, activa }
  REJA: 'reja',                           // { x, y, abierta }
  EMPUJE: 'empuje',                       // { x, y } un bloque empieza a moverse
  AGARRE: 'agarre',                       // { x, y, agarrado } el aguacate agarra o suelta un bloque
  APARECE: 'aparece',                     // { x, y } aparece un cofre
  PREMIO: 'premio',                       // { x, y, premio: llave|llaveGrande|monedas|corazon, cantidad }
  SIN_LLAVE: 'sin_llave',                 // { x, y, grande } cerradura sin su llave
  SECUENCIA: 'secuencia',                 // { x, y, paso: bien|mal } acertijo de losas en orden
  TABLILLA: 'tablilla',                   // { x, y, simbolos } el aguacate lee una pista
  ESTATUA: 'estatua',                     // { x, y, mira, activa } una estatua gira
  HUNDIDO: 'hundido',                     // { x, y } un bloque cae al agua y hace de puente
  TRAMPA: 'trampa',                       // { x, y, paso: cierra|resuelta }
  HIERBA: 'hierba',                       // { x, y } hierba cortada
  // Traje de mago
  HECHIZO: 'hechizo',                     // { hechizo } el mago elige magia
  EXPLOSION: 'explosion',                 // { x, y, hechizo, radio } una magia del mago explota al chocar
  DESHIELO: 'deshielo',                   // { x, y } se acaba el hielo de un congelado y se rompe
  RAYO: 'rayo',                           // { x, y, puntos: [{ x, y }…] } el rayo salta de enemigo en enemigo
  PORTAL: 'portal',                       // { x, y, alcance } la invocación abre un portal
  NUEVA_MAGIA: 'nueva-magia',             // { traje, magia, x, y } una misión del mago le viste de mago o le enseña una magia
});
