// Roles internos. La clave es la misma que usa public/json/roles.json.
// - texto: nombre completo (badge y opciones).
// - corto: nombre para el encabezado de la tabla de permisos.
// - tipoBadge: tipo de Badge con el que se pinta (ver Badge.module.css).
export const ROLES = {
    ventas:   { texto: 'Ventas',             corto: 'Ventas',   tipoBadge: 'no-important' },
    deposito: { texto: 'Depósito',           corto: 'Depósito', tipoBadge: 'no-important' },
    atencion: { texto: 'Atención al cliente', corto: 'Atención', tipoBadge: 'no-important' },
    admin:    { texto: 'Administrador',      corto: 'Admin',    tipoBadge: 'info' },
};

// Devuelve la clave de un rol a partir de su texto visible (ej. 'Depósito' -> 'deposito').
// Si el texto no corresponde a ningun rol (ej. 'Todos') devuelve undefined.
export function claveDeRol (texto) {
    return Object.keys(ROLES).find(clave => ROLES[clave].texto === texto);
}

// Permisos que aparecen en la tabla "Permisos por rol", en este orden.
// La clave es la de `permisos` en roles.json y el valor, el texto que se ve.
export const ETIQUETAS_PERMISOS = {
    'catalogo.gestionar': 'Alta, baja y modificación del catálogo',
    'stock.movimientos':  'Movimientos de stock',
    'deposito.consultar': 'Consulta de depósito y alertas',
    'pedidos.atender':    'Atender pedidos, reclamos y devoluciones',
    'reportes.ventas':    'Reportes de ventas',
    'gastos':             'Gastos',
    'usuarios.roles':     'Usuarios y roles',
    'promociones':        'Promociones y descuentos',
};

// Estados de un usuario: texto y tipo de Badge. La clave es 'activo' o 'inactivo'.
export const ESTADOS_USUARIO = {
    activo:   { texto: 'Activo',   tipoBadge: 'okay' },
    inactivo: { texto: 'Inactivo', tipoBadge: 'error' },
};

// Devuelve la clave de un estado a partir de su texto ('Activo' -> 'activo'), o undefined si no corresponde (ej. 'Todos').
export function claveDeEstadoUsuario (texto) {
    return Object.keys(ESTADOS_USUARIO).find(clave => ESTADOS_USUARIO[clave].texto === texto);
}
