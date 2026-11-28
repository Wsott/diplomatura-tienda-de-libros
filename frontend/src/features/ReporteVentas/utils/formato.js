// Monto en pesos con puntos de miles: 1406600 -> '$ 1.406.600'. Si tiene centavos siempre muestra 2: 1500.5 -> '$ 1.500,50'
export const formatoPesos = (monto) => {
    const decimales = Number.isInteger(monto) ? 0 : 2;
    return `$ ${monto.toLocaleString('es-AR', { minimumFractionDigits: decimales, maximumFractionDigits: decimales })}`;
};
