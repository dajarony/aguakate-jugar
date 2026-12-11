/*
SUME DOCBLOCK

Nombre: textos
Tipo: Salida

Entradas:
- Ninguna.

Acciones:
- Reúne todos los textos que ve el jugador: frases del aguacate por evento,
  ventanas de victoria y derrota, misión, panel de consejos y botones que
  cambian con el traje de mago.
- Las charlas de varias páginas (la cadena del mago) son listas: una línea
  por página, en el orden del guion de logica/datos/encargos.js. Aguakate
  también habla en ellas (NOMBRE_AGUAKATE).

Salidas:
- SALUDO, FRASES (evento → { texto, segundos }), DIALOGOS (vecinos), ENCARGOS_TEXTO,
  NOMBRE_AGUAKATE, textoCharla(evento), MODALES, MISION, CONSEJOS, BOTONES.
*/

import { EVENTO } from '../../contratos/eventos.js';

const frase = (texto, segundos) => ({ texto, segundos });

export const SALUDO = frase('¡Hasta un aguacate puede ser un héroe!', 2.4);

const charla = (nombre, ...lineas) => Object.freeze({ nombre, lineas });

/** Lo que dice cada vecino; cada vez que se le habla, la siguiente línea. */
export const DIALOGOS = Object.freeze({
  granjero: charla('Granjero Bigotes',
    '¡Bienvenido, Aguakate! Las verduras del bosque se han vuelto locas.',
    'Dicen que el Guardián del templo despertó cuando se apagaron las runas.',
    'Pronto abriré mi tienda: pociones a cambio de monedas.',
    'Los tomates embisten en línea recta. ¡Apártate a un lado!'),
  jardinera: charla('Jardinera Flor',
    '¡Qué bien que estés aquí! Mis flores tiemblan desde que llegaron los zarzales.',
    'Si un arbusto se mueve solo... no es un arbusto.',
    'Tu magia de agua apaga a los pimientos de fuego.'),
  conejo: charla('Conejo Saltarín',
    '¡Hola, hola! ¿Jugamos a esquivar?',
    'Cuando un enemigo va a golpear, el suelo se marca en rojo. ¡Sal de ahí!'),
  zanahoria: charla('Zanahoria',
    '¡Psst! El camino del este lleva al Sendero del Bosque.',
    'Yo no me quedaría quieta delante de un gólem.'),
  tomatito: charla('Tomatito',
    'Mis primos del bosque están enfadados... ¡pero yo no!',
    'Los slimes se parten en dos al caer. Acaba también con los pequeños.'),
  cebollita: charla('Cebollita',
    'Las cebollas fantasma flotan sobre el agua y tu espada a veces las atraviesa...',
    '...pero tu magia siempre les da.'),
  abuelo: charla('Abuelo Trigo',
    'En mis tiempos el Guardián dormía tranquilo en su templo...',
    'Saca agua del pozo, que da suerte. ¡O eso dicen!'),
  florista: charla('Florista Margarita',
    '¡Flores frescas para el héroe! Bueno... cuando vuelvas sano y salvo.',
    'Las flores crecen mejor junto al Árbol Gigante. Dicen que guarda un secreto.'),
  panadero: charla('Panadero Migas',
    'Mi pan da fuerzas para todo el día. ¡Prueba uno al volver!',
    'La posada está siempre abierta para los valientes.'),
  panadera: charla('Panadera Hogaza',
    'Yo amaso y horneo; mi hermano Migas lo vende. ¡Huele a pan recién hecho!',
    'Un buen pan necesita paciencia... como un buen héroe.'),
  tendero: charla('Tendero Bigotón',
    '¡Pase, pase! Fruta fresca, semillas, faroles... ¡de todo para el viaje!',
    'Cuando el camino esté más tranquilo, traeré cosas del otro lado del bosque.'),
  lenador: charla('Rábano el Leñador',
    '¡Toc, toc! Ese tronco no se va a cortar solo… ni yo tampoco, sin un buen almuerzo.',
    'Dicen que el carpintero hace escudos con mi madera. ¡La mejor del bosque!'),
  hortelano: charla('Rabanito el Hortelano',
    '¡Cavar, sembrar y regar! Así crecen las mejores verduras del pueblo.',
    'La jardinera cuida las flores y yo la tierra. ¡Somos buen equipo!'),
  apicultora: charla('Apicultora Melisa',
    'Mis abejas son buenas... no como las de las colmenas salvajes del bosque.',
    'Si ves una colmena enfadada, rómpela y sus abejas se irán con ella.'),
  carpintero: charla('Carpintero Viruta',
    'Estoy arreglando las vallas de los huertos. ¡Esos tomates lo rompen todo!',
    'Algún día moveré el árbol caído del camino del norte.'),
  exploradora: charla('Exploradora Brisa',
    'Más allá de este árbol caído están las Cumbres del Bosque.',
    'Todavía no se puede pasar. Ve primero al Sendero, por el este.'),
  brocoli: charla('Brócoli Bruno',
    '¿Ves el molino de viento junto al estanque? Muele el grano de toda la aldea.',
    'Dicen que en el colegio de magos enseñan a lanzar agua más lejos. ¡Ojalá abra pronto!'),
  pepino: charla('Pepino Pepe',
    '¡Fresquito como siempre! ¿Has probado a esquivar rodando? Es lo más divertido.',
    'Si un enemigo brilla en rojo, aléjate: va a golpear.'),
  pimentito: charla('Pimientita',
    'Mis primos del bosque escupen fuego... ¡qué vergüenza de familia!',
    'El agua de tu magia los apaga el doble de rápido. ¡Pruébalo!'),
  bokchoy: charla('Bok Choy',
    'Me encanta sentarme a ver pasar el río. Al otro lado hay un bosquecillo muy espeso.',
    'Si cruzas el puente y miras bien entre los árboles... quizá encuentres algo.'),
  zanahorito: charla('Zanahorito',
    '¡Hola! ¿Tú también vas a ser un héroe? ¡Yo de mayor quiero ser héroe!',
    '¿Me enseñas tu espada? ¡Es una hoja de verdad!'),
  coliflor: charla('Coliflor',
    'La fuente del aguacate lleva aquí desde siempre.',
    'Hay un cofre secreto en el Bosque del Eco. Te devolverá las fuerzas.'),
  'maiz-bardo': charla('Maíz el Bardo',
    '♪ Aguacate, aguacate, con su hoja de combate… ♪ ¡Te estoy componiendo una canción!',
    'Cuando venzas al Guardián, cantaré tu historia en todas las plazas.'),
  mago: charla('Mago Barbablanca',
    'Este árbol gigante será algún día el colegio de magos. Aquí aprenderás hechizos nuevos.',
    'Tu magia de hojas busca sola al enemigo de delante. Lánzala y muévete, ¡no te quedes quieto!'),
  'brocoli-caballero': charla('Sir Brócoli',
    '¡Alto! Ah, eres tú, Aguakate. Vigilo la salida al Sendero del Bosque.',
    'Un buen caballero no recibe golpes: los esquiva. Rueda hacia un lado cuando veas el aviso rojo.'),
  tomatera: charla('Tomatera',
    '¡Tomates frescos, del huerto a la cesta! Y no, no son primos de los que embisten.',
    'Los del bosque se marean después de embestir. ¡Ese es el momento de atacar!'),
  'fresa-curandera': charla('Fresa Curandera',
    'Preparo pociones con flores del prado. Pronto podré venderte alguna.',
    'Si te quedas sin corazones, busca el cofre del bosque: te curará del todo.'),
  'ajo-sabio': charla('Ajo el Sabio',
    'Mmm… según mis libros, las runas del templo se apagaron hace cien estaciones.',
    'Activa las dos runas antiguas y la puerta del Guardián se abrirá. Está escrito.'),
  'nabo-carpintero': charla('Nabo Carpintero',
    'Soy el aprendiz del maestro Viruta. Él dice que aún tengo manos de serrín…',
    'El árbol caído del norte cierra el camino. ¡Con esa madera haríamos algo grande!'),
  'calabaza-granjera': charla('Calabaza Granjera',
    'Riego mis calabazas todas las mañanas. ¡Esta va a ser la más grande de la aldea!',
    'Ten cuidado en el huerto: a veces se cuelan tomates salvajes.'),
  'zanahoria-aventurera': charla('Zanahoria Aventurera',
    '¡Yo también voy a explorar el mundo! Primero practico con mi espada de madera.',
    'Al otro lado del puente hay un bosquecillo. Dicen que esconde algo… ¡mira bien entre los árboles!'),
});

/** Lo que dicen los vecinos en cada paso de su encargo. */
export const ENCARGOS_TEXTO = Object.freeze({
  tomates: {
    inicio: '¡Unos tomates salvajes se han colado en mis huertos! ¿Los echas? Son tres.',
    pendiente: 'Siguen ahí, entre las parcelas del sur... ¡Cuidado, embisten!',
    listo: '¡Huertos a salvo! Vuelve con la Jardinera Flor.',
    fin: '¡Mil gracias! Toma, una infusión de hierbas: vida al máximo.',
  },
  cana: {
    inicio: '¡He perdido mi caña de pescar! Creo que en el bosquecillo, al otro lado del río.',
    pendiente: 'Cruza el puente y busca entre los árboles del oeste.',
    listo: '¡La caña del conejo! Llévasela al embarcadero.',
    fin: '¡Mi caña! Toma estas zanahorias mágicas: energía al máximo.',
  },
  ruta: {
    inicio: 'El bosque está revuelto. Sigue la calle del mercado hacia el este, al Sendero.',
    pendiente: 'La salida está al final de la calle del mercado.',
    listo: '',
    fin: '¡Has llegado al Sendero del Bosque! La aventura empieza aquí.',
  },

  // La cadena del mago (2026-11-22). Cada lista va página a página, según el guion.
  sombrero: {
    inicio: [
      '¡Aguakate! Te esperaba. Hace veinte minutos, pero te esperaba.',
      'Sí, sé que quieres ser mago. No, no voy a decirte qué te contestará Mary. Y sí, se te ha caído una hoja.',
      'Pero antes: el viento se llevó mi sombrero. Sin él no pienso con claridad. Bueno, pienso, pero se me enfría la calva.',
      '¿Y un sombrero qué tiene que ver con ser un héroe?',
      'Todo. Y nada. Voló hacia el sur, al campo. Tráelo.',
    ],
    pendiente: 'Mi sombrero voló hacia el sur, al campo. Date prisa, que se me enfría la calva…',
    listo: '¡Había una gallina dentro! El huevo, a la paja… y el sombrero, al Mago.',
    fin: [
      '¡Mi sombrero! Huele a gallina… Toma, mi túnica de cuando era joven. Te queda ancha; ya crecerás.',
      'Soy un aguacate. No crezco: maduro.',
      'La ropa no hace al mago… pero ayuda a que no se rían de ti. Vuelve y te enseño tu primera magia.',
    ],
  },
  chispa: {
    inicio: [
      'El fuego nace de lo que sientes. Cierra los ojos y piensa en lo que más te enciende el corazón.',
      '(Piensa en Mary)… ¿Eso era una chispa? Se ha apagado. Pfff.',
      'Mmm. Prueba con algo que te dé rabia.',
      '…¿El guaperas de la tasca que nunca paga? ¡CUIDADO, MI BARBA! Bien. Gasta ese fuego: hay 3 tomates salvajes junto al puesto de la Tomatera.',
    ],
    pendiente: 'Los tomates siguen junto al puesto de la Tomatera. ¡Con rabia, Aguakate, con rabia!',
    listo: '¡Tomates fuera! La Tomatera dice que eso era canibalismo. Vuelve con el Mago.',
    fin: [
      'Ese fuego ya es tuyo: 🔥 magia de fuego. No la uses para tostar pan… bueno, solo los domingos.',
      'Curioso… el amor apenas te dio una chispa. Ve a ver al Ajo Sabio: sabe cosas del frío.',
    ],
  },
  escarcha: {
    inicio: [
      'Para el hielo hace falta la cabeza fría. Yo la tengo fría desde hace cien años. Y los pies. Y todo.',
      'Tráeme un cristal de escarcha. Brota en la orilla del arroyo del Sendero del Bosque, al sur del puente.',
    ],
    pendiente: 'El cristal brilla en la orilla del arroyo del Sendero, al sur del puente. ¡Que no se derrita!',
    listo: '¡Brrr! Se me ha quedado la mano pegada al cristal…',
    fin: [
      'Aquí tiene, señor Ajo. ¿Me devuelve la mano? Sigue pegada.',
      'Normal. ¿Y ese olor? No es el hielo, soy yo: mi magia natural. Toma: ❄️ la magia de hielo es tuya.',
      '(La voz del Mago suena en tu cabeza) El hielo enseña paciencia. Hay quien espera toda la vida a alguien que nunca llega…',
    ],
  },
  huerto: {
    inicio: [
      '¡Zarzales en mi huerto! Primero las lechugas, luego las zanahorias y ayer… mi sombrero de paja. Ese sombrero tenía nombre.',
      '¿Cómo se llamaba?',
      'Sombrero. ¡Échalos! Son tres y se hacen los matojos.',
    ],
    pendiente: 'Quedan zarzales en el huerto. Se hacen los matojos: ¡no te fíes!',
    listo: '¡Huerto libre de zarzales! Descansa en paz, Sombrero.',
    fin: [
      '¡Gracias! Ahora 🌿 las plantas te obedecen. A mí no me obedecen ni las patatas.',
      '(La voz del Mago suena en tu cabeza) Las raíces atrapan… igual que algunas promesas.',
    ],
  },
  tormenta: {
    inicio: [
      'En el alto del Sendero, al norte del arroyo, caen rayos. Dicen que si llegas arriba, uno te elige.',
      '¿Y si me elige mal?',
      'Entonces será una historia muy corta. ¡Suerte!',
    ],
    pendiente: 'El alto está al norte del Sendero, junto al arroyo. Donde caen los rayos.',
    listo: '¡ZAS! ¡Me ha elegido un rayo! Tengo las hojas de punta…',
    fin: [
      '¡Casi me haces tostada con aguacate!',
      'Tostado por fuera, cremoso por dentro. Te queda bien. Y mira tus manos: ⚡ ¡el rayo se ha quedado contigo!',
      '(La voz del Mago suena en tu cabeza) El rayo cae donde quiere, no donde lo esperas. Como la verdad. Ven: queda la última prueba.',
    ],
  },
  circulo: {
    inicio: [
      'Última prueba: vence al gólem del Sendero del Bosque. Lo invoqué yo hace treinta años… y no sé devolverlo.',
      '¿Me mandas a arreglar un error tuyo?',
      'Te mando a ser un héroe. Y de paso, sí. Está al norte del Sendero, cerca de la salida al bosque.',
    ],
    pendiente: 'El gólem sigue al norte del Sendero. Pega fuerte: ¡usa todo lo que te he enseñado!',
    listo: '¡El gólem ha caído! El Mago me debe una… muy grande.',
    fin: [
      'Lo has hecho. 🌀 La invocación es tuya: abre un portal y que tus enemigos caigan dentro. Ya eres mago, Aguakate.',
      'Maestro… ¿cree que Mary me dirá que sí?',
      '(Una pausa muy larga)… Coge una capa. En los portales hace frío.',
    ],
  },
});

/** Cuando Aguakate habla en una charla. */
export const NOMBRE_AGUAKATE = 'Aguakate';

const NOMBRE_MAGIA = Object.freeze({ fuego: '🔥 Fuego', hielo: '❄️ Hielo', enredadera: '🌿 Enredadera', rayo: '⚡ Rayo', invocacion: '🌀 Invocación' });

/** El texto de un paso de encargo: una línea o, si tiene varias páginas, la de esa página. */
function lineaEncargo(id, paso, pagina = 0) {
  const texto = ENCARGOS_TEXTO[id]?.[paso];
  return (Array.isArray(texto) ? texto[pagina] : texto) || '...';
}

/** Dibujos de las losas de los acertijos y de sus pistas. */
export const SIMBOLOS = Object.freeze({ gota: '💧', brote: '🌱', olas: '🌊', hoja: '🍃' });

export const FRASES = Object.freeze({
  [EVENTO.SIN_ENERGIA]: () => frase('¡Sin energía! Espera un momento.', 1.1),
  [EVENTO.RUNA]: ev => frase(`¡Runa ${ev.indice + 1} activada!`, 2),
  [EVENTO.PUERTA_ABIERTA]: () => frase('¡La puerta se ha abierto! Busca al guardián.', 3),
  [EVENTO.PUERTA_CERRADA]: () => frase('La puerta necesita dos runas encendidas.', 2),
  [EVENTO.PISTA_USAR]: () => frase('Busca las losas brillantes y pulsa E / Usar.', 2),
  [EVENTO.PISTA_RUNA]: () => frase('¡Una runa! Pulsa E o ✋ para activarla.', 0.35),
  [EVENTO.CURACION]: () => frase('¡Qué bonito eras... perdona! 😅', 2.2),
  [EVENTO.JUGADOR_HERIDO]: () => frase('¡Ay! ¡Eso ha dolido!', 1.2),
  [EVENTO.COFRE]: () => frase('¡Cofre secreto! Vida y magia restauradas. ✨', 3),
  [EVENTO.FASE_JEFE]: () => frase('¡El guardián ha despertado! Ahora es más rápido.', 2.4),
  [EVENTO.EMERGE]: () => frase('¡Ese arbusto estaba vivo!', 1.8),
  [EVENTO.RALENTIZADO]: () => frase('¡Puaj, esporas! Me pesan las hojas...', 1.8),
  [EVENTO.REBOTE]: () => frase('¡No le hago nada! Espera el momento justo.', 1.6),
  [EVENTO.PILARES]: () => frase('¡Cuidado con el suelo!', 1.4),
  [EVENTO.REFUERZOS]: () => frase('¡Llama a sus esbirros! Última fase.', 2.4),
  [EVENTO.CAMBIO_ZONA]: ev => frase(`— ${ev.nombre} —`, 2.2),
  [EVENTO.SIN_LLAVE]: ev => frase(ev.grande ? 'Una cerradura enorme. Necesitas la llave grande.' : 'Está cerrada con llave. Busca una llave pequeña.', 2.4),
  [EVENTO.SECUENCIA]: ev => frase(ev.paso === 'bien' ? '¡Acertijo resuelto!' : 'Ese orden no era... Las losas se apagan.', 2.2),
  [EVENTO.TABLILLA]: ev => frase('La piedra dice: ' + ev.simbolos.map(s => SIMBOLOS[s] ?? s).join(' → '), 4),
  [EVENTO.APARECE]: () => frase('¡Ha aparecido un cofre!', 2),
  [EVENTO.HUNDIDO]: () => frase('¡Plaf! El bloque hace de puente.', 2),
  [EVENTO.AGARRE]: ev => (ev.agarrado ? frase('¡Agarrado! Muévete para empujar o tirar. ✋ lo suelta.', 2.4) : null),
  [EVENTO.TRAMPA]: ev => frase(ev.paso === 'cierra' ? '¡Una trampa! Vence a todos para salir.' : '¡Trampa superada!', 2.4),
  [EVENTO.PREMIO]: ev => (ev.premio === 'llave' ? frase('¡Una llave pequeña! Abre una cerradura.', 2.6)
    : ev.premio === 'llaveGrande' ? frase('¡LA LLAVE GRANDE! Abre la puerta del jefe.', 3)
    : ev.premio === 'corazon' && ev.cantidad > 1 ? frase('¡Sala superada! Aguakate recupera toda la vida.', 3) : null),
  // Las charlas con vecinos van al cuadro de diálogo (textoCharla); aquí solo los avisos sueltos.
  [EVENTO.ENCARGO]: ev => (ev.charla ? null : frase(lineaEncargo(ev.id, ev.paso), 3.2)),
  [EVENTO.NUEVA_MAGIA]: ev => (ev.magia ? frase(`¡Nueva magia: ${NOMBRE_MAGIA[ev.magia] ?? ev.magia}!`, 3)
    : frase('¡Soy mago! Bueno… un aguacate con túnica. 🎩', 3)),
});

/** Lo que se ve en el cuadro de diálogo para un evento de charla: { nombre, texto }. */
export function textoCharla(evento) {
  const habla = evento.habla ?? evento.vecino;
  const d = DIALOGOS[evento.vecino];
  const nombre = habla === 'aguakate' ? NOMBRE_AGUAKATE : DIALOGOS[habla]?.nombre ?? '';
  if (evento.tipo === EVENTO.ENCARGO) return { nombre, texto: lineaEncargo(evento.id, evento.paso, evento.pagina) };
  return { nombre, texto: d ? d.lineas[evento.linea % d.lineas.length] : '...' };
}

export const MODALES = Object.freeze({
  [EVENTO.VICTORIA]: {
    titulo: '¡Victoria! 🏆',
    mensaje: 'Has derrotado al Guardián del Eco. Ya tenemos una prueba real del combate, la exploración, el puzle y una meta final. El siguiente paso sería mejorar lo que resulte divertido en las pruebas.',
    boton: 'Volver a jugar',
  },
  [EVENTO.JUGADOR_DERROTADO]: {
    titulo: 'Has caído 🌱',
    mensaje: 'Este bosque no perdona los errores. Observa los ataques, esquiva los golpes y alterna espada y magia.',
    boton: 'Reintentar',
  },
});

export const MISION = Object.freeze({
  encargos: Object.freeze({
    tomates: { activo: 'Encargo: echa a los 3 tomates de los huertos del sur.', listo: 'Encargo: vuelve con la Jardinera Flor.' },
    cana: { activo: 'Encargo: busca la caña del conejo en el bosquecillo del oeste.', listo: 'Encargo: lleva la caña al Conejo Saltarín.' },
    ruta: { activo: 'Encargo: sigue la calle del mercado hacia el este, al Sendero del Bosque.', listo: '' },
    sombrero: { activo: 'Misión del Mago: busca su sombrero en el campo, al sur del colegio.', listo: 'Misión del Mago: lleva el sombrero al Mago Barbablanca.' },
    chispa: { activo: 'Misión del Mago: echa a los 3 tomates del puesto de la Tomatera.', listo: 'Misión del Mago: vuelve con el Mago. ¡Tu primera magia te espera!' },
    escarcha: { activo: 'Misión: trae el cristal de escarcha del arroyo del Sendero, al sur del puente.', listo: 'Misión: lleva el cristal al Ajo Sabio.' },
    huerto: { activo: 'Misión: echa a los 3 zarzales del huerto del Hortelano.', listo: 'Misión: vuelve con Rabanito el Hortelano.' },
    tormenta: { activo: 'Misión: sube al alto del Sendero, al norte del arroyo, donde caen los rayos.', listo: 'Misión: vuelve con la Exploradora Brisa.' },
    circulo: { activo: 'Misión: vence al gólem del norte del Sendero.', listo: 'Misión: vuelve con el Mago. ¡La última magia te espera!' },
  }),
  zonas: Object.freeze({
    aldea: 'Habla con los vecinos. El Mago Barbablanca te espera en su árbol gigante: ¿quieres ser mago?',
    sendero: 'Cruza el Sendero del Bosque hacia el este. Las runas antiguas te esperan.',
    ring: 'RING DE ANIMACIÓN: pelea con ellos, mira cómo se mueven y atacan. Al vencerlos, vuelven a salir. R reinicia.',
    pruebas: 'SALA DE MECANISMOS: empuja el bloque, pisa losas, mueve la palanca, sal de la trampa y abre la cerradura. ✋ junto al bloque lo agarra para empujar o tirar; ✋ otra vez lo suelta. R reinicia.',
    templo: 'TEMPLO DE LA RAÍZ: resuelve cada sala para abrir la siguiente. R reinicia.',
  }),
  runas: (encendidas, total) => `Activa las runas antiguas (${encendidas}/${total}). Acércate y usa E / ✋.`,
  jefe: 'Cruza la puerta y derrota al Guardián del Eco.',
  fin: '¡Bosque liberado!',
});

export const CONSEJOS = Object.freeze({
  inicio: '🌿 Explora • 🗡 Aprende patrones • 🧩 Descubre secretos',
  cofre: '✦ Secreto encontrado • Sigue hacia el templo',
  bolsa: (llaves, monedas, grande) => `${grande ? '🔑 Llave grande • ' : ''}🗝 ${llaves} llave${llaves === 1 ? '' : 's'} • ● ${monedas} moneda${monedas === 1 ? '' : 's'}`,
});

/** Botones de acción: icono y nombre (el mago cambia la espada por el bastón y elige magia). */
export const BOTONES = Object.freeze({
  espada: Object.freeze({ icono: '⚔', nombre: 'Espada' }),
  baston: Object.freeze({ icono: '🪄', nombre: 'Bastón' }),
  magia: Object.freeze({ icono: '✦', nombre: 'Magia' }),
  fuego: Object.freeze({ icono: '🔥', nombre: 'Fuego' }),
  hielo: Object.freeze({ icono: '❄️', nombre: 'Hielo' }),
  enredadera: Object.freeze({ icono: '🌿', nombre: 'Enredadera' }),
  rayo: Object.freeze({ icono: '⚡', nombre: 'Rayo' }),
  invocacion: Object.freeze({ icono: '🌀', nombre: 'Invocar' }),
});
