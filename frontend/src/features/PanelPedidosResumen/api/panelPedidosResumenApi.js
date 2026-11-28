import { repoPedidos } from '../../../shared/api/repositorios';

// Devuelve los primeros `max` pedidos que todavia no salieron (pendiente, recibido o en preparacion).
// Lee los pedidos guardados (repositorio): cuando exista el backend solo cambia el repositorio.
const SIN_ENVIAR = ['pendiente', 'recibido', 'en_preparacion'];

export async function obtenerPedidosPanel(max = 5) {
    const pedidos = await repoPedidos.listar();

    return pedidos.filter(x => SIN_ENVIAR.includes(x.estado)).slice(0, max);
}
