import { pedirPedidos } from './recursos';

// Devuelve los primeros `max` pedidos que todavia no salieron (pendiente, recibido o en preparacion).
// Los pedidos los trae recursos.js con su propio fetch: cuando exista el backend solo cambia BASE_URL.
const SIN_ENVIAR = ['pendiente', 'recibido', 'en_preparacion'];

export async function obtenerPedidosPanel(max = 5) {
    const pedidos = await pedirPedidos();

    return pedidos.filter(x => SIN_ENVIAR.includes(x.estado)).slice(0, max);
}
