/*
SUME DOCBLOCK

Nombre: datos/zonas/templo
Tipo: Lógica

Entradas:
- Ninguna.

Acciones:
- Describe el «Templo de la Raíz», la primera mazmorra. Se dibuja con el
  editor de mazmorras (?editor=mazmorra) y se escribe con
  tools/aplicar_mazmorra.mjs: no se retoca a mano. Ninguna zona lleva aquí
  todavía: se entra con ?zona=templo.

Salidas:
- TEMPLO: definición de zona (ver logica/datos/zonas/indice.js).
*/

export const TEMPLO = Object.freeze({
  "id": "templo",
  "tema": "templo",
  "nombre": "Templo de la Raíz",
  "salidas": [],
  "runas": [],
  "cofre": null,
  "vecinos": [],
  "adornos": [],
  "mapa": [
    "#########################",
    "#=======#=======#=======#",
    "#=======#=======#=======#",
    "#=======#=======#=======#",
    "#=======================#",
    "#=======#=======#=======#",
    "#=======#=======#=======#",
    "#=======#=======#=======#",
    "####=#######=#######=####",
    "#=======#=======#=======#",
    "#=======#=======#=======#",
    "#=======#=======#=======#",
    "#=======================#",
    "#=======#=======#=======#",
    "#=======#=======#=======#",
    "#=======#=======#=======#",
    "####=#######=#######=####",
    "#=======#=======#=======#",
    "#=======#=======#=======#",
    "#=======#=======#=======#",
    "#=======================#",
    "#=======#=======#=======#",
    "#=======#=======#=======#",
    "#=======#=======#=======#",
    "#########################"
  ],
  "inicio": {
    "x": 12,
    "y": 20
  },
  "enemigos": [],
  "mecanismos": []
});
