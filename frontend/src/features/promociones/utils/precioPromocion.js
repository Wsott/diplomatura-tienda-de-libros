// Precio de un libro con la promocion aplicada.
// Recibe el precio original, el tipo ('porcentaje' | 'monto_fijo') y el valor (15 = 15%, o 2000 = $2.000).
// Devuelve el precio final redondeado, nunca menor a 0. Si el valor no es un numero valido, devuelve el precio original.
export function calcularPrecioFinal (precio, tipo, valor) {
    const descuento = Number(valor);
    if (!Number.isFinite(descuento) || descuento <= 0) return precio;
    const final = tipo === 'porcentaje' ? precio * (1 - Math.min(descuento, 100) / 100) : precio - descuento;
    return Math.max(0, Math.round(final));
}

// Texto corto del descuento para la insignia: '-15%' o '-$2.000'.
// Si el valor no es valido muestra '-[X]%' / '-$[X]', como en el wireframe.
export function textoDescuento (tipo, valor) {
    const descuento = Number(valor);
    const valido = Number.isFinite(descuento) && descuento > 0;
    if (tipo === 'porcentaje') return `-${valido ? descuento : '[X]'}%`;
    return `-$${valido ? descuento.toLocaleString('es-AR') : '[X]'}`;
}
