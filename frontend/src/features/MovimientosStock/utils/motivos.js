// Motivos de un movimiento de stock: clave (la que se guarda) -> texto que se ve.
export const MOTIVOS = {
    compra_proveedor:   'Compra a proveedor',
    devolucion_cliente: 'Devolución de cliente',
    venta:              'Venta',
    merma:              'Merma',
    ajuste_inventario:  'Ajuste de inventario',
};

// Motivos que tienen sentido segun el tipo de movimiento. El primero es el que se elige por defecto.
const MOTIVOS_POR_TIPO = {
    ingreso: ['compra_proveedor', 'devolucion_cliente', 'ajuste_inventario'],
    egreso:  ['venta', 'merma', 'ajuste_inventario'],
};

// Lista de motivos para un select: [{ valor, etiqueta }] segun sea 'ingreso' o 'egreso'.
export function motivosPara (tipo) {
    return MOTIVOS_POR_TIPO[tipo].map(clave => ({ valor: clave, etiqueta: MOTIVOS[clave] }));
}

// Textos de cada tipo de movimiento
export const TIPOS = { ingreso: 'Ingreso', egreso: 'Egreso' };
