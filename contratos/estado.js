/*
SUME DOCBLOCK

Nombre: estado
Tipo: Contrato

Entradas:
- Ninguna (solo tipos JSDoc).

Acciones:
- Describe la forma de la partida que comparten lógica y salidas.
  Las salidas solo LEEN este estado; únicamente `logica/` lo modifica.

Salidas:
- Tipos: Vector, Entrada, Jugador, Enemigo, Disparo, Runa, Partida.
*/

/** @typedef {{ x: number, y: number }} Vector */

/**
 * Lo que la entrada entrega a la lógica en cada fotograma.
 * @typedef {{ mover: Vector, acciones: Set<string> }} Entrada
 */

/**
 * @typedef {object} Jugador
 * @property {number} x
 * @property {number} y
 * @property {Vector} dir           última dirección de movimiento (unitaria)
 * @property {number} vida
 * @property {number} mana
 * @property {number} inv           invulnerabilidad restante (s)
 * @property {number} cdEspada
 * @property {number} cdMagia
 * @property {number} cdEsquiva
 * @property {number} tajo          tiempo restante del arco de espada (s)
 * @property {number} esquiva       tiempo restante del impulso (s)
 * @property {Vector} dirEsquiva
 * @property {number} cargaMana     acumulador de regeneración (s)
 * @property {boolean} moviendo
 * @property {string|null} traje    null | 'mago' (se gana con la misión del sombrero)
 * @property {string[]} magias      magias que ya sabe el mago (se ganan con sus misiones)
 * @property {string|null} hechizo  la magia elegida, o null si aún no sabe ninguna
 */

/**
 * @typedef {object} Enemigo
 * @property {string} tipo          clave de ENEMIGOS
 * @property {number} x
 * @property {number} y
 * @property {number} vida
 * @property {number} vidaMax
 * @property {number} vel
 * @property {Vector} dir
 * @property {number} cdAtaque
 * @property {number} preaviso      tiempo hasta que cae el golpe (s)
 * @property {number} inv
 * @property {number} aturdido
 * @property {Vector} retroceso     velocidad de retroceso (casillas/s)
 * @property {number} tRetroceso    tiempo de retroceso restante (s)
 * @property {boolean} moviendo     si avanzó en este paso (para animar)
 * @property {boolean} vivo
 */

/** @typedef {{ x: number, y: number, z: number, vx: number, vy: number, vida: number, objetivo: Enemigo | null, hechizo: string | null }} Disparo */
/** @typedef {{ x: number, y: number, encendida: boolean }} Runa */

/**
 * @typedef {object} Partida
 * @property {boolean} activo
 * @property {boolean} ganado
 * @property {number} tiempo
 * @property {number} pausaImpacto  micropausa restante tras un golpe (s)
 * @property {Jugador} jugador
 * @property {Enemigo[]} enemigos
 * @property {Disparo[]} disparos
 * @property {{ x: number, y: number, t: number }[]} portales  portales abiertos por la invocación del mago
 * @property {Runa[]} runas
 * @property {boolean} puertaAbierta
 * @property {boolean} cofreAbierto
 * @property {boolean} faseJefe
 * @property {Enemigo | null} objetivo  enemigo al que iría la magia ahora mismo
 * @property {string} zona            id de la zona actual (datos/zonas/)
 * @property {object[]} vecinos       vecinos de la zona { id, x, y, casa, quieto, dir, moviendo }
 * @property {object} encargos        estado de cada encargo: activo | listo | hecho
 * @property {object[]} objetos       objetos que recoger { tipo, x, y, encargo }
 * @property {object[]} mecanismos    mecanismos de la zona con su estado (logica/mecanismos.js)
 * @property {object[]} sueltos       premios en el suelo { premio, cantidad, x, y }
 * @property {number} llaves          llaves pequeñas
 * @property {boolean} llaveGrande    abre la puerta del jefe
 * @property {number} monedas
 * @property {object|null} charla      charla abierta { vecino, t, guion?, encargo?, paso?, pagina? }: el mundo está en pausa
 * @property {object[]} eventos     ver contratos/eventos.js
 * @property {() => number} azar
 */

export {};
