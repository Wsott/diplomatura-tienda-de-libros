import { obtenerLibrosBase } from './catalogoLibros';
import { repoMovimientos } from './repositorios';

// Libros con su stock "real".
// El stock guardado en cada libro es el de partida. A eso se le suman los movimientos registrados desde la
// aplicacion: un ingreso suma y un egreso resta.
// Los movimientos historicos (`historico: true`, los de movimientosStock.json) ya estan incluidos en ese stock
// de partida: no se vuelven a aplicar.
// Devuelve la misma lista que obtenerLibrosBase, pero con `stock.actual` ya ajustado (nunca menor a 0).
// Con un backend, este metodo devolveria el stock ya calculado y desaparecerian los ajustes.
export async function obtenerLibrosConStock () {
    const [libros, movimientos] = await Promise.all([obtenerLibrosBase(), repoMovimientos.listar()]);

    // Cuanto cambio el stock de cada libro: { idDelLibro: cantidad }
    const cambios = {};
    for (const mov of movimientos) {
        if (mov.historico || !Number.isFinite(mov.cantidad)) continue; // ignora historicos y movimientos mal guardados
        const signo = mov.tipo === 'ingreso' ? 1 : -1;
        cambios[mov.libroId] = (cambios[mov.libroId] ?? 0) + signo * mov.cantidad;
    }

    return libros.map(libro => ({
        ...libro,
        stock: { ...libro.stock, actual: Math.max(0, libro.stock.actual + (cambios[libro.id] ?? 0)) },
    }));
}
