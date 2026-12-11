/*
SUME DOCBLOCK

Nombre: fabrica
Tipo: Lógica

Entradas:
- Tipo de enemigo (clave de ENEMIGOS) y posición.

Acciones:
- Crea un enemigo con los campos comunes y los que pide su comportamiento
  (oculto para la emboscada, ciclo de intangibilidad, temporizador de la colmena).

Salidas:
- crearEnemigo(tipo, x, y): Enemigo (contratos/estado.js).
*/

import { ENEMIGOS } from './datos/enemigos.js';
import { ruido } from './util.js';

export function crearEnemigo(tipo, x, y) {
  const datos = ENEMIGOS[tipo];
  return {
    tipo, x, y,
    vida: datos.vida, vidaMax: datos.vida, vel: datos.vel,
    dir: { x: 0, y: 1 },
    cdAtaque: ruido(x, y) * 0.8 + 1,
    cdEspecial: 1.2,
    preaviso: 0, preavisoTotal: 1, ataque: null, dirAtaque: { x: 0, y: 1 },
    estado: datos.emboscada ? 'oculto' : 'normal', tEstado: 0,
    inv: 0, aturdido: 0, intangible: 0, hechizo: null, // hechizo: { tipo: hielo|enredadera|fuego|rayo|portal, t } del mago
    cicloIntangible: datos.fantasma ? datos.fantasma.cicloIntangible * 0.45 : 0,
    tGenerar: datos.colmena ? datos.colmena.cada * 0.4 : 0,
    velRodar: { x: 0, y: 0 },
    retroceso: { x: 0, y: 0 }, tRetroceso: 0,
    padre: null, alterna: false,
    moviendo: false,
    vivo: true,
  };
}
