import { guardarGastoCreado, guardarGastoEditado, guardarGastoEliminado, leerGastosCreados, leerGastosEditados, leerGastosEliminados } from '../../../shared/api/gastosLocal';
import { claveDeCategoria } from '../utils/categorias';
import { validarGasto } from '../utils/validarGasto';

// Opcion "sin filtro" del select de categoria. El componente y la api comparten este valor.
export const TODAS_CATEGORIAS_GASTO = 'Todas';

// Cantidad de gastos por pagina
export const POR_PAGINA = 5;

// Usuario que figura en los gastos nuevos. Todavia no hay login: es el de los datos de ejemplo (usuarios.json).
const USUARIO_ID = 1;

// Pide gastos.json. Cuando exista el backend, solo hay que cambiar esta funcion
// (y los filtros pasarian a ser parametros de la url).
async function pedirJson () {
    const respuesta = await fetch('/json/gastos.json');
    if (!respuesta.ok) throw new Error('No se pudieron cargar los gastos');
    return respuesta.json();
}

// Todos los gastos vigentes: los del json y los creados en la app, con las ediciones aplicadas y sin los eliminados.
// Solo se usa adentro de este archivo.
async function pedirTodosLosGastos () {
    const editados = leerGastosEditados();
    const eliminados = leerGastosEliminados();
    return [...await pedirJson(), ...leerGastosCreados()]
        .filter(g => !eliminados.includes(g.id))
        .map(g => editados[g.id] ?? g);
}

// Deja solo los gastos que cumplen los filtros { desde, hasta, categoria } (ver obtenerGastos).
function filtrar (gastos, { desde = '', hasta = '', categoria = TODAS_CATEGORIAS_GASTO }) {
    const clave = claveDeCategoria(categoria);
    return gastos
        .filter(g => !desde || g.fecha >= desde) // las fechas ISO se comparan como texto
        .filter(g => !hasta || g.fecha <= hasta)
        .filter(g => !clave || g.categoria === clave);
}

// Una pagina de gastos, el mas reciente primero.
// Recibe { desde, hasta, categoria, pagina, porPagina }:
// - desde / hasta: 'AAAA-MM-DD', ambos incluidos. Vacio = sin limite.
// - categoria: texto de la categoria ('Alquiler'...), o TODAS_CATEGORIAS_GASTO.
// - pagina: numero de pagina (empieza en 1). Si se pasa del final, se devuelve la ultima.
// Devuelve { filas, total, pagina, totalPaginas }, donde cada fila es
// { id, fecha, categoria, monto, descripcion, comprobanteNombre } y `categoria` es la clave de CATEGORIAS_GASTO.
export async function obtenerGastos ({ pagina = 1, porPagina = POR_PAGINA, ...filtros } = {}) {
    const lista = filtrar(await pedirTodosLosGastos(), filtros)
        .sort((a, b) => b.fecha.localeCompare(a.fecha) || b.id - a.id)
        .map(g => ({ id: g.id, fecha: g.fecha, categoria: g.categoria, monto: g.monto, descripcion: g.descripcion, comprobanteNombre: g.comprobanteNombre ?? null }));

    const total = lista.length;
    const totalPaginas = Math.max(1, Math.ceil(total / porPagina));
    const paginaActual = Math.min(Math.max(1, pagina), totalPaginas);
    const desdeFila = (paginaActual - 1) * porPagina;

    return { filas: lista.slice(desdeFila, desdeFila + porPagina), total, pagina: paginaActual, totalPaginas };
}

// Un gasto por su id (con el mismo formato que las filas de obtenerGastos), o undefined si no existe.
export async function obtenerGasto (id) {
    const g = (await pedirTodosLosGastos()).find(x => x.id === id);
    return g && { id: g.id, fecha: g.fecha, categoria: g.categoria, monto: g.monto, descripcion: g.descripcion, comprobanteNombre: g.comprobanteNombre ?? null };
}

// Resumen de los gastos que cumplen los filtros (los mismos que obtenerGastos, sin pagina).
// Devuelve { total, cantidad, porCategoria }:
// - total: suma de los montos y cantidad: cuantos gastos son.
// - porCategoria: [{ categoria, total }] de mayor a menor, solo con las categorias que tienen gastos.
export async function obtenerResumenGastos (filtros = {}) {
    const lista = filtrar(await pedirTodosLosGastos(), filtros);

    const sumas = {};
    for (const g of lista) sumas[g.categoria] = (sumas[g.categoria] ?? 0) + g.monto;
    const porCategoria = Object.entries(sumas)
        .map(([categoria, total]) => ({ categoria, total: Math.round(total * 100) / 100 }))
        .sort((a, b) => b.total - a.total);

    return {
        total: Math.round(lista.reduce((suma, g) => suma + g.monto, 0) * 100) / 100,
        cantidad: lista.length,
        porCategoria,
    };
}

// Revisa los datos del formulario. Si hay problemas lanza un Error con `errores` ({ campo: mensaje });
// el mensaje del Error es el primero.
function validarODetener (datos) {
    const errores = validarGasto(datos);
    if (Object.keys(errores).length > 0) {
        throw Object.assign(new Error(Object.values(errores)[0]), { errores });
    }
}

// Pasa los datos del formulario a la forma de un gasto guardado (sin id).
// `comprobanteNombre` es solo el nombre del archivo: todavia no se sube nada.
function armarGasto (datos) {
    return {
        fecha: datos.fecha,
        categoria: datos.categoria,
        monto: Number(datos.monto),
        descripcion: datos.descripcion.trim(),
        comprobanteNombre: datos.comprobanteNombre || null,
    };
}

// Registra un gasto nuevo. Recibe { fecha, categoria, monto, descripcion, comprobanteNombre }.
// - Si los datos no son validos lanza un Error con `errores` y no guarda nada.
// - Si todo esta bien lo guarda (con id y usuario) y lo devuelve.
export async function crearGasto (datos) {
    validarODetener(datos);
    const existentes = [...await pedirJson(), ...leerGastosCreados()];
    const gasto = {
        id: Math.max(0, ...existentes.map(g => g.id)) + 1,
        ...armarGasto(datos),
        usuarioId: USUARIO_ID,
    };
    guardarGastoCreado(gasto);
    return gasto;
}

// Guarda los cambios de un gasto. Recibe su `id` y los datos del formulario (los mismos que crearGasto).
// Lanza un Error si no existe o si los datos no son validos (con `errores`). Devuelve el gasto guardado.
export async function actualizarGasto (id, datos) {
    const actual = (await pedirTodosLosGastos()).find(g => g.id === id);
    if (!actual) throw new Error('El gasto no existe');
    validarODetener(datos);
    const gasto = { ...actual, ...armarGasto(datos) };
    guardarGastoEditado(gasto);
    return gasto;
}

// Elimina un gasto. Lanza un Error si no existe.
export async function eliminarGasto (id) {
    if (!(await pedirTodosLosGastos()).some(g => g.id === id)) throw new Error('El gasto no existe');
    guardarGastoEliminado(id);
}
