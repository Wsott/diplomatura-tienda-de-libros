/**
 * Reclamo, devolucion o consulta de un cliente sobre un pedido.
 * @typedef {Object} Solicitud
 * @property {number} id
 * @property {string} numero  'S-0001'
 * @property {number} pedidoId
 * @property {number|null} usuarioId
 * @property {'reclamo'|'devolucion'|'consulta'} tipo
 * @property {{libroId:number, cantidad:number}[]} items
 * @property {string} motivo
 * @property {string} mensaje
 * @property {string[]} adjuntos
 * @property {string} estado
 * @property {string|null} resolucion
 * @property {boolean} reingresarAStock
 * @property {boolean} stockReingresado  true cuando ya se registraron los ingresos de stock
 * @property {string} creadaPor  'cliente' | 'personal'
 * @property {{fecha:string, usuarioId:number|null, accion:string, nota:string|null}[]} seguimiento
 * @property {string} fecha
 * @property {boolean} eliminado  borrado logico
 */

// Arma una Solicitud a partir de datos crudos (solicitudes.json o backend).
// Solo deja los datos que se guardan: el cliente, el titulo de cada libro y el nombre de quien hizo cada paso
// se calculan al mostrar (no se guardan, para que no queden viejos).
export function construirSolicitud (d) {
    return {
        id: d.id,
        numero: d.numero ?? '',
        pedidoId: d.pedidoId,
        usuarioId: d.usuarioId ?? null,
        tipo: d.tipo,
        items: (d.items ?? []).map(({ libroId, cantidad }) => ({ libroId, cantidad })),
        motivo: d.motivo ?? '',
        mensaje: d.mensaje ?? '',
        adjuntos: d.adjuntos ?? [],
        estado: d.estado ?? 'abierto',
        resolucion: d.resolucion ?? null,
        reingresarAStock: Boolean(d.reingresarAStock),
        stockReingresado: Boolean(d.stockReingresado),
        creadaPor: d.creadaPor ?? 'personal',
        seguimiento: (d.seguimiento ?? []).map(({ fecha, usuarioId, accion, nota }) => ({ fecha, usuarioId: usuarioId ?? null, accion, nota: nota ?? null })),
        fecha: d.fecha ?? new Date().toISOString(),
        eliminado: d.eliminado === true,
    };
}
