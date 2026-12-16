// Estados posibles del stock de un libro.
// - texto: lo que se ve en la pantalla (badge y opcion del filtro "Estado").
// - tipoBadge: tipo de Badge con el que se pinta (ver Badge.module.css).
export const ESTADOS_STOCK = {
    normal:     { texto: 'Normal',     tipoBadge: 'no-important' },
    stock_bajo: { texto: 'Stock bajo', tipoBadge: 'warning' },
    sin_stock:  { texto: 'Sin stock',  tipoBadge: 'error' },
};

// Recibe el objeto `stock` de un libro ({ actual, minimo, ubicacion }) y devuelve la clave de su estado:
// - 'sin_stock'  : no queda ninguna unidad.
// - 'stock_bajo' : queda alguna, pero menos que el minimo.
// - 'normal'     : tiene el minimo o mas.
// Es la misma regla que usa el panel de alertas de stock bajo.
export function calcularEstadoStock (stock) {
    if (stock.actual === 0) return 'sin_stock';
    if (stock.actual < stock.minimo) return 'stock_bajo';
    return 'normal';
}

// Devuelve la clave de un estado a partir de su texto visible (ej. 'Stock bajo' -> 'stock_bajo').
// Si el texto no corresponde a ningun estado (ej. 'Todos') devuelve undefined.
export function claveDeEstado (texto) {
    return Object.keys(ESTADOS_STOCK).find(clave => ESTADOS_STOCK[clave].texto === texto);
}
