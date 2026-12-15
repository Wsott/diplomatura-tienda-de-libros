import { ESTADOS, ESTADOS_FINALES, MOTIVOS, RESOLUCIONES, TIPOS } from './catalogos';

// Valida los datos del formulario de una solicitud. Devuelve { campo: 'mensaje' }; si esta vacio, todo esta bien.
// Recibe:
// - datos: { pedidoId, tipo, items: [{ libroId, cantidad }], motivo, mensaje, estado, resolucion }
// - pedido: el pedido elegido (con `items` y `entrega`/`estado`), para comprobar que lo reclamado existe en el pedido.
// La usan la api (para no aceptar datos malos) y el formulario (para mostrar los errores).
export function validarSolicitud (datos, pedido) {
    const errores = {};

    if (!pedido) errores.pedidoId = 'Elegí el pedido';
    else if (pedido.estado !== 'entregado') errores.pedidoId = 'Solo se puede registrar sobre pedidos entregados';

    if (!TIPOS[datos.tipo]) errores.tipo = 'Elegí si es un reclamo o una devolución';

    if (!datos.items?.length) {
        errores.items = 'Elegí al menos un producto';
    } else if (pedido) {
        for (const item of datos.items) {
            const delPedido = pedido.items.find(i => i.libroId === item.libroId);
            if (!delPedido) errores.items = 'Hay un producto que no pertenece al pedido';
            else if (!Number.isInteger(item.cantidad) || item.cantidad < 1 || item.cantidad > delPedido.cantidad) {
                errores.items = `La cantidad de «${delPedido.titulo}» debe estar entre 1 y ${delPedido.cantidad}`;
            }
        }
    }

    if (!MOTIVOS[datos.motivo]) errores.motivo = 'Elegí el motivo';

    if (!datos.mensaje?.trim()) errores.mensaje = 'Describí lo que pasó';
    else if (datos.mensaje.trim().length < 10) errores.mensaje = 'La descripción debe tener al menos 10 caracteres';

    if (!ESTADOS[datos.estado]) errores.estado = 'Elegí el estado';

    if (datos.resolucion && !RESOLUCIONES[datos.resolucion]) errores.resolucion = 'La resolución no es válida';
    else if (ESTADOS_FINALES.includes(datos.estado) && !datos.resolucion) errores.resolucion = 'Elegí la resolución para poder resolver o cerrar';

    return errores;
}
