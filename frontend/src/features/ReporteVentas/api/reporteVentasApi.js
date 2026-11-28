import { obtenerAutores, obtenerCategorias, obtenerLibrosBase } from '../../../shared/api/catalogoLibros';

// Opciones "sin filtro" de los selects. El componente y la api comparten estos valores.
export const TODAS_CATEGORIAS_REPORTE = 'Todas';
export const TODOS_AUTORES_REPORTE = 'Todos';

// Cantidad de libros en la tabla "Libros mas vendidos" y de autores en su grafico
const TOP_LIBROS = 5;
const TOP_AUTORES = 8;

// Pide un json de public/json y lo devuelve ya convertido.
// Cuando exista el backend, estas funciones pasarian a pedir el reporte ya armado (los filtros serian parametros de la url).
async function pedirJson (nombre) {
    const respuesta = await fetch(`/json/${nombre}.json`);
    if (!respuesta.ok) throw new Error(`No se pudo cargar ${nombre}`);
    return respuesta.json();
}

// Redondea a 2 decimales para que las sumas no arrastren errores de punto flotante
const redondear = (numero) => Math.round(numero * 100) / 100;

// Opciones de los filtros Categoria y Autor: 'Todas' / 'Todos' y despues los nombres, en orden alfabetico.
// Devuelve { categorias: ['Todas', 'Autoayuda', ...], autores: ['Todos', 'Brian Kernighan', ...] }.
export async function obtenerOpcionesReporte () {
    const [categorias, autores] = await Promise.all([obtenerCategorias(), obtenerAutores()]);
    const ordenar = (lista) => lista.map(x => x.nombre).sort((a, b) => a.localeCompare(b, 'es'));
    return {
        categorias: [TODAS_CATEGORIAS_REPORTE, ...ordenar(categorias)],
        autores: [TODOS_AUTORES_REPORTE, ...ordenar(autores)],
    };
}

// Reporte de ventas a partir de los pedidos. Recibe { desde, hasta, categoria, autor }:
// - desde / hasta: 'AAAA-MM-DD', ambos incluidos, segun la fecha del pedido. Vacio = sin limite.
// - categoria: nombre de la categoria o TODAS_CATEGORIAS_REPORTE. Solo cuentan los libros de esa categoria.
// - autor: nombre del autor o TODOS_AUTORES_REPORTE. Solo cuentan los libros de ese autor.
// Cuenta como venta todo pedido que ya no esta en estado 'pendiente' (los pendientes todavia no se confirmaron).
// Los importes son cantidad x precio unitario de cada libro (sin envio ni descuentos del pedido).
// Con categoria o autor, un pedido cuenta solo con los libros que coinciden (y no cuenta si no tiene ninguno).
// Devuelve:
//   kpis: { ventas, pedidos, ticketPromedio, librosVendidos }
//   ventasPorDia: [{ fecha, total }]            (solo los dias con ventas, de mas viejo a mas nuevo)
//   ventasPorCategoria: [{ categoria, total }]  (de mayor a menor)
//   ventasPorAutor: [{ autor, total }]          (de mayor a menor, los primeros 8)
//   masVendidos: [{ libroId, titulo, autor, unidades, ingresos }]  (los 5 con mas unidades)
export async function obtenerReporteVentas ({ desde = '', hasta = '', categoria = TODAS_CATEGORIAS_REPORTE, autor = TODOS_AUTORES_REPORTE } = {}) {
    const [pedidos, libros, categorias] = await Promise.all([pedirJson('pedidos'), obtenerLibrosBase(), obtenerCategorias()]);

    // Los items del pedido no traen la categoria: se busca por el libro
    const nombreCategoria = Object.fromEntries(categorias.map(c => [c.id, c.nombre]));
    const categoriaDeLibro = Object.fromEntries(libros.map(l => [l.id, nombreCategoria[l.categoriaId]]));

    let ventas = 0, cantidadPedidos = 0, librosVendidos = 0;
    const porDia = {}, porCategoria = {}, porAutor = {}, porLibro = {};

    for (const pedido of pedidos) {
        const fecha = pedido.fecha.slice(0, 10);
        if (pedido.estado === 'pendiente') continue;
        if (desde && fecha < desde) continue; // las fechas ISO se comparan como texto
        if (hasta && fecha > hasta) continue;

        const items = pedido.items.filter(i =>
            (categoria === TODAS_CATEGORIAS_REPORTE || categoriaDeLibro[i.libroId] === categoria) &&
            (autor === TODOS_AUTORES_REPORTE || i.autor === autor));
        if (items.length === 0) continue;

        cantidadPedidos += 1;
        for (const item of items) {
            const importe = item.cantidad * item.precioUnitario;
            const cat = categoriaDeLibro[item.libroId] ?? 'Sin categoría';
            ventas += importe;
            librosVendidos += item.cantidad;
            porDia[fecha] = (porDia[fecha] ?? 0) + importe;
            porCategoria[cat] = (porCategoria[cat] ?? 0) + importe;
            porAutor[item.autor] = (porAutor[item.autor] ?? 0) + importe;
            const libro = porLibro[item.libroId] ??= { libroId: item.libroId, titulo: item.titulo, autor: item.autor, unidades: 0, ingresos: 0 };
            libro.unidades += item.cantidad;
            libro.ingresos += importe;
        }
    }

    // Pasa { clave: total } a lista y la ordena de mayor a menor
    const ranking = (objeto, nombre) => Object.entries(objeto)
        .map(([clave, total]) => ({ [nombre]: clave, total: redondear(total) }))
        .sort((a, b) => b.total - a.total);

    return {
        kpis: {
            ventas: redondear(ventas),
            pedidos: cantidadPedidos,
            ticketPromedio: cantidadPedidos ? redondear(ventas / cantidadPedidos) : 0,
            librosVendidos,
        },
        ventasPorDia: Object.entries(porDia).map(([fecha, total]) => ({ fecha, total: redondear(total) })).sort((a, b) => a.fecha.localeCompare(b.fecha)),
        ventasPorCategoria: ranking(porCategoria, 'categoria'),
        ventasPorAutor: ranking(porAutor, 'autor').slice(0, TOP_AUTORES),
        masVendidos: Object.values(porLibro)
            .map(l => ({ ...l, ingresos: redondear(l.ingresos) }))
            .sort((a, b) => b.unidades - a.unidades || b.ingresos - a.ingresos)
            .slice(0, TOP_LIBROS),
    };
}
