// Monto en pesos con puntos de miles: 54400 -> '$ 54.400'. Si tiene centavos siempre muestra 2: 1500.5 -> '$ 1.500,50'
export const formatoPesos = (monto) => {
    const decimales = Number.isInteger(monto) ? 0 : 2;
    return `$ ${monto.toLocaleString('es-AR', { minimumFractionDigits: decimales, maximumFractionDigits: decimales })}`;
};

// Fecha con hora a partir de un texto ISO: '2026-10-13T12:00:00Z' -> '13/10/2026 09:00' (hora local del navegador)
export const formatoFechaHora = (iso) => {
    if (!iso) return '';
    return new Date(iso).toLocaleString('es-AR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false });
};

// Solo la fecha: '2026-10-13T12:00:00Z' -> '13/10/2026'
export const formatoFecha = (iso) => {
    if (!iso) return '';
    return new Date(iso).toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', year: 'numeric' });
};

// Direccion de un pedido a domicilio en una sola linea: 'Av. Sarmiento 1234, Resistencia (CP 3500)'
export const formatoDireccion = (direccion) => {
    if (!direccion) return '';
    return `${direccion.calle}, ${direccion.ciudad} (CP ${direccion.codigoPostal})`;
};
