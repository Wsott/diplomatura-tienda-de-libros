// Formatos de numeros y fechas para mostrar. Son genericos: no saben de libros ni de pedidos.

// Monto en pesos con puntos de miles: 1406600 -> '$ 1.406.600'. Si tiene centavos siempre muestra 2: 1500.5 -> '$ 1.500,50'
export const formatoPesos = (monto) => {
    const decimales = Number.isInteger(monto) ? 0 : 2;
    return `$ ${monto.toLocaleString('es-AR', { minimumFractionDigits: decimales, maximumFractionDigits: decimales })}`;
};

// Solo la fecha, a partir de un texto ISO. Acepta las dos formas que hay en los datos:
// - '2026-11-15' (solo dia) -> '15/11/2026'. Se arma con texto para que la zona horaria no mueva el dia.
// - '2026-10-13T12:00:00Z' (con hora) -> '13/10/2026' (en la hora local del navegador).
// Si no hay fecha devuelve ''.
export const formatoFecha = (iso) => {
    if (!iso) return '';
    if (/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso.split('-').reverse().join('/');
    return new Date(iso).toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', year: 'numeric' });
};

// Fecha con hora a partir de un texto ISO: '2026-10-13T12:00:00Z' -> '13/10/2026 09:00' (hora local del navegador)
export const formatoFechaHora = (iso) => {
    if (!iso) return '';
    return new Date(iso).toLocaleString('es-AR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false });
};

// Hoy como 'AAAA-MM-DD' en hora local
export const hoyISO = () => new Date().toLocaleDateString('sv-SE');

// Manana como 'AAAA-MM-DD' en hora local (por ejemplo, la primera fecha de salida posible de una preventa)
export const mananaISO = () => {
    const manana = new Date();
    manana.setDate(manana.getDate() + 1);
    return manana.toLocaleDateString('sv-SE');
};
