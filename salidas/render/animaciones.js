/*
SUME DOCBLOCK

Nombre: animaciones
Tipo: Salida

Entradas:
- Ninguna (tabla generada por tools/importar_animaciones.py; no editar a mano).

Acciones:
- Por personaje y animación: sus fotogramas (sprites), fotogramas por segundo, ancla
  (pies, en fracción de la altura), dx (desplazamiento para centrar los pies,
  en fracción de la altura) y altoRel (tamaño respecto a «andar»).
  Animaciones dibujadas con IA a partir de los dibujos del juego y aprobadas
  por el propietario en el laboratorio.

Salidas:
- ANIMACIONES.
*/

export const ANIMACIONES = Object.freeze({
  "aguacate": {
    "andar": {
      "sprites": [
        "anim/aguacate/andar/000",
        "anim/aguacate/andar/001",
        "anim/aguacate/andar/002",
        "anim/aguacate/andar/003",
        "anim/aguacate/andar/004",
        "anim/aguacate/andar/005",
        "anim/aguacate/andar/006",
        "anim/aguacate/andar/007"
      ],
      "fps": 10,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-espaldas": {
      "sprites": [
        "anim/aguacate/andar-espaldas/000",
        "anim/aguacate/andar-espaldas/001",
        "anim/aguacate/andar-espaldas/002",
        "anim/aguacate/andar-espaldas/003",
        "anim/aguacate/andar-espaldas/004",
        "anim/aguacate/andar-espaldas/005",
        "anim/aguacate/andar-espaldas/006",
        "anim/aguacate/andar-espaldas/007"
      ],
      "fps": 10,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-frente": {
      "sprites": [
        "anim/aguacate/andar-frente/000",
        "anim/aguacate/andar-frente/001",
        "anim/aguacate/andar-frente/002",
        "anim/aguacate/andar-frente/003",
        "anim/aguacate/andar-frente/004",
        "anim/aguacate/andar-frente/005",
        "anim/aguacate/andar-frente/006",
        "anim/aguacate/andar-frente/007"
      ],
      "fps": 10,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-izquierda": {
      "sprites": [
        "anim/aguacate/andar-izquierda/000",
        "anim/aguacate/andar-izquierda/001",
        "anim/aguacate/andar-izquierda/002",
        "anim/aguacate/andar-izquierda/003",
        "anim/aguacate/andar-izquierda/004",
        "anim/aguacate/andar-izquierda/005",
        "anim/aguacate/andar-izquierda/006",
        "anim/aguacate/andar-izquierda/007"
      ],
      "fps": 10,
      "ancla": 0.9969,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "derrota": {
      "sprites": [
        "anim/aguacate/derrota/000",
        "anim/aguacate/derrota/001",
        "anim/aguacate/derrota/002",
        "anim/aguacate/derrota/003",
        "anim/aguacate/derrota/004",
        "anim/aguacate/derrota/005"
      ],
      "fps": 6,
      "ancla": 0.9942,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "esquivar": {
      "sprites": [
        "anim/aguacate/esquivar/000",
        "anim/aguacate/esquivar/001",
        "anim/aguacate/esquivar/002",
        "anim/aguacate/esquivar/003",
        "anim/aguacate/esquivar/004",
        "anim/aguacate/esquivar/005"
      ],
      "fps": 12,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 0.9422
    },
    "golpe": {
      "sprites": [
        "anim/aguacate/golpe/000",
        "anim/aguacate/golpe/001",
        "anim/aguacate/golpe/002",
        "anim/aguacate/golpe/003"
      ],
      "fps": 8,
      "ancla": 0.9938,
      "dx": 0.0,
      "altoRel": 0.9306
    },
    "magia": {
      "sprites": [
        "anim/aguacate/magia/000",
        "anim/aguacate/magia/001",
        "anim/aguacate/magia/002",
        "anim/aguacate/magia/003",
        "anim/aguacate/magia/004",
        "anim/aguacate/magia/005",
        "anim/aguacate/magia/006"
      ],
      "fps": 12,
      "ancla": 0.9969,
      "dx": 0.0,
      "altoRel": 1.474
    },
    "magia-espaldas": {
      "sprites": [
        "anim/aguacate/magia-espaldas/000",
        "anim/aguacate/magia-espaldas/001",
        "anim/aguacate/magia-espaldas/002",
        "anim/aguacate/magia-espaldas/003",
        "anim/aguacate/magia-espaldas/004",
        "anim/aguacate/magia-espaldas/005",
        "anim/aguacate/magia-espaldas/006",
        "anim/aguacate/magia-espaldas/007"
      ],
      "fps": 12,
      "ancla": 0.9594,
      "dx": 0.0,
      "altoRel": 2.1792
    },
    "magia-frente": {
      "sprites": [
        "anim/aguacate/magia-frente/000",
        "anim/aguacate/magia-frente/001",
        "anim/aguacate/magia-frente/002",
        "anim/aguacate/magia-frente/003",
        "anim/aguacate/magia-frente/004",
        "anim/aguacate/magia-frente/005",
        "anim/aguacate/magia-frente/006",
        "anim/aguacate/magia-frente/007"
      ],
      "fps": 12,
      "ancla": 0.9562,
      "dx": 0.0,
      "altoRel": 1.6647
    },
    "magia-izquierda": {
      "sprites": [
        "anim/aguacate/magia-izquierda/000",
        "anim/aguacate/magia-izquierda/001",
        "anim/aguacate/magia-izquierda/002",
        "anim/aguacate/magia-izquierda/003",
        "anim/aguacate/magia-izquierda/004",
        "anim/aguacate/magia-izquierda/005",
        "anim/aguacate/magia-izquierda/006",
        "anim/aguacate/magia-izquierda/007"
      ],
      "fps": 12,
      "ancla": 0.9188,
      "dx": 0.0,
      "altoRel": 1.3931
    },
    "quieto": {
      "sprites": [
        "anim/aguacate/quieto/000",
        "anim/aguacate/quieto/001",
        "anim/aguacate/quieto/002",
        "anim/aguacate/quieto/003",
        "anim/aguacate/quieto/004",
        "anim/aguacate/quieto/005",
        "anim/aguacate/quieto/006",
        "anim/aguacate/quieto/007"
      ],
      "fps": 6,
      "ancla": 0.9969,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "saludar": {
      "sprites": [
        "anim/aguacate/saludar/000",
        "anim/aguacate/saludar/001",
        "anim/aguacate/saludar/002",
        "anim/aguacate/saludar/003",
        "anim/aguacate/saludar/004",
        "anim/aguacate/saludar/005",
        "anim/aguacate/saludar/006",
        "anim/aguacate/saludar/007"
      ],
      "fps": 8,
      "ancla": 0.9969,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "tajo": {
      "sprites": [
        "anim/aguacate/tajo/000",
        "anim/aguacate/tajo/001",
        "anim/aguacate/tajo/002",
        "anim/aguacate/tajo/003",
        "anim/aguacate/tajo/004",
        "anim/aguacate/tajo/005"
      ],
      "fps": 12,
      "ancla": 0.9943,
      "dx": 0.0,
      "altoRel": 1.0058
    },
    "tajo2": {
      "sprites": [
        "anim/aguacate/tajo2/000",
        "anim/aguacate/tajo2/001",
        "anim/aguacate/tajo2/002",
        "anim/aguacate/tajo2/003",
        "anim/aguacate/tajo2/004",
        "anim/aguacate/tajo2/005"
      ],
      "fps": 12,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 0.9653
    },
    "usar": {
      "sprites": [
        "anim/aguacate/usar/000",
        "anim/aguacate/usar/001",
        "anim/aguacate/usar/002",
        "anim/aguacate/usar/003",
        "anim/aguacate/usar/004",
        "anim/aguacate/usar/005"
      ],
      "fps": 8,
      "ancla": 0.9939,
      "dx": 0.0,
      "altoRel": 0.9538
    },
    "victoria": {
      "sprites": [
        "anim/aguacate/victoria/000",
        "anim/aguacate/victoria/001",
        "anim/aguacate/victoria/002",
        "anim/aguacate/victoria/003",
        "anim/aguacate/victoria/004",
        "anim/aguacate/victoria/005"
      ],
      "fps": 8,
      "ancla": 0.9944,
      "dx": 0.0,
      "altoRel": 1.0347
    }
  },
  "aguacate-mago": {
    "andar": {
      "sprites": [
        "anim/aguacate-mago/andar/000",
        "anim/aguacate-mago/andar/001",
        "anim/aguacate-mago/andar/002",
        "anim/aguacate-mago/andar/003",
        "anim/aguacate-mago/andar/004",
        "anim/aguacate-mago/andar/005",
        "anim/aguacate-mago/andar/006",
        "anim/aguacate-mago/andar/007"
      ],
      "fps": 10,
      "ancla": 0.9816,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-espaldas": {
      "sprites": [
        "anim/aguacate-mago/andar-espaldas/000",
        "anim/aguacate-mago/andar-espaldas/001",
        "anim/aguacate-mago/andar-espaldas/002",
        "anim/aguacate-mago/andar-espaldas/003",
        "anim/aguacate-mago/andar-espaldas/004",
        "anim/aguacate-mago/andar-espaldas/005",
        "anim/aguacate-mago/andar-espaldas/006",
        "anim/aguacate-mago/andar-espaldas/007"
      ],
      "fps": 10,
      "ancla": 0.9828,
      "dx": 0.0,
      "altoRel": 1.0536
    },
    "andar-frente": {
      "sprites": [
        "anim/aguacate-mago/andar-frente/000",
        "anim/aguacate-mago/andar-frente/001",
        "anim/aguacate-mago/andar-frente/002",
        "anim/aguacate-mago/andar-frente/003",
        "anim/aguacate-mago/andar-frente/004",
        "anim/aguacate-mago/andar-frente/005",
        "anim/aguacate-mago/andar-frente/006",
        "anim/aguacate-mago/andar-frente/007"
      ],
      "fps": 10,
      "ancla": 0.983,
      "dx": 0.0,
      "altoRel": 0.9947
    },
    "andar-izquierda": {
      "sprites": [
        "anim/aguacate-mago/andar-izquierda/000",
        "anim/aguacate-mago/andar-izquierda/001",
        "anim/aguacate-mago/andar-izquierda/002",
        "anim/aguacate-mago/andar-izquierda/003",
        "anim/aguacate-mago/andar-izquierda/004",
        "anim/aguacate-mago/andar-izquierda/005",
        "anim/aguacate-mago/andar-izquierda/006",
        "anim/aguacate-mago/andar-izquierda/007"
      ],
      "fps": 10,
      "ancla": 0.9821,
      "dx": 0.0,
      "altoRel": 1.0042
    },
    "derrota": {
      "sprites": [
        "anim/aguacate-mago/derrota/000",
        "anim/aguacate-mago/derrota/001",
        "anim/aguacate-mago/derrota/002",
        "anim/aguacate-mago/derrota/003",
        "anim/aguacate-mago/derrota/004",
        "anim/aguacate-mago/derrota/005",
        "anim/aguacate-mago/derrota/006",
        "anim/aguacate-mago/derrota/007"
      ],
      "fps": 6,
      "ancla": 0.9876,
      "dx": 0.0,
      "altoRel": 0.9812
    },
    "esquivar": {
      "sprites": [
        "anim/aguacate-mago/esquivar/000",
        "anim/aguacate-mago/esquivar/001",
        "anim/aguacate-mago/esquivar/002",
        "anim/aguacate-mago/esquivar/003",
        "anim/aguacate-mago/esquivar/004",
        "anim/aguacate-mago/esquivar/005",
        "anim/aguacate-mago/esquivar/006",
        "anim/aguacate-mago/esquivar/007"
      ],
      "fps": 12,
      "ancla": 0.9873,
      "dx": 0.0,
      "altoRel": 0.9866
    },
    "golpe": {
      "sprites": [
        "anim/aguacate-mago/golpe/000",
        "anim/aguacate-mago/golpe/001",
        "anim/aguacate-mago/golpe/002",
        "anim/aguacate-mago/golpe/003",
        "anim/aguacate-mago/golpe/004",
        "anim/aguacate-mago/golpe/005",
        "anim/aguacate-mago/golpe/006",
        "anim/aguacate-mago/golpe/007"
      ],
      "fps": 8,
      "ancla": 0.9892,
      "dx": 0.0,
      "altoRel": 0.9859
    },
    "magia": {
      "sprites": [
        "anim/aguacate-mago/magia/000",
        "anim/aguacate-mago/magia/001",
        "anim/aguacate-mago/magia/002",
        "anim/aguacate-mago/magia/003",
        "anim/aguacate-mago/magia/004",
        "anim/aguacate-mago/magia/005",
        "anim/aguacate-mago/magia/006",
        "anim/aguacate-mago/magia/007"
      ],
      "fps": 12,
      "ancla": 0.9872,
      "dx": 0.0,
      "altoRel": 1.1305
    },
    "magia-espaldas": {
      "sprites": [
        "anim/aguacate-mago/magia-espaldas/000",
        "anim/aguacate-mago/magia-espaldas/001",
        "anim/aguacate-mago/magia-espaldas/002",
        "anim/aguacate-mago/magia-espaldas/003",
        "anim/aguacate-mago/magia-espaldas/004",
        "anim/aguacate-mago/magia-espaldas/005",
        "anim/aguacate-mago/magia-espaldas/006",
        "anim/aguacate-mago/magia-espaldas/007"
      ],
      "fps": 12,
      "ancla": 0.9905,
      "dx": 0.0,
      "altoRel": 1.4516
    },
    "magia-frente": {
      "sprites": [
        "anim/aguacate-mago/magia-frente/000",
        "anim/aguacate-mago/magia-frente/001",
        "anim/aguacate-mago/magia-frente/002",
        "anim/aguacate-mago/magia-frente/003",
        "anim/aguacate-mago/magia-frente/004",
        "anim/aguacate-mago/magia-frente/005",
        "anim/aguacate-mago/magia-frente/006",
        "anim/aguacate-mago/magia-frente/007"
      ],
      "fps": 12,
      "ancla": 0.9846,
      "dx": 0.0,
      "altoRel": 1.0889
    },
    "magia-izquierda": {
      "sprites": [
        "anim/aguacate-mago/magia-izquierda/000",
        "anim/aguacate-mago/magia-izquierda/001",
        "anim/aguacate-mago/magia-izquierda/002",
        "anim/aguacate-mago/magia-izquierda/003",
        "anim/aguacate-mago/magia-izquierda/004",
        "anim/aguacate-mago/magia-izquierda/005",
        "anim/aguacate-mago/magia-izquierda/006",
        "anim/aguacate-mago/magia-izquierda/007"
      ],
      "fps": 12,
      "ancla": 0.9867,
      "dx": 0.0,
      "altoRel": 1.0544
    },
    "quieto": {
      "sprites": [
        "anim/aguacate-mago/quieto/000"
      ],
      "fps": 6,
      "ancla": 0.983,
      "dx": 0.0,
      "altoRel": 0.9947
    },
    "saludar": {
      "sprites": [
        "anim/aguacate-mago/saludar/000",
        "anim/aguacate-mago/saludar/001",
        "anim/aguacate-mago/saludar/002",
        "anim/aguacate-mago/saludar/003",
        "anim/aguacate-mago/saludar/004",
        "anim/aguacate-mago/saludar/005",
        "anim/aguacate-mago/saludar/006",
        "anim/aguacate-mago/saludar/007"
      ],
      "fps": 8,
      "ancla": 0.9891,
      "dx": 0.0,
      "altoRel": 0.9678
    },
    "tajo": {
      "sprites": [
        "anim/aguacate-mago/tajo/000",
        "anim/aguacate-mago/tajo/001",
        "anim/aguacate-mago/tajo/002",
        "anim/aguacate-mago/tajo/003",
        "anim/aguacate-mago/tajo/004",
        "anim/aguacate-mago/tajo/005",
        "anim/aguacate-mago/tajo/006",
        "anim/aguacate-mago/tajo/007"
      ],
      "fps": 12,
      "ancla": 0.9879,
      "dx": 0.0,
      "altoRel": 1.0417
    },
    "usar": {
      "sprites": [
        "anim/aguacate-mago/usar/000",
        "anim/aguacate-mago/usar/001",
        "anim/aguacate-mago/usar/002",
        "anim/aguacate-mago/usar/003",
        "anim/aguacate-mago/usar/004",
        "anim/aguacate-mago/usar/005",
        "anim/aguacate-mago/usar/006",
        "anim/aguacate-mago/usar/007"
      ],
      "fps": 8,
      "ancla": 0.9876,
      "dx": 0.0,
      "altoRel": 0.9985
    },
    "victoria": {
      "sprites": [
        "anim/aguacate-mago/victoria/000",
        "anim/aguacate-mago/victoria/001",
        "anim/aguacate-mago/victoria/002",
        "anim/aguacate-mago/victoria/003",
        "anim/aguacate-mago/victoria/004",
        "anim/aguacate-mago/victoria/005",
        "anim/aguacate-mago/victoria/006",
        "anim/aguacate-mago/victoria/007"
      ],
      "fps": 8,
      "ancla": 0.9896,
      "dx": 0.0,
      "altoRel": 1.1468
    }
  },
  "ajo-sabio": {
    "andar": {
      "sprites": [
        "anim/ajo-sabio/andar/000",
        "anim/ajo-sabio/andar/001",
        "anim/ajo-sabio/andar/002",
        "anim/ajo-sabio/andar/003",
        "anim/ajo-sabio/andar/004"
      ],
      "fps": 9,
      "ancla": 0.9951,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "quieto": {
      "sprites": [
        "anim/ajo-sabio/quieto/000"
      ],
      "fps": 6,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 0.9806
    },
    "trabajar": {
      "sprites": [
        "anim/ajo-sabio/trabajar/000",
        "anim/ajo-sabio/trabajar/001",
        "anim/ajo-sabio/trabajar/002"
      ],
      "fps": 3,
      "ancla": 0.9952,
      "dx": 0.0,
      "altoRel": 1.0097
    }
  },
  "apicultora": {
    "andar": {
      "sprites": [
        "anim/apicultora/andar/000",
        "anim/apicultora/andar/001",
        "anim/apicultora/andar/002",
        "anim/apicultora/andar/003",
        "anim/apicultora/andar/004",
        "anim/apicultora/andar/005",
        "anim/apicultora/andar/006",
        "anim/apicultora/andar/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-espaldas": {
      "sprites": [
        "anim/apicultora/andar-espaldas/000",
        "anim/apicultora/andar-espaldas/001",
        "anim/apicultora/andar-espaldas/002",
        "anim/apicultora/andar-espaldas/003",
        "anim/apicultora/andar-espaldas/004",
        "anim/apicultora/andar-espaldas/005",
        "anim/apicultora/andar-espaldas/006",
        "anim/apicultora/andar-espaldas/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-frente": {
      "sprites": [
        "anim/apicultora/andar-frente/000",
        "anim/apicultora/andar-frente/001",
        "anim/apicultora/andar-frente/002",
        "anim/apicultora/andar-frente/003",
        "anim/apicultora/andar-frente/004",
        "anim/apicultora/andar-frente/005",
        "anim/apicultora/andar-frente/006",
        "anim/apicultora/andar-frente/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-izquierda": {
      "sprites": [
        "anim/apicultora/andar-izquierda/000",
        "anim/apicultora/andar-izquierda/001",
        "anim/apicultora/andar-izquierda/002",
        "anim/apicultora/andar-izquierda/003",
        "anim/apicultora/andar-izquierda/004",
        "anim/apicultora/andar-izquierda/005",
        "anim/apicultora/andar-izquierda/006",
        "anim/apicultora/andar-izquierda/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "hablar": {
      "sprites": [
        "anim/apicultora/hablar/000",
        "anim/apicultora/hablar/001",
        "anim/apicultora/hablar/002",
        "anim/apicultora/hablar/003",
        "anim/apicultora/hablar/004",
        "anim/apicultora/hablar/005",
        "anim/apicultora/hablar/006",
        "anim/apicultora/hablar/007"
      ],
      "fps": 6,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "quieto": {
      "sprites": [
        "anim/apicultora/quieto/000",
        "anim/apicultora/quieto/001",
        "anim/apicultora/quieto/002",
        "anim/apicultora/quieto/003",
        "anim/apicultora/quieto/004",
        "anim/apicultora/quieto/005",
        "anim/apicultora/quieto/006",
        "anim/apicultora/quieto/007"
      ],
      "fps": 5,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "trabajar": {
      "sprites": [
        "anim/apicultora/trabajar/000",
        "anim/apicultora/trabajar/001",
        "anim/apicultora/trabajar/002",
        "anim/apicultora/trabajar/003",
        "anim/apicultora/trabajar/004",
        "anim/apicultora/trabajar/005",
        "anim/apicultora/trabajar/006",
        "anim/apicultora/trabajar/007"
      ],
      "fps": 4,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    }
  },
  "bokchoy": {
    "andar": {
      "sprites": [
        "anim/bokchoy/andar/000",
        "anim/bokchoy/andar/001",
        "anim/bokchoy/andar/002",
        "anim/bokchoy/andar/003"
      ],
      "fps": 8.0,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    }
  },
  "brocoli": {
    "andar": {
      "sprites": [
        "anim/brocoli/andar/000",
        "anim/brocoli/andar/001",
        "anim/brocoli/andar/002",
        "anim/brocoli/andar/003"
      ],
      "fps": 8.0,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    }
  },
  "brocoli-caballero": {
    "andar": {
      "sprites": [
        "anim/brocoli-caballero/andar/000",
        "anim/brocoli-caballero/andar/001",
        "anim/brocoli-caballero/andar/002",
        "anim/brocoli-caballero/andar/003"
      ],
      "fps": 8,
      "ancla": 0.9957,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "hablar": {
      "sprites": [
        "anim/brocoli-caballero/hablar/000",
        "anim/brocoli-caballero/hablar/001"
      ],
      "fps": 3,
      "ancla": 0.9958,
      "dx": 0.0,
      "altoRel": 1.0256
    },
    "quieto": {
      "sprites": [
        "anim/brocoli-caballero/quieto/000"
      ],
      "fps": 6,
      "ancla": 0.996,
      "dx": 0.0,
      "altoRel": 1.0556
    }
  },
  "calabaza-granjera": {
    "andar": {
      "sprites": [
        "anim/calabaza-granjera/andar/000",
        "anim/calabaza-granjera/andar/001",
        "anim/calabaza-granjera/andar/002",
        "anim/calabaza-granjera/andar/003",
        "anim/calabaza-granjera/andar/004"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "hablar": {
      "sprites": [
        "anim/calabaza-granjera/hablar/000"
      ],
      "fps": 7,
      "ancla": 0.9952,
      "dx": 0.0,
      "altoRel": 0.9953
    },
    "quieto": {
      "sprites": [
        "anim/calabaza-granjera/quieto/000"
      ],
      "fps": 6,
      "ancla": 0.9954,
      "dx": 0.0,
      "altoRel": 1.0237
    },
    "trabajar": {
      "sprites": [
        "anim/calabaza-granjera/trabajar/000",
        "anim/calabaza-granjera/trabajar/001"
      ],
      "fps": 3,
      "ancla": 0.9955,
      "dx": 0.0,
      "altoRel": 1.0427
    }
  },
  "carpintero": {
    "andar": {
      "sprites": [
        "anim/carpintero/andar/000",
        "anim/carpintero/andar/001",
        "anim/carpintero/andar/002",
        "anim/carpintero/andar/003",
        "anim/carpintero/andar/004",
        "anim/carpintero/andar/005",
        "anim/carpintero/andar/006",
        "anim/carpintero/andar/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-espaldas": {
      "sprites": [
        "anim/carpintero/andar-espaldas/000",
        "anim/carpintero/andar-espaldas/001",
        "anim/carpintero/andar-espaldas/002",
        "anim/carpintero/andar-espaldas/003",
        "anim/carpintero/andar-espaldas/004",
        "anim/carpintero/andar-espaldas/005",
        "anim/carpintero/andar-espaldas/006",
        "anim/carpintero/andar-espaldas/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-frente": {
      "sprites": [
        "anim/carpintero/andar-frente/000",
        "anim/carpintero/andar-frente/001",
        "anim/carpintero/andar-frente/002",
        "anim/carpintero/andar-frente/003",
        "anim/carpintero/andar-frente/004",
        "anim/carpintero/andar-frente/005",
        "anim/carpintero/andar-frente/006",
        "anim/carpintero/andar-frente/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-izquierda": {
      "sprites": [
        "anim/carpintero/andar-izquierda/000",
        "anim/carpintero/andar-izquierda/001",
        "anim/carpintero/andar-izquierda/002",
        "anim/carpintero/andar-izquierda/003",
        "anim/carpintero/andar-izquierda/004",
        "anim/carpintero/andar-izquierda/005",
        "anim/carpintero/andar-izquierda/006",
        "anim/carpintero/andar-izquierda/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "hablar": {
      "sprites": [
        "anim/carpintero/hablar/000",
        "anim/carpintero/hablar/001",
        "anim/carpintero/hablar/002",
        "anim/carpintero/hablar/003",
        "anim/carpintero/hablar/004",
        "anim/carpintero/hablar/005",
        "anim/carpintero/hablar/006",
        "anim/carpintero/hablar/007"
      ],
      "fps": 6,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "quieto": {
      "sprites": [
        "anim/carpintero/quieto/000",
        "anim/carpintero/quieto/001",
        "anim/carpintero/quieto/002",
        "anim/carpintero/quieto/003",
        "anim/carpintero/quieto/004",
        "anim/carpintero/quieto/005",
        "anim/carpintero/quieto/006",
        "anim/carpintero/quieto/007"
      ],
      "fps": 5,
      "ancla": 0.9969,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "trabajar": {
      "sprites": [
        "anim/carpintero/trabajar/000",
        "anim/carpintero/trabajar/001",
        "anim/carpintero/trabajar/002",
        "anim/carpintero/trabajar/003",
        "anim/carpintero/trabajar/004",
        "anim/carpintero/trabajar/005",
        "anim/carpintero/trabajar/006",
        "anim/carpintero/trabajar/007"
      ],
      "fps": 7,
      "ancla": 0.9968,
      "dx": 0.0,
      "altoRel": 1.0
    }
  },
  "cebolla": {
    "andar": {
      "sprites": [
        "anim/cebolla/andar/000",
        "anim/cebolla/andar/001",
        "anim/cebolla/andar/002",
        "anim/cebolla/andar/003",
        "anim/cebolla/andar/004",
        "anim/cebolla/andar/005",
        "anim/cebolla/andar/006",
        "anim/cebolla/andar/007"
      ],
      "fps": 8,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-espaldas": {
      "sprites": [
        "anim/cebolla/andar-espaldas/000",
        "anim/cebolla/andar-espaldas/001",
        "anim/cebolla/andar-espaldas/002",
        "anim/cebolla/andar-espaldas/003",
        "anim/cebolla/andar-espaldas/004",
        "anim/cebolla/andar-espaldas/005",
        "anim/cebolla/andar-espaldas/006",
        "anim/cebolla/andar-espaldas/007"
      ],
      "fps": 8,
      "ancla": 0.9964,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-frente": {
      "sprites": [
        "anim/cebolla/andar-frente/000",
        "anim/cebolla/andar-frente/001",
        "anim/cebolla/andar-frente/002",
        "anim/cebolla/andar-frente/003",
        "anim/cebolla/andar-frente/004",
        "anim/cebolla/andar-frente/005",
        "anim/cebolla/andar-frente/006",
        "anim/cebolla/andar-frente/007"
      ],
      "fps": 8,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-izquierda": {
      "sprites": [
        "anim/cebolla/andar-izquierda/000",
        "anim/cebolla/andar-izquierda/001",
        "anim/cebolla/andar-izquierda/002",
        "anim/cebolla/andar-izquierda/003",
        "anim/cebolla/andar-izquierda/004",
        "anim/cebolla/andar-izquierda/005",
        "anim/cebolla/andar-izquierda/006",
        "anim/cebolla/andar-izquierda/007"
      ],
      "fps": 8,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "aviso": {
      "sprites": [
        "anim/cebolla/aviso/000",
        "anim/cebolla/aviso/001",
        "anim/cebolla/aviso/002",
        "anim/cebolla/aviso/003"
      ],
      "fps": 8,
      "ancla": 0.9385,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "quieto": {
      "sprites": [
        "anim/cebolla/quieto/000",
        "anim/cebolla/quieto/001",
        "anim/cebolla/quieto/002",
        "anim/cebolla/quieto/003",
        "anim/cebolla/quieto/004",
        "anim/cebolla/quieto/005",
        "anim/cebolla/quieto/006",
        "anim/cebolla/quieto/007"
      ],
      "fps": 6,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    }
  },
  "cebollita": {
    "andar": {
      "sprites": [
        "anim/cebollita/andar/000",
        "anim/cebollita/andar/001",
        "anim/cebollita/andar/002",
        "anim/cebollita/andar/003"
      ],
      "fps": 8.0,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    }
  },
  "coliflor": {
    "andar": {
      "sprites": [
        "anim/coliflor/andar/000",
        "anim/coliflor/andar/001",
        "anim/coliflor/andar/002",
        "anim/coliflor/andar/003"
      ],
      "fps": 8.0,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    }
  },
  "conejo": {
    "andar": {
      "sprites": [
        "anim/conejo/andar/000",
        "anim/conejo/andar/001",
        "anim/conejo/andar/002",
        "anim/conejo/andar/003",
        "anim/conejo/andar/004",
        "anim/conejo/andar/005",
        "anim/conejo/andar/006",
        "anim/conejo/andar/007"
      ],
      "fps": 10,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-espaldas": {
      "sprites": [
        "anim/conejo/andar-espaldas/000",
        "anim/conejo/andar-espaldas/001",
        "anim/conejo/andar-espaldas/002",
        "anim/conejo/andar-espaldas/003",
        "anim/conejo/andar-espaldas/004",
        "anim/conejo/andar-espaldas/005",
        "anim/conejo/andar-espaldas/006",
        "anim/conejo/andar-espaldas/007"
      ],
      "fps": 10,
      "ancla": 0.9969,
      "dx": 0.0,
      "altoRel": 0.9932
    },
    "andar-frente": {
      "sprites": [
        "anim/conejo/andar-frente/000",
        "anim/conejo/andar-frente/001",
        "anim/conejo/andar-frente/002",
        "anim/conejo/andar-frente/003",
        "anim/conejo/andar-frente/004",
        "anim/conejo/andar-frente/005",
        "anim/conejo/andar-frente/006",
        "anim/conejo/andar-frente/007"
      ],
      "fps": 10,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0068
    },
    "andar-izquierda": {
      "sprites": [
        "anim/conejo/andar-izquierda/000",
        "anim/conejo/andar-izquierda/001",
        "anim/conejo/andar-izquierda/002",
        "anim/conejo/andar-izquierda/003",
        "anim/conejo/andar-izquierda/004",
        "anim/conejo/andar-izquierda/005",
        "anim/conejo/andar-izquierda/006",
        "anim/conejo/andar-izquierda/007"
      ],
      "fps": 10,
      "ancla": 0.9967,
      "dx": 0.0,
      "altoRel": 1.0479
    },
    "hablar": {
      "sprites": [
        "anim/conejo/hablar/000",
        "anim/conejo/hablar/001",
        "anim/conejo/hablar/002",
        "anim/conejo/hablar/003",
        "anim/conejo/hablar/004",
        "anim/conejo/hablar/005",
        "anim/conejo/hablar/006",
        "anim/conejo/hablar/007"
      ],
      "fps": 6,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 0.6884
    },
    "quieto": {
      "sprites": [
        "anim/conejo/quieto/000",
        "anim/conejo/quieto/001",
        "anim/conejo/quieto/002",
        "anim/conejo/quieto/003",
        "anim/conejo/quieto/004",
        "anim/conejo/quieto/005",
        "anim/conejo/quieto/006",
        "anim/conejo/quieto/007"
      ],
      "fps": 5,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 0.887
    }
  },
  "efectos": {
    "bola": {
      "sprites": [
        "anim/efectos/bola/000",
        "anim/efectos/bola/001",
        "anim/efectos/bola/002",
        "anim/efectos/bola/003"
      ],
      "fps": 14,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "bola-enredadera": {
      "sprites": [
        "anim/efectos/bola-enredadera/000",
        "anim/efectos/bola-enredadera/001",
        "anim/efectos/bola-enredadera/002",
        "anim/efectos/bola-enredadera/003",
        "anim/efectos/bola-enredadera/004",
        "anim/efectos/bola-enredadera/005",
        "anim/efectos/bola-enredadera/006",
        "anim/efectos/bola-enredadera/007"
      ],
      "fps": 14,
      "ancla": 0.9783,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "bola-fuego": {
      "sprites": [
        "anim/efectos/bola-fuego/000",
        "anim/efectos/bola-fuego/001",
        "anim/efectos/bola-fuego/002",
        "anim/efectos/bola-fuego/003",
        "anim/efectos/bola-fuego/004",
        "anim/efectos/bola-fuego/005",
        "anim/efectos/bola-fuego/006",
        "anim/efectos/bola-fuego/007"
      ],
      "fps": 14,
      "ancla": 0.9647,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "bola-hielo": {
      "sprites": [
        "anim/efectos/bola-hielo/000",
        "anim/efectos/bola-hielo/001",
        "anim/efectos/bola-hielo/002",
        "anim/efectos/bola-hielo/003",
        "anim/efectos/bola-hielo/004",
        "anim/efectos/bola-hielo/005",
        "anim/efectos/bola-hielo/006",
        "anim/efectos/bola-hielo/007"
      ],
      "fps": 14,
      "ancla": 0.9489,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "bola-invocacion": {
      "sprites": [
        "anim/efectos/bola-invocacion/000",
        "anim/efectos/bola-invocacion/001",
        "anim/efectos/bola-invocacion/002",
        "anim/efectos/bola-invocacion/003",
        "anim/efectos/bola-invocacion/004",
        "anim/efectos/bola-invocacion/005",
        "anim/efectos/bola-invocacion/006"
      ],
      "fps": 12,
      "ancla": 0.9714,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "bola-rayo": {
      "sprites": [
        "anim/efectos/bola-rayo/000",
        "anim/efectos/bola-rayo/001",
        "anim/efectos/bola-rayo/002",
        "anim/efectos/bola-rayo/003",
        "anim/efectos/bola-rayo/004",
        "anim/efectos/bola-rayo/005",
        "anim/efectos/bola-rayo/006",
        "anim/efectos/bola-rayo/007"
      ],
      "fps": 16,
      "ancla": 0.9486,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "estallido": {
      "sprites": [
        "anim/efectos/estallido/000",
        "anim/efectos/estallido/001",
        "anim/efectos/estallido/002"
      ],
      "fps": 12,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0231
    },
    "explosion-enredadera": {
      "sprites": [
        "anim/efectos/explosion-enredadera/000",
        "anim/efectos/explosion-enredadera/001",
        "anim/efectos/explosion-enredadera/002",
        "anim/efectos/explosion-enredadera/003",
        "anim/efectos/explosion-enredadera/004",
        "anim/efectos/explosion-enredadera/005",
        "anim/efectos/explosion-enredadera/006",
        "anim/efectos/explosion-enredadera/007"
      ],
      "fps": 16,
      "ancla": 0.9888,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "explosion-fuego": {
      "sprites": [
        "anim/efectos/explosion-fuego/000",
        "anim/efectos/explosion-fuego/001",
        "anim/efectos/explosion-fuego/002",
        "anim/efectos/explosion-fuego/003",
        "anim/efectos/explosion-fuego/004",
        "anim/efectos/explosion-fuego/005",
        "anim/efectos/explosion-fuego/006",
        "anim/efectos/explosion-fuego/007"
      ],
      "fps": 16,
      "ancla": 0.9831,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "explosion-hielo": {
      "sprites": [
        "anim/efectos/explosion-hielo/000",
        "anim/efectos/explosion-hielo/001",
        "anim/efectos/explosion-hielo/002",
        "anim/efectos/explosion-hielo/003",
        "anim/efectos/explosion-hielo/004",
        "anim/efectos/explosion-hielo/005",
        "anim/efectos/explosion-hielo/006",
        "anim/efectos/explosion-hielo/007"
      ],
      "fps": 16,
      "ancla": 0.9808,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "explosion-rayo": {
      "sprites": [
        "anim/efectos/explosion-rayo/000",
        "anim/efectos/explosion-rayo/001",
        "anim/efectos/explosion-rayo/002",
        "anim/efectos/explosion-rayo/003",
        "anim/efectos/explosion-rayo/004",
        "anim/efectos/explosion-rayo/005",
        "anim/efectos/explosion-rayo/006",
        "anim/efectos/explosion-rayo/007"
      ],
      "fps": 16,
      "ancla": 0.9776,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "portal-invocacion": {
      "sprites": [
        "anim/efectos/portal-invocacion/000",
        "anim/efectos/portal-invocacion/001",
        "anim/efectos/portal-invocacion/002",
        "anim/efectos/portal-invocacion/003",
        "anim/efectos/portal-invocacion/004",
        "anim/efectos/portal-invocacion/005",
        "anim/efectos/portal-invocacion/006",
        "anim/efectos/portal-invocacion/007"
      ],
      "fps": 10,
      "ancla": 0.9877,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "raices-enredadera": {
      "sprites": [
        "anim/efectos/raices-enredadera/000",
        "anim/efectos/raices-enredadera/001",
        "anim/efectos/raices-enredadera/002",
        "anim/efectos/raices-enredadera/003"
      ],
      "fps": 10,
      "ancla": 0.9894,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "tajo": {
      "sprites": [
        "anim/efectos/tajo/000",
        "anim/efectos/tajo/001",
        "anim/efectos/tajo/002",
        "anim/efectos/tajo/003",
        "anim/efectos/tajo/004",
        "anim/efectos/tajo/005",
        "anim/efectos/tajo/006",
        "anim/efectos/tajo/007",
        "anim/efectos/tajo/008"
      ],
      "fps": 18,
      "ancla": 0.9937,
      "dx": 0.0,
      "altoRel": 1.2154
    }
  },
  "espina": {
    "andar": {
      "sprites": [
        "anim/espina/andar/000",
        "anim/espina/andar/001",
        "anim/espina/andar/002",
        "anim/espina/andar/003",
        "anim/espina/andar/004",
        "anim/espina/andar/005",
        "anim/espina/andar/006",
        "anim/espina/andar/007"
      ],
      "fps": 8,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-espaldas": {
      "sprites": [
        "anim/espina/andar-espaldas/000",
        "anim/espina/andar-espaldas/001",
        "anim/espina/andar-espaldas/002",
        "anim/espina/andar-espaldas/003",
        "anim/espina/andar-espaldas/004",
        "anim/espina/andar-espaldas/005",
        "anim/espina/andar-espaldas/006",
        "anim/espina/andar-espaldas/007"
      ],
      "fps": 8,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-frente": {
      "sprites": [
        "anim/espina/andar-frente/000",
        "anim/espina/andar-frente/001",
        "anim/espina/andar-frente/002",
        "anim/espina/andar-frente/003",
        "anim/espina/andar-frente/004",
        "anim/espina/andar-frente/005",
        "anim/espina/andar-frente/006",
        "anim/espina/andar-frente/007"
      ],
      "fps": 8,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-izquierda": {
      "sprites": [
        "anim/espina/andar-izquierda/000",
        "anim/espina/andar-izquierda/001",
        "anim/espina/andar-izquierda/002",
        "anim/espina/andar-izquierda/003",
        "anim/espina/andar-izquierda/004",
        "anim/espina/andar-izquierda/005",
        "anim/espina/andar-izquierda/006",
        "anim/espina/andar-izquierda/007"
      ],
      "fps": 8,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "aviso": {
      "sprites": [
        "anim/espina/aviso/000",
        "anim/espina/aviso/001",
        "anim/espina/aviso/002",
        "anim/espina/aviso/003",
        "anim/espina/aviso/004",
        "anim/espina/aviso/005",
        "anim/espina/aviso/006",
        "anim/espina/aviso/007"
      ],
      "fps": 10,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "derrota": {
      "sprites": [
        "anim/espina/derrota/000",
        "anim/espina/derrota/001",
        "anim/espina/derrota/002",
        "anim/espina/derrota/003",
        "anim/espina/derrota/004",
        "anim/espina/derrota/005",
        "anim/espina/derrota/006",
        "anim/espina/derrota/007"
      ],
      "fps": 10,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "golpe": {
      "sprites": [
        "anim/espina/golpe/000",
        "anim/espina/golpe/001",
        "anim/espina/golpe/002",
        "anim/espina/golpe/003",
        "anim/espina/golpe/004",
        "anim/espina/golpe/005",
        "anim/espina/golpe/006",
        "anim/espina/golpe/007"
      ],
      "fps": 12,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "mareado": {
      "sprites": [
        "anim/espina/mareado/000",
        "anim/espina/mareado/001",
        "anim/espina/mareado/002"
      ],
      "fps": 5,
      "ancla": 0.9902,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "quieto": {
      "sprites": [
        "anim/espina/quieto/000",
        "anim/espina/quieto/001",
        "anim/espina/quieto/002",
        "anim/espina/quieto/003",
        "anim/espina/quieto/004",
        "anim/espina/quieto/005",
        "anim/espina/quieto/006",
        "anim/espina/quieto/007"
      ],
      "fps": 6,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "rodando": {
      "sprites": [
        "anim/espina/rodando/000",
        "anim/espina/rodando/001",
        "anim/espina/rodando/002",
        "anim/espina/rodando/003",
        "anim/espina/rodando/004"
      ],
      "fps": 12,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    }
  },
  "exploradora": {
    "andar": {
      "sprites": [
        "anim/exploradora/andar/000",
        "anim/exploradora/andar/001",
        "anim/exploradora/andar/002",
        "anim/exploradora/andar/003",
        "anim/exploradora/andar/004",
        "anim/exploradora/andar/005",
        "anim/exploradora/andar/006",
        "anim/exploradora/andar/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-espaldas": {
      "sprites": [
        "anim/exploradora/andar-espaldas/000",
        "anim/exploradora/andar-espaldas/001",
        "anim/exploradora/andar-espaldas/002",
        "anim/exploradora/andar-espaldas/003",
        "anim/exploradora/andar-espaldas/004",
        "anim/exploradora/andar-espaldas/005",
        "anim/exploradora/andar-espaldas/006",
        "anim/exploradora/andar-espaldas/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-frente": {
      "sprites": [
        "anim/exploradora/andar-frente/000",
        "anim/exploradora/andar-frente/001",
        "anim/exploradora/andar-frente/002",
        "anim/exploradora/andar-frente/003",
        "anim/exploradora/andar-frente/004",
        "anim/exploradora/andar-frente/005",
        "anim/exploradora/andar-frente/006",
        "anim/exploradora/andar-frente/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-izquierda": {
      "sprites": [
        "anim/exploradora/andar-izquierda/000",
        "anim/exploradora/andar-izquierda/001",
        "anim/exploradora/andar-izquierda/002",
        "anim/exploradora/andar-izquierda/003",
        "anim/exploradora/andar-izquierda/004",
        "anim/exploradora/andar-izquierda/005",
        "anim/exploradora/andar-izquierda/006",
        "anim/exploradora/andar-izquierda/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "hablar": {
      "sprites": [
        "anim/exploradora/hablar/000",
        "anim/exploradora/hablar/001",
        "anim/exploradora/hablar/002",
        "anim/exploradora/hablar/003",
        "anim/exploradora/hablar/004",
        "anim/exploradora/hablar/005",
        "anim/exploradora/hablar/006",
        "anim/exploradora/hablar/007"
      ],
      "fps": 6,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "quieto": {
      "sprites": [
        "anim/exploradora/quieto/000",
        "anim/exploradora/quieto/001",
        "anim/exploradora/quieto/002",
        "anim/exploradora/quieto/003",
        "anim/exploradora/quieto/004",
        "anim/exploradora/quieto/005",
        "anim/exploradora/quieto/006",
        "anim/exploradora/quieto/007"
      ],
      "fps": 5,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "trabajar": {
      "sprites": [
        "anim/exploradora/trabajar/000",
        "anim/exploradora/trabajar/001",
        "anim/exploradora/trabajar/002",
        "anim/exploradora/trabajar/003",
        "anim/exploradora/trabajar/004",
        "anim/exploradora/trabajar/005",
        "anim/exploradora/trabajar/006",
        "anim/exploradora/trabajar/007"
      ],
      "fps": 5,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    }
  },
  "florista": {
    "andar": {
      "sprites": [
        "anim/florista/andar/000",
        "anim/florista/andar/001",
        "anim/florista/andar/002",
        "anim/florista/andar/003",
        "anim/florista/andar/004",
        "anim/florista/andar/005",
        "anim/florista/andar/006",
        "anim/florista/andar/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-espaldas": {
      "sprites": [
        "anim/florista/andar-espaldas/000",
        "anim/florista/andar-espaldas/001",
        "anim/florista/andar-espaldas/002",
        "anim/florista/andar-espaldas/003",
        "anim/florista/andar-espaldas/004",
        "anim/florista/andar-espaldas/005",
        "anim/florista/andar-espaldas/006",
        "anim/florista/andar-espaldas/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-frente": {
      "sprites": [
        "anim/florista/andar-frente/000",
        "anim/florista/andar-frente/001",
        "anim/florista/andar-frente/002",
        "anim/florista/andar-frente/003",
        "anim/florista/andar-frente/004",
        "anim/florista/andar-frente/005",
        "anim/florista/andar-frente/006",
        "anim/florista/andar-frente/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-izquierda": {
      "sprites": [
        "anim/florista/andar-izquierda/000",
        "anim/florista/andar-izquierda/001",
        "anim/florista/andar-izquierda/002",
        "anim/florista/andar-izquierda/003",
        "anim/florista/andar-izquierda/004",
        "anim/florista/andar-izquierda/005",
        "anim/florista/andar-izquierda/006",
        "anim/florista/andar-izquierda/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "hablar": {
      "sprites": [
        "anim/florista/hablar/000",
        "anim/florista/hablar/001",
        "anim/florista/hablar/002",
        "anim/florista/hablar/003",
        "anim/florista/hablar/004",
        "anim/florista/hablar/005",
        "anim/florista/hablar/006",
        "anim/florista/hablar/007"
      ],
      "fps": 6,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "quieto": {
      "sprites": [
        "anim/florista/quieto/000",
        "anim/florista/quieto/001",
        "anim/florista/quieto/002",
        "anim/florista/quieto/003",
        "anim/florista/quieto/004",
        "anim/florista/quieto/005",
        "anim/florista/quieto/006",
        "anim/florista/quieto/007"
      ],
      "fps": 5,
      "ancla": 0.9969,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "trabajar": {
      "sprites": [
        "anim/florista/trabajar/000",
        "anim/florista/trabajar/001",
        "anim/florista/trabajar/002",
        "anim/florista/trabajar/003",
        "anim/florista/trabajar/004",
        "anim/florista/trabajar/005",
        "anim/florista/trabajar/006",
        "anim/florista/trabajar/007"
      ],
      "fps": 4,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    }
  },
  "fresa-curandera": {
    "andar": {
      "sprites": [
        "anim/fresa-curandera/andar/000",
        "anim/fresa-curandera/andar/001",
        "anim/fresa-curandera/andar/002",
        "anim/fresa-curandera/andar/003",
        "anim/fresa-curandera/andar/004"
      ],
      "fps": 9,
      "ancla": 0.9952,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "hablar": {
      "sprites": [
        "anim/fresa-curandera/hablar/000"
      ],
      "fps": 7,
      "ancla": 0.9952,
      "dx": 0.0,
      "altoRel": 0.9905
    },
    "quieto": {
      "sprites": [
        "anim/fresa-curandera/quieto/000"
      ],
      "fps": 6,
      "ancla": 0.9952,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "trabajar": {
      "sprites": [
        "anim/fresa-curandera/trabajar/000",
        "anim/fresa-curandera/trabajar/001"
      ],
      "fps": 3,
      "ancla": 0.9953,
      "dx": 0.0,
      "altoRel": 1.0048
    }
  },
  "golem": {
    "andar": {
      "sprites": [
        "anim/golem/andar/000",
        "anim/golem/andar/001",
        "anim/golem/andar/002",
        "anim/golem/andar/003",
        "anim/golem/andar/004",
        "anim/golem/andar/005",
        "anim/golem/andar/006",
        "anim/golem/andar/007"
      ],
      "fps": 7,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-espaldas": {
      "sprites": [
        "anim/golem/andar-espaldas/000",
        "anim/golem/andar-espaldas/001",
        "anim/golem/andar-espaldas/002",
        "anim/golem/andar-espaldas/003",
        "anim/golem/andar-espaldas/004",
        "anim/golem/andar-espaldas/005",
        "anim/golem/andar-espaldas/006",
        "anim/golem/andar-espaldas/007"
      ],
      "fps": 7,
      "ancla": 0.9965,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-frente": {
      "sprites": [
        "anim/golem/andar-frente/000",
        "anim/golem/andar-frente/001",
        "anim/golem/andar-frente/002",
        "anim/golem/andar-frente/003",
        "anim/golem/andar-frente/004",
        "anim/golem/andar-frente/005",
        "anim/golem/andar-frente/006",
        "anim/golem/andar-frente/007"
      ],
      "fps": 7,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-izquierda": {
      "sprites": [
        "anim/golem/andar-izquierda/000",
        "anim/golem/andar-izquierda/001",
        "anim/golem/andar-izquierda/002",
        "anim/golem/andar-izquierda/003",
        "anim/golem/andar-izquierda/004",
        "anim/golem/andar-izquierda/005",
        "anim/golem/andar-izquierda/006",
        "anim/golem/andar-izquierda/007"
      ],
      "fps": 7,
      "ancla": 0.9969,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "ataque": {
      "sprites": [
        "anim/golem/ataque/000",
        "anim/golem/ataque/001",
        "anim/golem/ataque/002",
        "anim/golem/ataque/003",
        "anim/golem/ataque/004",
        "anim/golem/ataque/005",
        "anim/golem/ataque/006",
        "anim/golem/ataque/007"
      ],
      "fps": 10,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "aviso": {
      "sprites": [
        "anim/golem/aviso/000",
        "anim/golem/aviso/001",
        "anim/golem/aviso/002",
        "anim/golem/aviso/003",
        "anim/golem/aviso/004",
        "anim/golem/aviso/005",
        "anim/golem/aviso/006",
        "anim/golem/aviso/007"
      ],
      "fps": 10,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "derrota": {
      "sprites": [
        "anim/golem/derrota/000",
        "anim/golem/derrota/001",
        "anim/golem/derrota/002",
        "anim/golem/derrota/003",
        "anim/golem/derrota/004",
        "anim/golem/derrota/005",
        "anim/golem/derrota/006",
        "anim/golem/derrota/007"
      ],
      "fps": 10,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "golpe": {
      "sprites": [
        "anim/golem/golpe/000",
        "anim/golem/golpe/001",
        "anim/golem/golpe/002",
        "anim/golem/golpe/003",
        "anim/golem/golpe/004",
        "anim/golem/golpe/005",
        "anim/golem/golpe/006",
        "anim/golem/golpe/007"
      ],
      "fps": 12,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "quieto": {
      "sprites": [
        "anim/golem/quieto/000",
        "anim/golem/quieto/001",
        "anim/golem/quieto/002",
        "anim/golem/quieto/003",
        "anim/golem/quieto/004",
        "anim/golem/quieto/005",
        "anim/golem/quieto/006",
        "anim/golem/quieto/007"
      ],
      "fps": 5,
      "ancla": 0.9968,
      "dx": 0.0,
      "altoRel": 1.0
    }
  },
  "granjero": {
    "andar": {
      "sprites": [
        "anim/granjero/andar/000",
        "anim/granjero/andar/001",
        "anim/granjero/andar/002",
        "anim/granjero/andar/003",
        "anim/granjero/andar/004",
        "anim/granjero/andar/005",
        "anim/granjero/andar/006",
        "anim/granjero/andar/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-espaldas": {
      "sprites": [
        "anim/granjero/andar-espaldas/000",
        "anim/granjero/andar-espaldas/001",
        "anim/granjero/andar-espaldas/002",
        "anim/granjero/andar-espaldas/003",
        "anim/granjero/andar-espaldas/004",
        "anim/granjero/andar-espaldas/005",
        "anim/granjero/andar-espaldas/006",
        "anim/granjero/andar-espaldas/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-frente": {
      "sprites": [
        "anim/granjero/andar-frente/000",
        "anim/granjero/andar-frente/001",
        "anim/granjero/andar-frente/002",
        "anim/granjero/andar-frente/003",
        "anim/granjero/andar-frente/004",
        "anim/granjero/andar-frente/005",
        "anim/granjero/andar-frente/006",
        "anim/granjero/andar-frente/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-izquierda": {
      "sprites": [
        "anim/granjero/andar-izquierda/000",
        "anim/granjero/andar-izquierda/001",
        "anim/granjero/andar-izquierda/002",
        "anim/granjero/andar-izquierda/003",
        "anim/granjero/andar-izquierda/004",
        "anim/granjero/andar-izquierda/005",
        "anim/granjero/andar-izquierda/006",
        "anim/granjero/andar-izquierda/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    }
  },
  "hongo": {
    "andar": {
      "sprites": [
        "anim/hongo/andar/000",
        "anim/hongo/andar/001",
        "anim/hongo/andar/002",
        "anim/hongo/andar/003",
        "anim/hongo/andar/004",
        "anim/hongo/andar/005",
        "anim/hongo/andar/006",
        "anim/hongo/andar/007"
      ],
      "fps": 8,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-espaldas": {
      "sprites": [
        "anim/hongo/andar-espaldas/000",
        "anim/hongo/andar-espaldas/001",
        "anim/hongo/andar-espaldas/002",
        "anim/hongo/andar-espaldas/003",
        "anim/hongo/andar-espaldas/004",
        "anim/hongo/andar-espaldas/005",
        "anim/hongo/andar-espaldas/006",
        "anim/hongo/andar-espaldas/007"
      ],
      "fps": 8,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-frente": {
      "sprites": [
        "anim/hongo/andar-frente/000",
        "anim/hongo/andar-frente/001",
        "anim/hongo/andar-frente/002",
        "anim/hongo/andar-frente/003",
        "anim/hongo/andar-frente/004",
        "anim/hongo/andar-frente/005",
        "anim/hongo/andar-frente/006",
        "anim/hongo/andar-frente/007"
      ],
      "fps": 8,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-izquierda": {
      "sprites": [
        "anim/hongo/andar-izquierda/000",
        "anim/hongo/andar-izquierda/001",
        "anim/hongo/andar-izquierda/002",
        "anim/hongo/andar-izquierda/003",
        "anim/hongo/andar-izquierda/004",
        "anim/hongo/andar-izquierda/005",
        "anim/hongo/andar-izquierda/006",
        "anim/hongo/andar-izquierda/007"
      ],
      "fps": 8,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "ataque": {
      "sprites": [
        "anim/hongo/ataque/000",
        "anim/hongo/ataque/001",
        "anim/hongo/ataque/002",
        "anim/hongo/ataque/003",
        "anim/hongo/ataque/004",
        "anim/hongo/ataque/005",
        "anim/hongo/ataque/006"
      ],
      "fps": 10,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "aviso": {
      "sprites": [
        "anim/hongo/aviso/000",
        "anim/hongo/aviso/001",
        "anim/hongo/aviso/002",
        "anim/hongo/aviso/003",
        "anim/hongo/aviso/004",
        "anim/hongo/aviso/005",
        "anim/hongo/aviso/006",
        "anim/hongo/aviso/007"
      ],
      "fps": 10,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "derrota": {
      "sprites": [
        "anim/hongo/derrota/000",
        "anim/hongo/derrota/001",
        "anim/hongo/derrota/002",
        "anim/hongo/derrota/003",
        "anim/hongo/derrota/004",
        "anim/hongo/derrota/005",
        "anim/hongo/derrota/006",
        "anim/hongo/derrota/007"
      ],
      "fps": 10,
      "ancla": 0.9959,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "golpe": {
      "sprites": [
        "anim/hongo/golpe/000",
        "anim/hongo/golpe/001",
        "anim/hongo/golpe/002",
        "anim/hongo/golpe/003",
        "anim/hongo/golpe/004",
        "anim/hongo/golpe/005",
        "anim/hongo/golpe/006",
        "anim/hongo/golpe/007"
      ],
      "fps": 12,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "quieto": {
      "sprites": [
        "anim/hongo/quieto/000",
        "anim/hongo/quieto/001",
        "anim/hongo/quieto/002",
        "anim/hongo/quieto/003",
        "anim/hongo/quieto/004",
        "anim/hongo/quieto/005",
        "anim/hongo/quieto/006",
        "anim/hongo/quieto/007"
      ],
      "fps": 5,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    }
  },
  "hortelano": {
    "andar": {
      "sprites": [
        "anim/hortelano/andar/000",
        "anim/hortelano/andar/001",
        "anim/hortelano/andar/002",
        "anim/hortelano/andar/003",
        "anim/hortelano/andar/004",
        "anim/hortelano/andar/005",
        "anim/hortelano/andar/006",
        "anim/hortelano/andar/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-espaldas": {
      "sprites": [
        "anim/hortelano/andar-espaldas/000",
        "anim/hortelano/andar-espaldas/001",
        "anim/hortelano/andar-espaldas/002",
        "anim/hortelano/andar-espaldas/003",
        "anim/hortelano/andar-espaldas/004",
        "anim/hortelano/andar-espaldas/005",
        "anim/hortelano/andar-espaldas/006",
        "anim/hortelano/andar-espaldas/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-frente": {
      "sprites": [
        "anim/hortelano/andar-frente/000",
        "anim/hortelano/andar-frente/001",
        "anim/hortelano/andar-frente/002",
        "anim/hortelano/andar-frente/003",
        "anim/hortelano/andar-frente/004",
        "anim/hortelano/andar-frente/005",
        "anim/hortelano/andar-frente/006",
        "anim/hortelano/andar-frente/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-izquierda": {
      "sprites": [
        "anim/hortelano/andar-izquierda/000",
        "anim/hortelano/andar-izquierda/001",
        "anim/hortelano/andar-izquierda/002",
        "anim/hortelano/andar-izquierda/003",
        "anim/hortelano/andar-izquierda/004",
        "anim/hortelano/andar-izquierda/005",
        "anim/hortelano/andar-izquierda/006",
        "anim/hortelano/andar-izquierda/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "hablar": {
      "sprites": [
        "anim/hortelano/hablar/000",
        "anim/hortelano/hablar/001",
        "anim/hortelano/hablar/002",
        "anim/hortelano/hablar/003",
        "anim/hortelano/hablar/004",
        "anim/hortelano/hablar/005",
        "anim/hortelano/hablar/006",
        "anim/hortelano/hablar/007"
      ],
      "fps": 6,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "quieto": {
      "sprites": [
        "anim/hortelano/quieto/000",
        "anim/hortelano/quieto/001",
        "anim/hortelano/quieto/002",
        "anim/hortelano/quieto/003",
        "anim/hortelano/quieto/004",
        "anim/hortelano/quieto/005",
        "anim/hortelano/quieto/006",
        "anim/hortelano/quieto/007"
      ],
      "fps": 5,
      "ancla": 0.9969,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "trabajar": {
      "sprites": [
        "anim/hortelano/trabajar/000",
        "anim/hortelano/trabajar/001",
        "anim/hortelano/trabajar/002",
        "anim/hortelano/trabajar/003",
        "anim/hortelano/trabajar/004",
        "anim/hortelano/trabajar/005",
        "anim/hortelano/trabajar/006",
        "anim/hortelano/trabajar/007",
        "anim/hortelano/trabajar/008",
        "anim/hortelano/trabajar/009",
        "anim/hortelano/trabajar/010",
        "anim/hortelano/trabajar/011",
        "anim/hortelano/trabajar/012",
        "anim/hortelano/trabajar/013",
        "anim/hortelano/trabajar/014",
        "anim/hortelano/trabajar/015"
      ],
      "fps": 6,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    }
  },
  "jardinera": {
    "andar": {
      "sprites": [
        "anim/jardinera/andar/000",
        "anim/jardinera/andar/001",
        "anim/jardinera/andar/002",
        "anim/jardinera/andar/003",
        "anim/jardinera/andar/004",
        "anim/jardinera/andar/005",
        "anim/jardinera/andar/006",
        "anim/jardinera/andar/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-espaldas": {
      "sprites": [
        "anim/jardinera/andar-espaldas/000",
        "anim/jardinera/andar-espaldas/001",
        "anim/jardinera/andar-espaldas/002",
        "anim/jardinera/andar-espaldas/003",
        "anim/jardinera/andar-espaldas/004",
        "anim/jardinera/andar-espaldas/005",
        "anim/jardinera/andar-espaldas/006",
        "anim/jardinera/andar-espaldas/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-frente": {
      "sprites": [
        "anim/jardinera/andar-frente/000",
        "anim/jardinera/andar-frente/001",
        "anim/jardinera/andar-frente/002",
        "anim/jardinera/andar-frente/003",
        "anim/jardinera/andar-frente/004",
        "anim/jardinera/andar-frente/005",
        "anim/jardinera/andar-frente/006",
        "anim/jardinera/andar-frente/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-izquierda": {
      "sprites": [
        "anim/jardinera/andar-izquierda/000",
        "anim/jardinera/andar-izquierda/001",
        "anim/jardinera/andar-izquierda/002",
        "anim/jardinera/andar-izquierda/003",
        "anim/jardinera/andar-izquierda/004",
        "anim/jardinera/andar-izquierda/005",
        "anim/jardinera/andar-izquierda/006",
        "anim/jardinera/andar-izquierda/007"
      ],
      "fps": 9,
      "ancla": 0.9967,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "hablar": {
      "sprites": [
        "anim/jardinera/hablar/000",
        "anim/jardinera/hablar/001",
        "anim/jardinera/hablar/002",
        "anim/jardinera/hablar/003",
        "anim/jardinera/hablar/004",
        "anim/jardinera/hablar/005",
        "anim/jardinera/hablar/006",
        "anim/jardinera/hablar/007"
      ],
      "fps": 6,
      "ancla": 0.9967,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "quieto": {
      "sprites": [
        "anim/jardinera/quieto/000",
        "anim/jardinera/quieto/001",
        "anim/jardinera/quieto/002",
        "anim/jardinera/quieto/003",
        "anim/jardinera/quieto/004",
        "anim/jardinera/quieto/005",
        "anim/jardinera/quieto/006",
        "anim/jardinera/quieto/007"
      ],
      "fps": 5,
      "ancla": 0.9966,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "trabajar": {
      "sprites": [
        "anim/jardinera/trabajar/000",
        "anim/jardinera/trabajar/001",
        "anim/jardinera/trabajar/002",
        "anim/jardinera/trabajar/003",
        "anim/jardinera/trabajar/004",
        "anim/jardinera/trabajar/005",
        "anim/jardinera/trabajar/006",
        "anim/jardinera/trabajar/007"
      ],
      "fps": 4,
      "ancla": 0.9965,
      "dx": 0.0,
      "altoRel": 1.0
    }
  },
  "lenador": {
    "andar": {
      "sprites": [
        "anim/lenador/andar/000",
        "anim/lenador/andar/001",
        "anim/lenador/andar/002",
        "anim/lenador/andar/003",
        "anim/lenador/andar/004",
        "anim/lenador/andar/005",
        "anim/lenador/andar/006",
        "anim/lenador/andar/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-espaldas": {
      "sprites": [
        "anim/lenador/andar-espaldas/000",
        "anim/lenador/andar-espaldas/001",
        "anim/lenador/andar-espaldas/002",
        "anim/lenador/andar-espaldas/003",
        "anim/lenador/andar-espaldas/004",
        "anim/lenador/andar-espaldas/005",
        "anim/lenador/andar-espaldas/006",
        "anim/lenador/andar-espaldas/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-frente": {
      "sprites": [
        "anim/lenador/andar-frente/000",
        "anim/lenador/andar-frente/001",
        "anim/lenador/andar-frente/002",
        "anim/lenador/andar-frente/003",
        "anim/lenador/andar-frente/004",
        "anim/lenador/andar-frente/005",
        "anim/lenador/andar-frente/006",
        "anim/lenador/andar-frente/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-izquierda": {
      "sprites": [
        "anim/lenador/andar-izquierda/000",
        "anim/lenador/andar-izquierda/001",
        "anim/lenador/andar-izquierda/002",
        "anim/lenador/andar-izquierda/003",
        "anim/lenador/andar-izquierda/004",
        "anim/lenador/andar-izquierda/005",
        "anim/lenador/andar-izquierda/006",
        "anim/lenador/andar-izquierda/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "quieto": {
      "sprites": [
        "anim/lenador/quieto/000",
        "anim/lenador/quieto/001",
        "anim/lenador/quieto/002",
        "anim/lenador/quieto/003",
        "anim/lenador/quieto/004",
        "anim/lenador/quieto/005",
        "anim/lenador/quieto/006",
        "anim/lenador/quieto/007"
      ],
      "fps": 5,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "trabajar": {
      "sprites": [
        "anim/lenador/trabajar/000",
        "anim/lenador/trabajar/001",
        "anim/lenador/trabajar/002",
        "anim/lenador/trabajar/003",
        "anim/lenador/trabajar/004",
        "anim/lenador/trabajar/005",
        "anim/lenador/trabajar/006",
        "anim/lenador/trabajar/007",
        "anim/lenador/trabajar/008"
      ],
      "fps": 10,
      "ancla": 0.9032,
      "dx": 0.0,
      "altoRel": 1.1902
    }
  },
  "mago": {
    "andar": {
      "sprites": [
        "anim/mago/andar/000",
        "anim/mago/andar/001",
        "anim/mago/andar/002",
        "anim/mago/andar/003"
      ],
      "fps": 8,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "hablar": {
      "sprites": [
        "anim/mago/hablar/000",
        "anim/mago/hablar/001"
      ],
      "fps": 3,
      "ancla": 0.9957,
      "dx": 0.0,
      "altoRel": 1.0221
    },
    "quieto": {
      "sprites": [
        "anim/mago/quieto/000"
      ],
      "fps": 6,
      "ancla": 0.9957,
      "dx": 0.0,
      "altoRel": 1.0398
    }
  },
  "maiz-bardo": {
    "andar": {
      "sprites": [
        "anim/maiz-bardo/andar/000",
        "anim/maiz-bardo/andar/001",
        "anim/maiz-bardo/andar/002",
        "anim/maiz-bardo/andar/003",
        "anim/maiz-bardo/andar/004"
      ],
      "fps": 9,
      "ancla": 0.995,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "hablar": {
      "sprites": [
        "anim/maiz-bardo/hablar/000"
      ],
      "fps": 7,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 0.9648
    },
    "quieto": {
      "sprites": [
        "anim/maiz-bardo/quieto/000"
      ],
      "fps": 6,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 0.9849
    },
    "trabajar": {
      "sprites": [
        "anim/maiz-bardo/trabajar/000",
        "anim/maiz-bardo/trabajar/001"
      ],
      "fps": 3,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 0.9799
    }
  },
  "nabo-carpintero": {
    "andar": {
      "sprites": [
        "anim/nabo-carpintero/andar/000",
        "anim/nabo-carpintero/andar/001",
        "anim/nabo-carpintero/andar/002",
        "anim/nabo-carpintero/andar/003",
        "anim/nabo-carpintero/andar/004"
      ],
      "fps": 9,
      "ancla": 0.9949,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "quieto": {
      "sprites": [
        "anim/nabo-carpintero/quieto/000"
      ],
      "fps": 6,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "trabajar": {
      "sprites": [
        "anim/nabo-carpintero/trabajar/000",
        "anim/nabo-carpintero/trabajar/001",
        "anim/nabo-carpintero/trabajar/002"
      ],
      "fps": 4,
      "ancla": 0.9948,
      "dx": 0.0,
      "altoRel": 0.9847
    }
  },
  "panadera": {
    "andar": {
      "sprites": [
        "anim/panadera/andar/000",
        "anim/panadera/andar/001",
        "anim/panadera/andar/002",
        "anim/panadera/andar/003",
        "anim/panadera/andar/004",
        "anim/panadera/andar/005",
        "anim/panadera/andar/006",
        "anim/panadera/andar/007"
      ],
      "fps": 9,
      "ancla": 0.9969,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-espaldas": {
      "sprites": [
        "anim/panadera/andar-espaldas/000",
        "anim/panadera/andar-espaldas/001",
        "anim/panadera/andar-espaldas/002",
        "anim/panadera/andar-espaldas/003",
        "anim/panadera/andar-espaldas/004",
        "anim/panadera/andar-espaldas/005",
        "anim/panadera/andar-espaldas/006",
        "anim/panadera/andar-espaldas/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-frente": {
      "sprites": [
        "anim/panadera/andar-frente/000",
        "anim/panadera/andar-frente/001",
        "anim/panadera/andar-frente/002",
        "anim/panadera/andar-frente/003",
        "anim/panadera/andar-frente/004",
        "anim/panadera/andar-frente/005",
        "anim/panadera/andar-frente/006",
        "anim/panadera/andar-frente/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-izquierda": {
      "sprites": [
        "anim/panadera/andar-izquierda/000",
        "anim/panadera/andar-izquierda/001",
        "anim/panadera/andar-izquierda/002",
        "anim/panadera/andar-izquierda/003",
        "anim/panadera/andar-izquierda/004",
        "anim/panadera/andar-izquierda/005",
        "anim/panadera/andar-izquierda/006",
        "anim/panadera/andar-izquierda/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "hablar": {
      "sprites": [
        "anim/panadera/hablar/000",
        "anim/panadera/hablar/001",
        "anim/panadera/hablar/002",
        "anim/panadera/hablar/003",
        "anim/panadera/hablar/004",
        "anim/panadera/hablar/005",
        "anim/panadera/hablar/006",
        "anim/panadera/hablar/007"
      ],
      "fps": 6,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "quieto": {
      "sprites": [
        "anim/panadera/quieto/000",
        "anim/panadera/quieto/001",
        "anim/panadera/quieto/002",
        "anim/panadera/quieto/003",
        "anim/panadera/quieto/004",
        "anim/panadera/quieto/005",
        "anim/panadera/quieto/006",
        "anim/panadera/quieto/007"
      ],
      "fps": 5,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "trabajar": {
      "sprites": [
        "anim/panadera/trabajar/000",
        "anim/panadera/trabajar/001",
        "anim/panadera/trabajar/002",
        "anim/panadera/trabajar/003",
        "anim/panadera/trabajar/004",
        "anim/panadera/trabajar/005",
        "anim/panadera/trabajar/006",
        "anim/panadera/trabajar/007"
      ],
      "fps": 4,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    }
  },
  "panadero": {
    "andar": {
      "sprites": [
        "anim/panadero/andar/000",
        "anim/panadero/andar/001",
        "anim/panadero/andar/002",
        "anim/panadero/andar/003",
        "anim/panadero/andar/004",
        "anim/panadero/andar/005",
        "anim/panadero/andar/006",
        "anim/panadero/andar/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-espaldas": {
      "sprites": [
        "anim/panadero/andar-espaldas/000",
        "anim/panadero/andar-espaldas/001",
        "anim/panadero/andar-espaldas/002",
        "anim/panadero/andar-espaldas/003",
        "anim/panadero/andar-espaldas/004",
        "anim/panadero/andar-espaldas/005",
        "anim/panadero/andar-espaldas/006",
        "anim/panadero/andar-espaldas/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-frente": {
      "sprites": [
        "anim/panadero/andar-frente/000",
        "anim/panadero/andar-frente/001",
        "anim/panadero/andar-frente/002",
        "anim/panadero/andar-frente/003",
        "anim/panadero/andar-frente/004",
        "anim/panadero/andar-frente/005",
        "anim/panadero/andar-frente/006",
        "anim/panadero/andar-frente/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-izquierda": {
      "sprites": [
        "anim/panadero/andar-izquierda/000",
        "anim/panadero/andar-izquierda/001",
        "anim/panadero/andar-izquierda/002",
        "anim/panadero/andar-izquierda/003",
        "anim/panadero/andar-izquierda/004",
        "anim/panadero/andar-izquierda/005",
        "anim/panadero/andar-izquierda/006",
        "anim/panadero/andar-izquierda/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "hablar": {
      "sprites": [
        "anim/panadero/hablar/000",
        "anim/panadero/hablar/001",
        "anim/panadero/hablar/002",
        "anim/panadero/hablar/003",
        "anim/panadero/hablar/004",
        "anim/panadero/hablar/005"
      ],
      "fps": 6,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "quieto": {
      "sprites": [
        "anim/panadero/quieto/000",
        "anim/panadero/quieto/001",
        "anim/panadero/quieto/002",
        "anim/panadero/quieto/003",
        "anim/panadero/quieto/004",
        "anim/panadero/quieto/005"
      ],
      "fps": 5,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "trabajar": {
      "sprites": [
        "anim/panadero/trabajar/000",
        "anim/panadero/trabajar/001",
        "anim/panadero/trabajar/002",
        "anim/panadero/trabajar/003",
        "anim/panadero/trabajar/004",
        "anim/panadero/trabajar/005",
        "anim/panadero/trabajar/006",
        "anim/panadero/trabajar/007"
      ],
      "fps": 6,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    }
  },
  "pepino": {
    "andar": {
      "sprites": [
        "anim/pepino/andar/000",
        "anim/pepino/andar/001",
        "anim/pepino/andar/002",
        "anim/pepino/andar/003"
      ],
      "fps": 8.0,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    }
  },
  "pimentito": {
    "andar": {
      "sprites": [
        "anim/pimentito/andar/000",
        "anim/pimentito/andar/001",
        "anim/pimentito/andar/002",
        "anim/pimentito/andar/003"
      ],
      "fps": 8.0,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    }
  },
  "pimiento": {
    "andar": {
      "sprites": [
        "anim/pimiento/andar/000",
        "anim/pimiento/andar/001",
        "anim/pimiento/andar/002",
        "anim/pimiento/andar/003",
        "anim/pimiento/andar/004",
        "anim/pimiento/andar/005",
        "anim/pimiento/andar/006",
        "anim/pimiento/andar/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-espaldas": {
      "sprites": [
        "anim/pimiento/andar-espaldas/000",
        "anim/pimiento/andar-espaldas/001",
        "anim/pimiento/andar-espaldas/002",
        "anim/pimiento/andar-espaldas/003",
        "anim/pimiento/andar-espaldas/004",
        "anim/pimiento/andar-espaldas/005",
        "anim/pimiento/andar-espaldas/006",
        "anim/pimiento/andar-espaldas/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-frente": {
      "sprites": [
        "anim/pimiento/andar-frente/000",
        "anim/pimiento/andar-frente/001",
        "anim/pimiento/andar-frente/002",
        "anim/pimiento/andar-frente/003",
        "anim/pimiento/andar-frente/004",
        "anim/pimiento/andar-frente/005",
        "anim/pimiento/andar-frente/006",
        "anim/pimiento/andar-frente/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-izquierda": {
      "sprites": [
        "anim/pimiento/andar-izquierda/000",
        "anim/pimiento/andar-izquierda/001",
        "anim/pimiento/andar-izquierda/002",
        "anim/pimiento/andar-izquierda/003",
        "anim/pimiento/andar-izquierda/004",
        "anim/pimiento/andar-izquierda/005",
        "anim/pimiento/andar-izquierda/006",
        "anim/pimiento/andar-izquierda/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "aviso": {
      "sprites": [
        "anim/pimiento/aviso/000",
        "anim/pimiento/aviso/001",
        "anim/pimiento/aviso/002"
      ],
      "fps": 8,
      "ancla": 0.9894,
      "dx": 0.0,
      "altoRel": 0.89
    },
    "derrota": {
      "sprites": [
        "anim/pimiento/derrota/000",
        "anim/pimiento/derrota/001",
        "anim/pimiento/derrota/002",
        "anim/pimiento/derrota/003"
      ],
      "fps": 9,
      "ancla": 0.9895,
      "dx": 0.0,
      "altoRel": 0.89
    },
    "golpe": {
      "sprites": [
        "anim/pimiento/golpe/000",
        "anim/pimiento/golpe/001",
        "anim/pimiento/golpe/002",
        "anim/pimiento/golpe/003"
      ],
      "fps": 12,
      "ancla": 0.9896,
      "dx": 0.0,
      "altoRel": 0.89
    },
    "llameando": {
      "sprites": [
        "anim/pimiento/llameando/000",
        "anim/pimiento/llameando/001",
        "anim/pimiento/llameando/002"
      ],
      "fps": 8,
      "ancla": 0.951,
      "dx": 0.0,
      "altoRel": 0.89
    },
    "quieto": {
      "sprites": [
        "anim/pimiento/quieto/000",
        "anim/pimiento/quieto/001",
        "anim/pimiento/quieto/002",
        "anim/pimiento/quieto/003",
        "anim/pimiento/quieto/004",
        "anim/pimiento/quieto/005",
        "anim/pimiento/quieto/006",
        "anim/pimiento/quieto/007"
      ],
      "fps": 6,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    }
  },
  "pimiento-morado": {
    "andar": {
      "sprites": [
        "anim/pimiento-morado/andar/000",
        "anim/pimiento-morado/andar/001",
        "anim/pimiento-morado/andar/002",
        "anim/pimiento-morado/andar/003",
        "anim/pimiento-morado/andar/004",
        "anim/pimiento-morado/andar/005",
        "anim/pimiento-morado/andar/006",
        "anim/pimiento-morado/andar/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-espaldas": {
      "sprites": [
        "anim/pimiento-morado/andar-espaldas/000",
        "anim/pimiento-morado/andar-espaldas/001",
        "anim/pimiento-morado/andar-espaldas/002",
        "anim/pimiento-morado/andar-espaldas/003",
        "anim/pimiento-morado/andar-espaldas/004",
        "anim/pimiento-morado/andar-espaldas/005",
        "anim/pimiento-morado/andar-espaldas/006",
        "anim/pimiento-morado/andar-espaldas/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-frente": {
      "sprites": [
        "anim/pimiento-morado/andar-frente/000",
        "anim/pimiento-morado/andar-frente/001",
        "anim/pimiento-morado/andar-frente/002",
        "anim/pimiento-morado/andar-frente/003",
        "anim/pimiento-morado/andar-frente/004",
        "anim/pimiento-morado/andar-frente/005",
        "anim/pimiento-morado/andar-frente/006",
        "anim/pimiento-morado/andar-frente/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-izquierda": {
      "sprites": [
        "anim/pimiento-morado/andar-izquierda/000",
        "anim/pimiento-morado/andar-izquierda/001",
        "anim/pimiento-morado/andar-izquierda/002",
        "anim/pimiento-morado/andar-izquierda/003",
        "anim/pimiento-morado/andar-izquierda/004",
        "anim/pimiento-morado/andar-izquierda/005",
        "anim/pimiento-morado/andar-izquierda/006",
        "anim/pimiento-morado/andar-izquierda/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "ataque": {
      "sprites": [
        "anim/pimiento-morado/ataque/000",
        "anim/pimiento-morado/ataque/001",
        "anim/pimiento-morado/ataque/002",
        "anim/pimiento-morado/ataque/003",
        "anim/pimiento-morado/ataque/004"
      ],
      "fps": 10,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "aviso": {
      "sprites": [
        "anim/pimiento-morado/aviso/000",
        "anim/pimiento-morado/aviso/001",
        "anim/pimiento-morado/aviso/002",
        "anim/pimiento-morado/aviso/003",
        "anim/pimiento-morado/aviso/004",
        "anim/pimiento-morado/aviso/005",
        "anim/pimiento-morado/aviso/006",
        "anim/pimiento-morado/aviso/007"
      ],
      "fps": 9,
      "ancla": 0.9967,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "bola": {
      "sprites": [
        "anim/pimiento-morado/bola/000"
      ],
      "fps": 1,
      "ancla": 0.9468,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "derrota": {
      "sprites": [
        "anim/pimiento-morado/derrota/000",
        "anim/pimiento-morado/derrota/001",
        "anim/pimiento-morado/derrota/002",
        "anim/pimiento-morado/derrota/003",
        "anim/pimiento-morado/derrota/004",
        "anim/pimiento-morado/derrota/005",
        "anim/pimiento-morado/derrota/006",
        "anim/pimiento-morado/derrota/007"
      ],
      "fps": 9,
      "ancla": 0.9968,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "golpe": {
      "sprites": [
        "anim/pimiento-morado/golpe/000",
        "anim/pimiento-morado/golpe/001",
        "anim/pimiento-morado/golpe/002",
        "anim/pimiento-morado/golpe/003",
        "anim/pimiento-morado/golpe/004",
        "anim/pimiento-morado/golpe/005",
        "anim/pimiento-morado/golpe/006",
        "anim/pimiento-morado/golpe/007"
      ],
      "fps": 12,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "quieto": {
      "sprites": [
        "anim/pimiento-morado/quieto/000",
        "anim/pimiento-morado/quieto/001",
        "anim/pimiento-morado/quieto/002",
        "anim/pimiento-morado/quieto/003",
        "anim/pimiento-morado/quieto/004",
        "anim/pimiento-morado/quieto/005",
        "anim/pimiento-morado/quieto/006",
        "anim/pimiento-morado/quieto/007"
      ],
      "fps": 6,
      "ancla": 0.9969,
      "dx": 0.0,
      "altoRel": 1.0
    }
  },
  "slime-azul": {
    "andar": {
      "sprites": [
        "anim/slime-azul/andar/000",
        "anim/slime-azul/andar/001",
        "anim/slime-azul/andar/002",
        "anim/slime-azul/andar/003",
        "anim/slime-azul/andar/004",
        "anim/slime-azul/andar/005",
        "anim/slime-azul/andar/006"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "aviso": {
      "sprites": [
        "anim/slime-azul/aviso/000",
        "anim/slime-azul/aviso/001"
      ],
      "fps": 5,
      "ancla": 0.9936,
      "dx": 0.0,
      "altoRel": 0.963
    },
    "derrota": {
      "sprites": [
        "anim/slime-azul/derrota/000",
        "anim/slime-azul/derrota/001",
        "anim/slime-azul/derrota/002"
      ],
      "fps": 7,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 0.8704
    },
    "embestida": {
      "sprites": [
        "anim/slime-azul/embestida/000",
        "anim/slime-azul/embestida/001",
        "anim/slime-azul/embestida/002",
        "anim/slime-azul/embestida/003"
      ],
      "fps": 12,
      "ancla": 0.9942,
      "dx": 0.0,
      "altoRel": 1.0679
    },
    "golpe": {
      "sprites": [
        "anim/slime-azul/golpe/000",
        "anim/slime-azul/golpe/001",
        "anim/slime-azul/golpe/002"
      ],
      "fps": 10,
      "ancla": 0.994,
      "dx": 0.0,
      "altoRel": 1.037
    },
    "quieto": {
      "sprites": [
        "anim/slime-azul/quieto/000",
        "anim/slime-azul/quieto/001",
        "anim/slime-azul/quieto/002",
        "anim/slime-azul/quieto/003",
        "anim/slime-azul/quieto/004",
        "anim/slime-azul/quieto/005"
      ],
      "fps": 6,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 0.963
    }
  },
  "slime-morado": {
    "andar": {
      "sprites": [
        "anim/slime-morado/andar/000",
        "anim/slime-morado/andar/001",
        "anim/slime-morado/andar/002",
        "anim/slime-morado/andar/003",
        "anim/slime-morado/andar/004",
        "anim/slime-morado/andar/005",
        "anim/slime-morado/andar/006"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "aviso": {
      "sprites": [
        "anim/slime-morado/aviso/000",
        "anim/slime-morado/aviso/001"
      ],
      "fps": 5,
      "ancla": 0.9936,
      "dx": 0.0,
      "altoRel": 0.963
    },
    "derrota": {
      "sprites": [
        "anim/slime-morado/derrota/000",
        "anim/slime-morado/derrota/001",
        "anim/slime-morado/derrota/002"
      ],
      "fps": 7,
      "ancla": 0.9917,
      "dx": 0.0,
      "altoRel": 0.7407
    },
    "embestida": {
      "sprites": [
        "anim/slime-morado/embestida/000",
        "anim/slime-morado/embestida/001",
        "anim/slime-morado/embestida/002",
        "anim/slime-morado/embestida/003"
      ],
      "fps": 12,
      "ancla": 0.9939,
      "dx": 0.0,
      "altoRel": 1.0062
    },
    "golpe": {
      "sprites": [
        "anim/slime-morado/golpe/000",
        "anim/slime-morado/golpe/001",
        "anim/slime-morado/golpe/002"
      ],
      "fps": 10,
      "ancla": 0.9942,
      "dx": 0.0,
      "altoRel": 1.0617
    },
    "quieto": {
      "sprites": [
        "anim/slime-morado/quieto/000",
        "anim/slime-morado/quieto/001",
        "anim/slime-morado/quieto/002",
        "anim/slime-morado/quieto/003",
        "anim/slime-morado/quieto/004",
        "anim/slime-morado/quieto/005"
      ],
      "fps": 6,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    }
  },
  "slime-rojo": {
    "andar": {
      "sprites": [
        "anim/slime-rojo/andar/000",
        "anim/slime-rojo/andar/001",
        "anim/slime-rojo/andar/002",
        "anim/slime-rojo/andar/003",
        "anim/slime-rojo/andar/004",
        "anim/slime-rojo/andar/005",
        "anim/slime-rojo/andar/006",
        "anim/slime-rojo/andar/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "aviso": {
      "sprites": [
        "anim/slime-rojo/aviso/000",
        "anim/slime-rojo/aviso/001"
      ],
      "fps": 5,
      "ancla": 0.9934,
      "dx": 0.0,
      "altoRel": 0.9805
    },
    "derrota": {
      "sprites": [
        "anim/slime-rojo/derrota/000",
        "anim/slime-rojo/derrota/001",
        "anim/slime-rojo/derrota/002"
      ],
      "fps": 7,
      "ancla": 0.9927,
      "dx": 0.0,
      "altoRel": 0.8896
    },
    "embestida": {
      "sprites": [
        "anim/slime-rojo/embestida/000",
        "anim/slime-rojo/embestida/001",
        "anim/slime-rojo/embestida/002",
        "anim/slime-rojo/embestida/003"
      ],
      "fps": 12,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.013
    },
    "golpe": {
      "sprites": [
        "anim/slime-rojo/golpe/000",
        "anim/slime-rojo/golpe/001",
        "anim/slime-rojo/golpe/002"
      ],
      "fps": 10,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0584
    },
    "quieto": {
      "sprites": [
        "anim/slime-rojo/quieto/000",
        "anim/slime-rojo/quieto/001",
        "anim/slime-rojo/quieto/002",
        "anim/slime-rojo/quieto/003",
        "anim/slime-rojo/quieto/004",
        "anim/slime-rojo/quieto/005"
      ],
      "fps": 6,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0325
    }
  },
  "slime-verde": {
    "andar": {
      "sprites": [
        "anim/slime-verde/andar/000",
        "anim/slime-verde/andar/001",
        "anim/slime-verde/andar/002",
        "anim/slime-verde/andar/003",
        "anim/slime-verde/andar/004",
        "anim/slime-verde/andar/005",
        "anim/slime-verde/andar/006",
        "anim/slime-verde/andar/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "aviso": {
      "sprites": [
        "anim/slime-verde/aviso/000",
        "anim/slime-verde/aviso/001"
      ],
      "fps": 5,
      "ancla": 0.9931,
      "dx": 0.0,
      "altoRel": 0.9864
    },
    "derrota": {
      "sprites": [
        "anim/slime-verde/derrota/000",
        "anim/slime-verde/derrota/001",
        "anim/slime-verde/derrota/002"
      ],
      "fps": 7,
      "ancla": 0.9918,
      "dx": 0.0,
      "altoRel": 0.8299
    },
    "embestida": {
      "sprites": [
        "anim/slime-verde/embestida/000",
        "anim/slime-verde/embestida/001",
        "anim/slime-verde/embestida/002",
        "anim/slime-verde/embestida/003"
      ],
      "fps": 12,
      "ancla": 0.9933,
      "dx": 0.0,
      "altoRel": 1.0204
    },
    "golpe": {
      "sprites": [
        "anim/slime-verde/golpe/000",
        "anim/slime-verde/golpe/001",
        "anim/slime-verde/golpe/002"
      ],
      "fps": 10,
      "ancla": 0.9937,
      "dx": 0.0,
      "altoRel": 1.0748
    },
    "quieto": {
      "sprites": [
        "anim/slime-verde/quieto/000",
        "anim/slime-verde/quieto/001",
        "anim/slime-verde/quieto/002",
        "anim/slime-verde/quieto/003",
        "anim/slime-verde/quieto/004",
        "anim/slime-verde/quieto/005"
      ],
      "fps": 6,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0136
    }
  },
  "tendero": {
    "andar": {
      "sprites": [
        "anim/tendero/andar/000",
        "anim/tendero/andar/001",
        "anim/tendero/andar/002",
        "anim/tendero/andar/003",
        "anim/tendero/andar/004",
        "anim/tendero/andar/005",
        "anim/tendero/andar/006",
        "anim/tendero/andar/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-espaldas": {
      "sprites": [
        "anim/tendero/andar-espaldas/000",
        "anim/tendero/andar-espaldas/001",
        "anim/tendero/andar-espaldas/002",
        "anim/tendero/andar-espaldas/003",
        "anim/tendero/andar-espaldas/004",
        "anim/tendero/andar-espaldas/005",
        "anim/tendero/andar-espaldas/006",
        "anim/tendero/andar-espaldas/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-frente": {
      "sprites": [
        "anim/tendero/andar-frente/000",
        "anim/tendero/andar-frente/001",
        "anim/tendero/andar-frente/002",
        "anim/tendero/andar-frente/003",
        "anim/tendero/andar-frente/004",
        "anim/tendero/andar-frente/005",
        "anim/tendero/andar-frente/006",
        "anim/tendero/andar-frente/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "andar-izquierda": {
      "sprites": [
        "anim/tendero/andar-izquierda/000",
        "anim/tendero/andar-izquierda/001",
        "anim/tendero/andar-izquierda/002",
        "anim/tendero/andar-izquierda/003",
        "anim/tendero/andar-izquierda/004",
        "anim/tendero/andar-izquierda/005",
        "anim/tendero/andar-izquierda/006",
        "anim/tendero/andar-izquierda/007"
      ],
      "fps": 9,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "hablar": {
      "sprites": [
        "anim/tendero/hablar/000",
        "anim/tendero/hablar/001",
        "anim/tendero/hablar/002",
        "anim/tendero/hablar/003",
        "anim/tendero/hablar/004",
        "anim/tendero/hablar/005",
        "anim/tendero/hablar/006",
        "anim/tendero/hablar/007"
      ],
      "fps": 6,
      "ancla": 0.9965,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "quieto": {
      "sprites": [
        "anim/tendero/quieto/000",
        "anim/tendero/quieto/001",
        "anim/tendero/quieto/002",
        "anim/tendero/quieto/003",
        "anim/tendero/quieto/004",
        "anim/tendero/quieto/005",
        "anim/tendero/quieto/006",
        "anim/tendero/quieto/007"
      ],
      "fps": 5,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "trabajar": {
      "sprites": [
        "anim/tendero/trabajar/000",
        "anim/tendero/trabajar/001",
        "anim/tendero/trabajar/002",
        "anim/tendero/trabajar/003",
        "anim/tendero/trabajar/004",
        "anim/tendero/trabajar/005",
        "anim/tendero/trabajar/006",
        "anim/tendero/trabajar/007"
      ],
      "fps": 3,
      "ancla": 0.9963,
      "dx": 0.0,
      "altoRel": 1.0
    }
  },
  "tomate": {
    "andar": {
      "sprites": [
        "anim/tomate/andar/000",
        "anim/tomate/andar/001",
        "anim/tomate/andar/002",
        "anim/tomate/andar/003",
        "anim/tomate/andar/004",
        "anim/tomate/andar/005"
      ],
      "fps": 10,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "aparicion": {
      "sprites": [
        "anim/tomate/aparicion/000",
        "anim/tomate/aparicion/001",
        "anim/tomate/aparicion/002",
        "anim/tomate/aparicion/003"
      ],
      "fps": 8,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.4424
    },
    "aviso": {
      "sprites": [
        "anim/tomate/aviso/000",
        "anim/tomate/aviso/001",
        "anim/tomate/aviso/002",
        "anim/tomate/aviso/003"
      ],
      "fps": 8,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 0.9758
    },
    "derrota": {
      "sprites": [
        "anim/tomate/derrota/000",
        "anim/tomate/derrota/001",
        "anim/tomate/derrota/002",
        "anim/tomate/derrota/003"
      ],
      "fps": 8,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.2424
    },
    "embestida": {
      "sprites": [
        "anim/tomate/embestida/000",
        "anim/tomate/embestida/001",
        "anim/tomate/embestida/002",
        "anim/tomate/embestida/003",
        "anim/tomate/embestida/004",
        "anim/tomate/embestida/005"
      ],
      "fps": 12,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.1758
    },
    "golpe": {
      "sprites": [
        "anim/tomate/golpe/000",
        "anim/tomate/golpe/001",
        "anim/tomate/golpe/002",
        "anim/tomate/golpe/003"
      ],
      "fps": 10,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.2545
    },
    "mareado": {
      "sprites": [
        "anim/tomate/mareado/000",
        "anim/tomate/mareado/001",
        "anim/tomate/mareado/002",
        "anim/tomate/mareado/003"
      ],
      "fps": 6,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.1818
    },
    "quieto": {
      "sprites": [
        "anim/tomate/quieto/000",
        "anim/tomate/quieto/001",
        "anim/tomate/quieto/002",
        "anim/tomate/quieto/003"
      ],
      "fps": 5,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0364
    },
    "recuperar": {
      "sprites": [
        "anim/tomate/recuperar/000",
        "anim/tomate/recuperar/001",
        "anim/tomate/recuperar/002",
        "anim/tomate/recuperar/003"
      ],
      "fps": 7,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 0.9515
    },
    "retroceso": {
      "sprites": [
        "anim/tomate/retroceso/000",
        "anim/tomate/retroceso/001",
        "anim/tomate/retroceso/002",
        "anim/tomate/retroceso/003"
      ],
      "fps": 8,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.6121
    }
  },
  "tomatera": {
    "andar": {
      "sprites": [
        "anim/tomatera/andar/000",
        "anim/tomatera/andar/001",
        "anim/tomatera/andar/002",
        "anim/tomatera/andar/003"
      ],
      "fps": 8,
      "ancla": 0.9956,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "hablar": {
      "sprites": [
        "anim/tomatera/hablar/000",
        "anim/tomatera/hablar/001"
      ],
      "fps": 3,
      "ancla": 0.9956,
      "dx": 0.0,
      "altoRel": 1.0133
    },
    "quieto": {
      "sprites": [
        "anim/tomatera/quieto/000"
      ],
      "fps": 6,
      "ancla": 0.9959,
      "dx": 0.0,
      "altoRel": 1.0708
    }
  },
  "tomatito": {
    "andar": {
      "sprites": [
        "anim/tomatito/andar/000",
        "anim/tomatito/andar/001",
        "anim/tomatito/andar/002",
        "anim/tomatito/andar/003"
      ],
      "fps": 8.0,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    }
  },
  "zanahoria": {
    "andar": {
      "sprites": [
        "anim/zanahoria/andar/000",
        "anim/zanahoria/andar/001",
        "anim/zanahoria/andar/002",
        "anim/zanahoria/andar/003"
      ],
      "fps": 8.0,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    }
  },
  "zanahoria-aventurera": {
    "andar": {
      "sprites": [
        "anim/zanahoria-aventurera/andar/000",
        "anim/zanahoria-aventurera/andar/001",
        "anim/zanahoria-aventurera/andar/002",
        "anim/zanahoria-aventurera/andar/003"
      ],
      "fps": 8,
      "ancla": 0.9957,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "hablar": {
      "sprites": [
        "anim/zanahoria-aventurera/hablar/000",
        "anim/zanahoria-aventurera/hablar/001"
      ],
      "fps": 3,
      "ancla": 0.9959,
      "dx": 0.0,
      "altoRel": 1.034
    },
    "quieto": {
      "sprites": [
        "anim/zanahoria-aventurera/quieto/000"
      ],
      "fps": 6,
      "ancla": 0.996,
      "dx": 0.0,
      "altoRel": 1.0723
    }
  },
  "zanahorito": {
    "andar": {
      "sprites": [
        "anim/zanahorito/andar/000",
        "anim/zanahorito/andar/001",
        "anim/zanahorito/andar/002",
        "anim/zanahorito/andar/003"
      ],
      "fps": 10.0,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    }
  },
  "zarzal": {
    "andar": {
      "sprites": [
        "anim/zarzal/andar/000",
        "anim/zarzal/andar/001",
        "anim/zarzal/andar/002",
        "anim/zarzal/andar/003",
        "anim/zarzal/andar/004",
        "anim/zarzal/andar/005",
        "anim/zarzal/andar/006",
        "anim/zarzal/andar/007"
      ],
      "fps": 7,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "ataque": {
      "sprites": [
        "anim/zarzal/ataque/000",
        "anim/zarzal/ataque/001",
        "anim/zarzal/ataque/002",
        "anim/zarzal/ataque/003",
        "anim/zarzal/ataque/004",
        "anim/zarzal/ataque/005",
        "anim/zarzal/ataque/006",
        "anim/zarzal/ataque/007"
      ],
      "fps": 10,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "aviso": {
      "sprites": [
        "anim/zarzal/aviso/000",
        "anim/zarzal/aviso/001",
        "anim/zarzal/aviso/002",
        "anim/zarzal/aviso/003",
        "anim/zarzal/aviso/004",
        "anim/zarzal/aviso/005",
        "anim/zarzal/aviso/006",
        "anim/zarzal/aviso/007"
      ],
      "fps": 10,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "derrota": {
      "sprites": [
        "anim/zarzal/derrota/000",
        "anim/zarzal/derrota/001",
        "anim/zarzal/derrota/002",
        "anim/zarzal/derrota/003",
        "anim/zarzal/derrota/004",
        "anim/zarzal/derrota/005",
        "anim/zarzal/derrota/006",
        "anim/zarzal/derrota/007"
      ],
      "fps": 10,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "emergiendo": {
      "sprites": [
        "anim/zarzal/emergiendo/000",
        "anim/zarzal/emergiendo/001",
        "anim/zarzal/emergiendo/002",
        "anim/zarzal/emergiendo/003",
        "anim/zarzal/emergiendo/004",
        "anim/zarzal/emergiendo/005",
        "anim/zarzal/emergiendo/006",
        "anim/zarzal/emergiendo/007"
      ],
      "fps": 16,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "golpe": {
      "sprites": [
        "anim/zarzal/golpe/000",
        "anim/zarzal/golpe/001",
        "anim/zarzal/golpe/002",
        "anim/zarzal/golpe/003",
        "anim/zarzal/golpe/004",
        "anim/zarzal/golpe/005",
        "anim/zarzal/golpe/006",
        "anim/zarzal/golpe/007"
      ],
      "fps": 12,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    },
    "quieto": {
      "sprites": [
        "anim/zarzal/quieto/000",
        "anim/zarzal/quieto/001",
        "anim/zarzal/quieto/002",
        "anim/zarzal/quieto/003",
        "anim/zarzal/quieto/004",
        "anim/zarzal/quieto/005",
        "anim/zarzal/quieto/006",
        "anim/zarzal/quieto/007"
      ],
      "fps": 5,
      "ancla": 1.0,
      "dx": 0.0,
      "altoRel": 1.0
    }
  }
});
