export const RUTAS = {
    home: '/',
    catalogo: '/catalogo',
    novedades: '/novedades',
    ofertas: '/ofertas',
    preventa: '/preventa',
    libro: '/libro/:id',
    libroEjemplo: '/libro/1',
    carrito: '/carrito',
    confirmacion: '/compra/confirmacion',
    ingresar: '/ingresar',
    recuperar: '/recuperar-contrasena',
    cuenta: '/mi-cuenta',
    datos: '/mi-cuenta/datos',
    listas: '/mi-cuenta/listas',
    ayuda: '/ayuda',
    contacto: '/contacto',
    panelInicio: '/panel',
    panelStock: '/panel/stock',
    panelDeposito: '/panel/deposito',
    panelPedidos: '/panel/pedidos',
    panelAdminReportes: '/panel/admin/reportes',
    panelAdminGastos: '/panel/admin/gastos',
    panelAdminRoles: '/panel/admin/roles',
    panelAdminPromociones: '/panel/admin/promociones'
}

export const MENU_PANEL = [
    { texto: 'Inicio',             url: RUTAS.panelInicio,          grupo: 'personal' },
    { texto: 'Catálogo y stock',   url: RUTAS.panelStock,           grupo: 'personal' },
    { texto: 'Depósito',           url: RUTAS.panelDeposito,        grupo: 'personal' },
    { texto: 'Pedidos y reclamos', url: RUTAS.panelPedidos,         grupo: 'personal' },
    { texto: 'Reportes de ventas', url: RUTAS.panelAdminReportes,   grupo: 'admin' },
    { texto: 'Gastos',             url: RUTAS.panelAdminGastos,     grupo: 'admin' },
    { texto: 'Usuarios y roles',   url: RUTAS.panelAdminRoles,      grupo: 'admin' },
    { texto: 'Promociones',        url: RUTAS.panelAdminPromociones, grupo: 'admin' },
]

export const MENU_PERSONAL = MENU_PANEL.filter(item => item.grupo === 'personal')
export const MENU_ADMIN = MENU_PANEL.filter(item => item.grupo === 'admin')
export const MENU_PUBLICO = [
    ['Catálogo', RUTAS.catalogo],
    ['Novedades', RUTAS.novedades],
    ['Preventa', RUTAS.preventa],
    ['Ofertas', RUTAS.ofertas],
]
