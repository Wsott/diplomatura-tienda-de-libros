/**
 * @typedef {Object} Rol
 * @property {number} id
 * @property {string} rol  clave ('ventas', 'deposito'...)
 * @property {Object<string, boolean>} permisos  { 'clave.permiso': true | false }
 * @property {boolean} eliminado  borrado logico
 */

// Arma un Rol con sus permisos a partir de datos crudos (roles.json o backend).
export function construirRol (d) {
    return { id: d.id, rol: d.rol, permisos: d.permisos ?? {}, eliminado: d.eliminado === true };
}
