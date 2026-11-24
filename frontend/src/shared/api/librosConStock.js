import { leerMovimientosLocales } from './movimientosLocal';

// Libros con su stock "real".
// public/json/libros.json guarda el stock de partida. A eso se le suman los movimientos registrados desde la
// aplicacion (ver movimientosLocal.js): un ingreso suma y un egreso resta.
// Los movimientos de public/json/movimientosStock.json son historicos y ya estan incluidos en libros.json:
// no se vuelven a aplicar.
// Devuelve la misma lista que libros.json, pero con `stock.actual` ya ajustado (nunca menor a 0).
// Con un backend, este fetch devolveria el stock ya calculado y desaparecerian los ajustes.
export async function obtenerLibrosConStock () {
    const respuesta = await fetch('/json/libros.json');
    if (!respuesta.ok) throw new Error('No se pudieron cargar los libros');
    const libros = await respuesta.json();

    // Cuanto cambio el stock de cada libro: { idDelLibro: cantidad }
    const cambios = {};
    for (const mov of leerMovimientosLocales()) {
        if (!Number.isFinite(mov.cantidad)) continue; // ignora movimientos mal guardados
        const signo = mov.tipo === 'ingreso' ? 1 : -1;
        cambios[mov.libroId] = (cambios[mov.libroId] ?? 0) + signo * mov.cantidad;
    }

    return libros.map(libro => ({
        ...libro,
        stock: { ...libro.stock, actual: Math.max(0, libro.stock.actual + (cambios[libro.id] ?? 0)) },
    }));
}
