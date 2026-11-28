/**
 * @typedef {Object} MovimientoStock
 * @property {number} id
 * @property {number} libroId
 * @property {'ingreso'|'egreso'} tipo
 * @property {number} cantidad
 * @property {string} motivo
 * @property {string} observaciones
 * @property {number|null} usuarioId
 * @property {string} fecha
 * @property {boolean} historico  true si viene del json: ya esta incluido en el stock de libros.json y no se vuelve a sumar
 * @property {boolean} eliminado  borrado logico
 */

// Arma un movimiento de stock a partir de datos crudos.
// `historico` es false para los que se registran desde la app: esos si ajustan el stock.
export function construirMovimiento (d) {
    return {
        id: d.id,
        libroId: d.libroId,
        tipo: d.tipo,
        cantidad: Number(d.cantidad),
        motivo: d.motivo ?? '',
        observaciones: d.observaciones ?? '',
        usuarioId: d.usuarioId ?? null,
        fecha: d.fecha ?? new Date().toISOString(),
        historico: d.historico === true,
        eliminado: d.eliminado === true,
    };
}
