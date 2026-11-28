/**
 * @typedef {Object} Pedido
 * @property {number} id
 * @property {number|null} usuarioId
 * @property {{nombre:string, apellido:string, email:string, telefono:string}} contacto
 * @property {{libroId:number, titulo:string, autor:string, portadaUrl:string, cantidad:number, precioUnitario:number}[]} items
 * @property {{tipo:'retiro'|'domicilio', direccion:Object|null}} entrega
 * @property {{metodo:string, estado:string}} pago
 * @property {Object} resumen  subtotales, envio y total
 * @property {string|null} codigoDescuento
 * @property {string} estado
 * @property {{estado:string, fecha:string, usuarioId:number|null, nota?:string}[]} historialEstados
 * @property {{empresa:string, codigoSeguimiento:string, fechaEstimada:string|null}|null} envio  datos del envio a domicilio
 * @property {{id:number, tipo:string, texto:string, fecha:string, usuarioId:number}[]} mensajes  mensajes dejados para el cliente
 * @property {boolean} stockReservado  true cuando ya se descontaron del stock los libros del pedido
 * @property {string} fecha
 * @property {string} ultimaActualizacion
 * @property {boolean} eliminado  borrado logico
 */

// Arma un Pedido a partir de datos crudos (pedidos.json o backend).
// El nombre completo del cliente no se guarda: se calcula al mostrar.
export function construirPedido (d) {
    return {
        id: d.id,
        usuarioId: d.usuarioId ?? null,
        contacto: d.contacto,
        items: d.items ?? [],
        entrega: d.entrega,
        pago: d.pago,
        resumen: d.resumen,
        codigoDescuento: d.codigoDescuento ?? null,
        estado: d.estado,
        historialEstados: d.historialEstados ?? [],
        envio: d.envio ?? null,
        mensajes: d.mensajes ?? [],
        stockReservado: Boolean(d.stockReservado),
        fecha: d.fecha,
        ultimaActualizacion: d.ultimaActualizacion ?? d.fecha,
        eliminado: d.eliminado === true,
    };
}
