/**
 * @typedef {Object} Gasto
 * @property {number} id
 * @property {string} fecha  'AAAA-MM-DD'
 * @property {string} categoria  clave de CATEGORIAS_GASTO
 * @property {number} monto
 * @property {string} descripcion
 * @property {string|null} comprobanteNombre  solo el nombre del archivo: todavia no se sube nada
 * @property {number|null} usuarioId
 * @property {boolean} eliminado  borrado logico
 */

// Arma un Gasto a partir de datos crudos (gastos.json o backend).
export function construirGasto (d) {
    return {
        id: d.id,
        fecha: d.fecha ?? '',
        categoria: d.categoria ?? 'otros',
        monto: Number(d.monto ?? 0),
        descripcion: d.descripcion ?? '',
        comprobanteNombre: d.comprobanteNombre ?? null,
        usuarioId: d.usuarioId ?? null,
        eliminado: d.eliminado === true,
    };
}
