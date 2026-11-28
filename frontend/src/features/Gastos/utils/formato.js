// Monto en pesos con puntos de miles: 1406600 -> '$ 1.406.600'. Si tiene centavos siempre muestra 2: 1500.5 -> '$ 1.500,50'
export const formatoPesos = (monto) => {
    const decimales = Number.isInteger(monto) ? 0 : 2;
    return `$ ${monto.toLocaleString('es-AR', { minimumFractionDigits: decimales, maximumFractionDigits: decimales })}`;
};

// '2026-11-15' -> '15/11/2026' (se arma con texto para que la zona horaria no mueva el dia)
export const formatoFecha = (iso) => iso.split('-').reverse().join('/');

// Hoy como 'AAAA-MM-DD' en hora local
export const hoyISO = () => new Date().toLocaleDateString('sv-SE');
