// Hoy lee un JSON de /public; cuando exista el backend solo hay que cambiar la URL de esta funcion.
// Devuelve los primeros `max` pedidos que todavia no salieron (pendiente, recibido o en preparacion).
const SIN_ENVIAR = ['pendiente', 'recibido', 'en_preparacion'];

export async function obtenerPedidosPanel(max = 5) {
    const respuesta = await fetch('/json/pedidos.json');
    if (!respuesta.ok) throw new Error('No se pudieron cargar los pedidos');

    const pedidos = await respuesta.json();

    return pedidos.filter(x => SIN_ENVIAR.includes(x.estado)).slice(0, max);
}
