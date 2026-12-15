import { obtenerLibrosConStock } from '../../../shared/api/librosConStock';

// Libros con stock bajo: queda algo (no es 0, eso es "sin stock") pero menos que el minimo.
// Van primero los que tienen menos unidades. Devuelve como maximo `max` libros.
// Usa el stock "real": libros.json con los movimientos registrados en la app ya aplicados.
export async function stockBajoApi (max = 5) {
    const libros = await obtenerLibrosConStock();

    return libros
        .filter(l => l.stock.actual !== 0 && l.stock.actual < l.stock.minimo)
        .sort((a, b) => a.stock.actual - b.stock.actual)
        .slice(0, max);
}
