import { pedirGastos } from './recursos';
import { claveDeCategoria } from '../utils/categorias';
import { validarGasto } from '../utils/validarGasto';
import { paginar } from '../../../shared/utils/paginar';

// Opcion "sin filtro" del select de categoria. El componente y la api comparten este valor.
export const TODAS_CATEGORIAS_GASTO = 'Todas';

// Cantidad de gastos por pagina
export const POR_PAGINA = 5;

// Todos los gastos vigentes (los eliminados no estan). Los trae recursos.js con su propio fetch.
const pedirTodosLosGastos = pedirGastos;

// Mientras no exista la API solo se puede leer (GET): guardar cambios todavia no esta disponible.
// Cuando haya API, las funciones de escritura de este archivo pasan a hacer POST / PUT / DELETE sobre BASE_URL + '/gastos'
// (el usuario de los gastos nuevos hoy no hay login: seria el usuario 1 de los datos de ejemplo).
const soloLectura = () => new Error('Por ahora la aplicación es de solo lectura: no se pueden guardar cambios.');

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

    return paginar(lista, pagina, porPagina);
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

// Registra un gasto nuevo. Recibe { fecha, categoria, monto, descripcion, comprobanteNombre }.
// - Si los datos no son validos lanza un Error con `errores` y no guarda nada.
// - Si todo esta bien, hoy lanza un Error de solo lectura (a futuro: POST).
export async function crearGasto (datos) {
    validarODetener(datos);
    throw soloLectura();
}

// Guarda los cambios de un gasto. Recibe su `id` y los datos del formulario (los mismos que crearGasto).
// Lanza un Error si no existe o si los datos no son validos (con `errores`).
// Si todo esta bien, hoy lanza un Error de solo lectura (a futuro: PUT).
export async function actualizarGasto (id, datos) {
    if (!(await obtenerGasto(id))) throw new Error('El gasto no existe');
    validarODetener(datos);
    throw soloLectura();
}

// Elimina un gasto. Lanza un Error si no existe; si existe, hoy lanza un Error de solo lectura (a futuro: DELETE).
export async function eliminarGasto (id) {
    if (!(await obtenerGasto(id))) throw new Error('El gasto no existe');
    throw soloLectura();
}
