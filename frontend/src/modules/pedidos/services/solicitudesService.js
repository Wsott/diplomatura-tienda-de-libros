import { pedirLibros, pedirPedidos, pedirSolicitudes, pedirUsuarios } from './recursos';
import { obtenerPedido, obtenerPedidos } from './pedidosService';
import { validarSolicitud } from '../utils/validarSolicitud';
import { normalizar } from '../../../shared/utils/texto';
import { paginar } from '../../../shared/utils/paginar';

// Cantidad de solicitudes por pagina
export const POR_PAGINA = 6;

// Opcion "sin filtro" del select de estado
export const TODOS_LOS_ESTADOS = '';

// Mientras no exista la API solo se puede leer (GET): guardar cambios todavia no esta disponible.
// Cuando haya API, las funciones de escritura de este archivo pasan a hacer POST / PUT sobre BASE_URL + '/solicitudes'
// (y, si la solicitud reingresa productos al stock, un POST sobre BASE_URL + '/movimientosStock' por cada libro).
const soloLectura = () => new Error('Por ahora la aplicación es de solo lectura: no se pueden guardar cambios.');

// Error con el primer mensaje a la vista y el detalle por campo en `errores`
function errorDeValidacion (errores) {
    return Object.assign(new Error(Object.values(errores)[0]), { errores });
}

// Todas las solicitudes de reclamo o devolucion, al dia y listas para mostrar. Solo se usa adentro de este archivo.
// Agrega a cada solicitud guardada: `cliente` (nombre completo, del pedido), `titulo` en cada
// producto y `usuario` (nombre) en cada paso del seguimiento. Las consultas no se incluyen.
async function pedirTodas () {
    const [base, pedidos, libros, usuarios] = await Promise.all([pedirSolicitudes(), pedirPedidos(), pedirLibros(), pedirUsuarios()]);
    const nombreDe = Object.fromEntries(usuarios.map(u => [u.id, `${u.nombre} ${u.apellido}`]));
    const tituloDe = Object.fromEntries(libros.map(l => [l.id, l.titulo]));

    return base
        .filter(s => s.tipo === 'reclamo' || s.tipo === 'devolucion')
        .map(s => {
            const contacto = pedidos.find(p => p.id === s.pedidoId)?.contacto;
            return {
                ...s,
                cliente: contacto ? `${contacto.nombre} ${contacto.apellido}` : 'Cliente desconocido',
                items: s.items.map(i => ({ ...i, titulo: tituloDe[i.libroId] ?? `Libro ${i.libroId}` })),
                seguimiento: s.seguimiento.map(p => ({ ...p, usuario: p.usuarioId ? nombreDe[p.usuarioId] ?? 'Personal' : 'Cliente' })),
            };
        });
}

// Una pagina de solicitudes, la mas reciente primero.
// Recibe { tipo, busqueda, estado, desde, pagina, porPagina }:
// - tipo: 'reclamo' o 'devolucion'. Vacio = ambos.
// - busqueda: parte del numero (S-0001), del N° de pedido o del nombre del cliente. Vacio = todas.
// - estado: clave de estado ('abierto'...) o TODOS_LOS_ESTADOS.
// - desde: 'AAAA-MM-DD'; deja las registradas ese dia o despues.
// - pagina: numero de pagina (empieza en 1). Si se pasa del final, se devuelve la ultima.
// Devuelve { filas, total, pagina, totalPaginas }.
export async function obtenerSolicitudes ({ tipo = '', busqueda = '', estado = TODOS_LOS_ESTADOS, desde = '', pagina = 1, porPagina = POR_PAGINA } = {}) {
    const texto = normalizar(busqueda.trim());
    const lista = (await pedirTodas())
        .filter(s => !tipo || s.tipo === tipo)
        .filter(s => !estado || s.estado === estado)
        .filter(s => !desde || s.fecha.slice(0, 10) >= desde) // las fechas ISO se comparan como texto
        .filter(s => !texto || normalizar(`${s.numero} ${s.pedidoId} ${s.cliente}`).includes(texto))
        .sort((a, b) => b.fecha.localeCompare(a.fecha) || b.id - a.id);

    return paginar(lista, pagina, porPagina);
}

// Una solicitud por su id (con el formato de obtenerSolicitudes), o undefined si no existe.
export async function obtenerSolicitud (id) {
    return (await pedirTodas()).find(s => s.id === id);
}

// Busca pedidos entregados para registrar una solicitud. Recibe parte del N° de pedido o del cliente.
// Devuelve hasta 5 pedidos (ver obtenerPedidos), el mas reciente primero.
export async function buscarPedidosEntregados (busqueda) {
    const { filas } = await obtenerPedidos({ busqueda, estado: 'entregado', porPagina: 5 });
    return filas;
}

// Un pedido por su id, para precargar el formulario (ver obtenerPedido de Pedidos)
export const obtenerPedidoParaSolicitud = obtenerPedido;

// Registra una solicitud nueva. Recibe
// { pedidoId, tipo, items: [{ libroId, cantidad }], motivo, mensaje, adjuntos, estado, resolucion, reingresarAStock }.
// Valida (el pedido tiene que estar entregado) y, si falla, lanza un Error con `errores` por campo.
// Si todo esta bien, hoy lanza un Error de solo lectura (a futuro: POST; el servidor asignaria el id y el numero S-0001).
export async function crearSolicitud (datos) {
    const pedido = datos.pedidoId ? await obtenerPedido(datos.pedidoId) : undefined;
    const errores = validarSolicitud(datos, pedido);
    if (Object.keys(errores).length) throw errorDeValidacion(errores);

    throw soloLectura();
}

// Modifica una solicitud ya guardada. Recibe el id y los mismos datos que crearSolicitud.
// El pedido y el tipo no se pueden cambiar. Valida y lanza un Error con `errores` si algo no esta bien.
// Si todo esta bien, hoy lanza un Error de solo lectura (a futuro: PUT; cada cambio de estado o de resolucion
// quedaria en el seguimiento).
export async function actualizarSolicitud (id, datos) {
    const actual = await obtenerSolicitud(id);
    if (!actual) throw new Error('La solicitud no existe');

    const pedido = await obtenerPedido(actual.pedidoId);
    const nuevos = { ...datos, pedidoId: actual.pedidoId, tipo: actual.tipo };
    // El pedido ya no tiene por que seguir "entregado" para validar los datos: se comprueba solo lo demas
    const errores = validarSolicitud(nuevos, pedido && { ...pedido, estado: 'entregado' });
    if (Object.keys(errores).length) throw errorDeValidacion(errores);

    throw soloLectura();
}

// Agrega una nota al seguimiento de una solicitud. Recibe el id y el texto (obligatorio).
// Si todo esta bien, hoy lanza un Error de solo lectura (a futuro: POST de la nota).
export async function agregarNotaSolicitud (id, texto) {
    const actual = await obtenerSolicitud(id);
    if (!actual) throw new Error('La solicitud no existe');
    if (!texto?.trim()) throw errorDeValidacion({ nota: 'Escribí la nota' });

    throw soloLectura();
}
