import { BASE_URL } from '../../../config/api';

// Pedidos de datos (GET) que necesita el inicio del panel. Cada modulo hace su propio fetch.
// La URL se arma como BASE_URL + recurso (ver src/config/api.js): con una API real solo cambia BASE_URL.

// GET del recurso indicado ('pedidos', 'libros'...). Lanza un Error con `mensaje` si falla.
async function pedirJson (recurso, mensaje) {
    const respuesta = await fetch(`${BASE_URL}/${recurso}`);
    if (!respuesta.ok) throw new Error(mensaje);
    return respuesta.json();
}

// KPIs del inicio: [{ id, titulo, valor }]. Con backend vendrian ya calculados.
export const pedirKpis = () => pedirJson('kpisInicio', 'No se pudieron cargar los KPIs');

// Ventas diarias: [{ fecha, total }]. Con backend se pediria directamente la semana que se quiere mostrar.
export const pedirVentas = () => pedirJson('ventas', 'No se pudieron cargar las ventas');

// Pedidos vigentes (los eliminados no estan), tal como vienen del recurso.
export async function pedirPedidos () {
    const pedidos = await pedirJson('pedidos', 'No se pudieron cargar los pedidos');
    return pedidos.filter(p => !p.eliminado);
}

// Libros vigentes con su stock real (el stock de cada libro ya incluye los movimientos historicos: hoy no se
// registran movimientos nuevos porque la app es de solo lectura). Con backend vendria el stock ya calculado.
export async function pedirLibros () {
    const libros = await pedirJson('libros', 'No se pudieron cargar los libros');
    return libros.filter(l => !l.eliminado);
}
