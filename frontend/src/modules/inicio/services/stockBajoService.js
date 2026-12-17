import { pedirLibros } from './recursos';

// Libros con stock bajo: queda algo (no es 0, eso es "sin stock") pero menos que el minimo.
// Van primero los que tienen menos unidades. Devuelve como maximo `max` libros.
// Usa el stock real de cada libro (ver recursos.js).
export async function obtenerStockBajo (max = 5) {
    const libros = await pedirLibros();

    return libros
        .filter(l => l.stock.actual !== 0 && l.stock.actual < l.stock.minimo)
        .sort((a, b) => a.stock.actual - b.stock.actual)
        .slice(0, max);
}
