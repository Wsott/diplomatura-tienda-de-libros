/**
 * @typedef {Object} Promocion
 * @property {number} id
 * @property {string} nombre
 * @property {'porcentaje'|'monto_fijo'} tipo
 * @property {number} valor
 * @property {'categoria'|'libros_seleccionados'|'todo_el_catalogo'} alcance
 * @property {number[]} libroIds
 * @property {number|null} categoriaId
 * @property {string} fechaInicio  'AAAA-MM-DD'
 * @property {string} fechaFin  'AAAA-MM-DD'
 * @property {string|null} codigoCupon
 * @property {string} estado  clave de ESTADOS_PROMOCION
 * @property {boolean} eliminado  borrado logico
 */

// Arma una Promocion a partir de datos crudos (promociones.json o backend).
export function construirPromocion (d) {
    return {
        id: d.id,
        nombre: d.nombre ?? '',
        tipo: d.tipo ?? 'porcentaje',
        valor: Number(d.valor ?? 0),
        alcance: d.alcance ?? 'todo_el_catalogo',
        libroIds: d.libroIds ?? [],
        categoriaId: d.categoriaId ?? null,
        fechaInicio: d.fechaInicio ?? '',
        fechaFin: d.fechaFin ?? '',
        codigoCupon: d.codigoCupon ?? null,
        estado: d.estado ?? 'programada',
        eliminado: d.eliminado === true,
    };
}
