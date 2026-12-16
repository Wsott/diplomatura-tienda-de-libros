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
    pedido: '/mi-cuenta/pedido/:id', // detalle y seguimiento de un pedido
    pedidoEjemplo: '/mi-cuenta/pedido/1',
    solicitud: '/mi-cuenta/pedido/:id/consultar', // consultar o reclamar por un pedido
    solicitudEjemplo: '/mi-cuenta/pedido/1/consultar',
    ayuda: '/ayuda',
    contacto: '/contacto',
    panelInicio: '/panel',
    panelStock: '/panel/stock',
    panelStockNuevo: '/panel/stock/nuevo', // alta de libro
    panelStockEditar: '/panel/stock/editar', // edicion de libro, se usa con el id: /panel/stock/editar/:id
    panelDeposito: '/panel/deposito',
    panelPedidos: '/panel/pedidos',
    panelPedidosContinuar: '/panel/pedidos/continuar', // formulario del pedido, se usa con el id: /panel/pedidos/continuar/:id
    panelSolicitudNueva: '/panel/pedidos/solicitudes/nueva', // alta de reclamo o devolucion; acepta ?tipo=reclamo|devolucion y ?pedido=id
    panelSolicitudEditar: '/panel/pedidos/solicitudes/editar', // gestion, se usa con el id: /panel/pedidos/solicitudes/editar/:id
    panelAdminReportes: '/panel/admin/reportes',
    panelAdminGastos: '/panel/admin/gastos',
    panelAdminRoles: '/panel/admin/roles',
    panelAdminRolesNuevo: '/panel/admin/roles/nuevo', // formulario de alta de usuario
    panelAdminRolesVer: '/panel/admin/roles/ver', // solo lectura, se usa con el id: /panel/admin/roles/ver/:id
    panelAdminRolesEditar: '/panel/admin/roles/editar', // edicion, se usa con el id: /panel/admin/roles/editar/:id
    panelAdminPromociones: '/panel/admin/promociones',
    panelAdminPromocionesNueva: '/panel/admin/promociones/nueva', // formulario de alta
    panelAdminPromocionesEditar: '/panel/admin/promociones/editar' // formulario de edicion, se usa con el id:/panel/admin/promociones/editar/:id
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
