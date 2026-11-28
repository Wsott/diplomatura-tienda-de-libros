/**
 * @typedef {Object} Usuario
 * @property {number} id
 * @property {string} username
 * @property {string} nombre
 * @property {string} apellido
 * @property {string} dni
 * @property {string} email
 * @property {string} telefono
 * @property {string} password  solo es una maqueta: el backend la guardara con hash
 * @property {string[]} roles  claves de rol ('admin', 'ventas', 'cliente'...)
 * @property {boolean} activo
 * @property {boolean} aceptoTerminos
 * @property {string} fechaAlta
 * @property {boolean} eliminado  borrado logico
 */

// Arma un Usuario a partir de datos crudos (usuarios.json o backend).
// El json trae un solo `rol` y no tiene usuario ni DNI: se arma la lista `roles` y el usuario sale del email.
export function construirUsuario (d) {
    return {
        id: d.id,
        username: d.username ?? (d.email ?? '').split('@')[0],
        nombre: d.nombre ?? '',
        apellido: d.apellido ?? '',
        dni: d.dni ?? '',
        email: d.email ?? '',
        telefono: d.telefono ?? '',
        password: d.password ?? '',
        roles: d.roles ?? (d.rol ? [d.rol] : []),
        activo: d.activo !== false,
        aceptoTerminos: d.aceptoTerminos ?? true,
        fechaAlta: d.fechaAlta ?? new Date().toISOString(),
        eliminado: d.eliminado === true,
    };
}
