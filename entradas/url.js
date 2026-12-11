/*
SUME DOCBLOCK

Nombre: url
Tipo: Entrada

Entradas:
- La dirección de la página (ventana.location.search).

Acciones:
- Lee el parámetro ?zona=<id> para empezar directamente en una zona
  (útil para probar y para diseñar zonas). Ignora valores que no existan.
- Lee ?lento=<factor> para ver el juego a cámara lenta (ajustar animaciones).
- Lee ?ring=<tipo,tipo…> para probar enemigos en el ring de animación.

Salidas:
- zonaPedida(ventana, zonasValidas): id de zona | null.
- velocidadPedida(ventana): factor de velocidad (1 = normal).
- ringPedido(ventana, tiposValidos): lista de tipos para el ring | null.
- editorPedido(ventana): ?editor (Aldea), ?editor=probar, ?editor=mazmorra o
  ?editor=probar-mazmorra | null.
- trajePedido(ventana, trajesValidos, inicial): el traje del héroe: ?traje=mago, ?traje=normal (sin
  traje) o, si no se pide (o no existe), el inicial.
- magiasPedidas(ventana, magiasValidas): ?magias=todas (todas) o
  ?magias=fuego,rayo (esas), para probar sin hacer las misiones del mago | null.
*/

/** Velocidad del juego pedida con ?lento=0.2 (entre 0.05 y 1); 1 si no se pide. */
export function velocidadPedida(ventana) {
  const valor = Number(new URLSearchParams(ventana.location?.search ?? '').get('lento'));
  return Number.isFinite(valor) && valor > 0 ? Math.min(1, Math.max(0.05, valor)) : 1;
}

/** Enemigos pedidos para el ring: ?ring=slimeRojo,slimeAzul (se ignoran los que no existen); null si no hay ring. */
export function ringPedido(ventana, tiposValidos) {
  const valor = new URLSearchParams(ventana.location?.search ?? '').get('ring');
  if (valor === null) return null;
  return valor.split(',').map(t => t.trim()).filter(t => tiposValidos.includes(t));
}

/** Traje del héroe: ?traje=mago, ?traje=normal (null: sin traje) o el inicial si no se pide o no existe. */
export function trajePedido(ventana, trajesValidos, inicial = null) {
  const traje = new URLSearchParams(ventana.location?.search ?? '').get('traje');
  if (traje === 'normal') return null;
  return traje && trajesValidos.includes(traje) ? traje : inicial;
}

/** Magias para probar sin misiones: ?magias=todas o ?magias=fuego,rayo; null si no se piden o ninguna vale. */
export function magiasPedidas(ventana, magiasValidas) {
  const valor = new URLSearchParams(ventana.location?.search ?? '').get('magias');
  if (!valor) return null;
  const magias = valor === 'todas' ? [...magiasValidas] : valor.split(',').map(m => m.trim()).filter(m => magiasValidas.includes(m));
  return magias.length ? magias : null;
}

export function zonaPedida(ventana, zonasValidas) {
  const busqueda = ventana.location?.search ?? '';
  const zona = new URLSearchParams(busqueda).get('zona');
  return zona && zonasValidas.includes(zona) ? zona : null;
}

const MODOS_EDITOR = Object.freeze({ probar: 'probar', mazmorra: 'mazmorra', 'probar-mazmorra': 'probarMazmorra' });

/** Modo aislado de edición o prueba: 'editar' (la Aldea), 'probar', 'mazmorra' o 'probarMazmorra'; null sin ?editor. */
export function editorPedido(ventana) {
  const params = new URLSearchParams(ventana.location?.search ?? '');
  if (!params.has('editor')) return null;
  return MODOS_EDITOR[params.get('editor')] ?? 'editar';
}
