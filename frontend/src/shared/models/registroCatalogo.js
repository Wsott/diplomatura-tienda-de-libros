/**
 * Autor, editorial o categoria: un nombre con id. La categoria ademas lleva imagen.
 * @typedef {Object} RegistroCatalogo
 * @property {number} id
 * @property {string} nombre
 * @property {string} [imagenUrl]  solo categorias
 * @property {boolean} eliminado   borrado logico
 */

// Arma un autor o una editorial (id y nombre) a partir de datos crudos.
export function construirRegistro (d) {
    return { id: d.id, nombre: d.nombre ?? '', eliminado: d.eliminado === true };
}

// Arma una categoria (id, nombre e imagen) a partir de datos crudos.
export function construirCategoria (d) {
    return { ...construirRegistro(d), imagenUrl: d.imagenUrl ?? '' };
}
