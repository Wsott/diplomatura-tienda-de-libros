// Libros con stock bajo: queda algo (no es 0, eso es "sin stock") pero menos que el minimo.
// Van primero los que tienen menos unidades. Devuelve como maximo `max` libros.
export async function stockBajoApi (max = 5) {
    const respuesta = await fetch('/json/libros.json');
    if (!respuesta.ok) throw new Error('No se pudieron cargar los datos de stock');
    const libros = await respuesta.json();

    return libros
        .filter(l => l.stock.actual !== 0 && l.stock.actual < l.stock.minimo)
        .sort((a, b) => a.stock.actual - b.stock.actual)
        .slice(0, max);
}
