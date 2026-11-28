import { guardarSolicitudCreada, guardarSolicitudEditada, leerSolicitudesCreadas, leerSolicitudesEditadas } from '../../../shared/api/solicitudesLocal';
import { registrarMovimiento } from '../../MovimientosStock/api/movimientosStockApi';
import { obtenerPedido, obtenerPedidos } from '../../Pedidos/api/pedidosApi';
import { ESTADOS, ESTADOS_FINALES, RESOLUCIONES } from '../utils/catalogos';
import { validarSolicitud } from '../utils/validarSolicitud';

// Cantidad de solicitudes por pagina
export const POR_PAGINA = 6;

// Opcion "sin filtro" del select de estado
export const TODOS_LOS_ESTADOS = '';

// Usuario que figura en el seguimiento. Todavia no hay login: es el de los datos de ejemplo (usuarios.json).
const USUARIO_ID = 4;

// Pide un json de public/json. Cuando exista el backend, solo hay que cambiar estas llamadas.
async function pedirJson (nombre) {
    const respuesta = await fetch(`/json/${nombre}.json`);
    if (!respuesta.ok) throw new Error(`No se pudo cargar ${nombre}`);
    return respuesta.json();
}

// Error con el primer mensaje a la vista y el detalle por campo en `errores`
function errorDeValidacion (errores) {
    return Object.assign(new Error(Object.values(errores)[0]), { errores });
}

// Deja un texto en minusculas y sin tildes, para buscar sin que importen mayusculas ni acentos
const normalizar = (texto) => String(texto).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

// Todas las solicitudes de reclamo o devolucion, al dia y listas para mostrar. Solo se usa adentro de este archivo.
// Une el json con las creadas y editadas, y agrega: `cliente` (nombre completo, del pedido), `titulo` en cada
// producto y `usuario` (nombre) en cada paso del seguimiento. Las consultas del json no se incluyen.
async function pedirTodas () {
    const [base, pedidos, libros, usuarios] = await Promise.all([pedirJson('solicitudes'), pedirJson('pedidos'), pedirJson('libros'), pedirJson('usuarios')]);
    const editadas = leerSolicitudesEditadas();
    const nombreDe = Object.fromEntries(usuarios.map(u => [u.id, `${u.nombre} ${u.apellido}`]));
    const tituloDe = Object.fromEntries(libros.map(l => [l.id, l.titulo]));

    return [...base, ...leerSolicitudesCreadas()]
        .map(s => editadas[s.id] ?? s)
        .filter(s => s.tipo === 'reclamo' || s.tipo === 'devolucion')
        .map(s => {
            const contacto = pedidos.find(p => p.id === s.pedidoId)?.contacto;
            return {
                ...s,
                stockReingresado: s.stockReingresado ?? false,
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

    const total = lista.length;
    const totalPaginas = Math.max(1, Math.ceil(total / porPagina));
    const paginaActual = Math.min(Math.max(1, pagina), totalPaginas);
    const desdeFila = (paginaActual - 1) * porPagina;

    return { filas: lista.slice(desdeFila, desdeFila + porPagina), total, pagina: paginaActual, totalPaginas };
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

// Entrada nueva del seguimiento
const paso = (accion, nota = null) => ({ fecha: new Date().toISOString(), usuarioId: USUARIO_ID, accion, nota });

// Si la solicitud pide reingresar al stock, esta en un estado final y todavia no se reingreso, registra un ingreso
// «Devolucion de cliente» por producto (una sola vez) y deja el paso en el seguimiento.
// Recibe la solicitud ya armada y devuelve la solicitud al dia.
async function aplicarReingreso (solicitud) {
    if (!solicitud.reingresarAStock || solicitud.stockReingresado || !ESTADOS_FINALES.includes(solicitud.estado)) return solicitud;
    for (const item of solicitud.items) {
        await registrarMovimiento({
            libroId: item.libroId, tipo: 'ingreso', cantidad: item.cantidad, motivo: 'devolucion_cliente',
            observaciones: `${solicitud.numero} (pedido N° ${solicitud.pedidoId})`,
        });
    }
    return { ...solicitud, stockReingresado: true, seguimiento: [...solicitud.seguimiento, paso('Productos reingresados al stock')] };
}

// Deja en la solicitud solo lo que se guarda (sin los datos agregados para mostrar como `cliente` o `titulo`)
function paraGuardar (solicitud) {
    const { cliente: _cliente, ...resto } = solicitud; // eslint-disable-line no-unused-vars
    return {
        ...resto,
        items: solicitud.items.map(({ libroId, cantidad }) => ({ libroId, cantidad })),
        seguimiento: solicitud.seguimiento.map(({ fecha, usuarioId, accion, nota }) => ({ fecha, usuarioId, accion, nota })),
    };
}

// Registra una solicitud nueva. Recibe
// { pedidoId, tipo, items: [{ libroId, cantidad }], motivo, mensaje, adjuntos, estado, resolucion, reingresarAStock }.
// Valida (el pedido tiene que estar entregado) y, si falla, lanza un Error con `errores` por campo.
// Si queda resuelta o cerrada con reingreso al stock, tambien registra los ingresos. Devuelve la solicitud guardada.
export async function crearSolicitud (datos) {
    const pedido = datos.pedidoId ? await obtenerPedido(datos.pedidoId) : undefined;
    const errores = validarSolicitud(datos, pedido);
    if (Object.keys(errores).length) throw errorDeValidacion(errores);

    const todas = await pedirTodas();
    const id = Math.max(0, ...todas.map(s => s.id)) + 1;
    const ahora = new Date().toISOString();
    let solicitud = {
        id,
        numero: `S-${String(id).padStart(4, '0')}`,
        pedidoId: pedido.id,
        usuarioId: pedido.usuarioId,
        tipo: datos.tipo,
        items: datos.items.map(({ libroId, cantidad }) => ({ libroId, cantidad })),
        motivo: datos.motivo,
        mensaje: datos.mensaje.trim(),
        adjuntos: datos.adjuntos ?? [],
        estado: datos.estado,
        resolucion: datos.resolucion || null,
        reingresarAStock: Boolean(datos.reingresarAStock),
        stockReingresado: false,
        creadaPor: 'personal',
        seguimiento: [{ ...paso(datos.tipo === 'reclamo' ? 'Reclamo registrado' : 'Devolución registrada'), fecha: ahora }],
        fecha: ahora,
    };
    solicitud = await aplicarReingreso({ ...solicitud, cliente: '' });
    guardarSolicitudCreada(paraGuardar(solicitud));
    return obtenerSolicitud(id);
}

// Modifica una solicitud ya guardada. Recibe el id y los mismos datos que crearSolicitud.
// El pedido y el tipo no se pueden cambiar. Cada cambio de estado o de resolucion queda en el seguimiento.
// Valida y lanza un Error con `errores` si algo no esta bien. Devuelve la solicitud actualizada.
export async function actualizarSolicitud (id, datos) {
    const actual = await obtenerSolicitud(id);
    if (!actual) throw new Error('La solicitud no existe');

    const pedido = await obtenerPedido(actual.pedidoId);
    const nuevos = { ...datos, pedidoId: actual.pedidoId, tipo: actual.tipo };
    // El pedido ya no tiene por que seguir "entregado" para validar los datos: se comprueba solo lo demas
    const errores = validarSolicitud(nuevos, pedido && { ...pedido, estado: 'entregado' });
    if (Object.keys(errores).length) throw errorDeValidacion(errores);

    const pasos = [];
    if (nuevos.estado !== actual.estado) pasos.push(paso(`Estado: ${ESTADOS[actual.estado]} → ${ESTADOS[nuevos.estado]}`));
    if ((nuevos.resolucion || null) !== actual.resolucion) {
        pasos.push(paso(nuevos.resolucion ? `Resolución: ${RESOLUCIONES[nuevos.resolucion]}` : 'Resolución quitada'));
    }
    const cambioOtros = nuevos.motivo !== actual.motivo || nuevos.mensaje.trim() !== actual.mensaje
        || JSON.stringify(nuevos.items.map(({ libroId, cantidad }) => ({ libroId, cantidad }))) !== JSON.stringify(actual.items.map(({ libroId, cantidad }) => ({ libroId, cantidad })));
    if (cambioOtros) pasos.push(paso('Datos de la solicitud actualizados'));

    let solicitud = {
        ...actual,
        items: nuevos.items,
        motivo: nuevos.motivo,
        mensaje: nuevos.mensaje.trim(),
        adjuntos: nuevos.adjuntos ?? actual.adjuntos,
        estado: nuevos.estado,
        resolucion: nuevos.resolucion || null,
        // Una vez reingresado el stock, la marca ya no se puede sacar
        reingresarAStock: actual.stockReingresado || Boolean(nuevos.reingresarAStock),
        seguimiento: [...actual.seguimiento, ...pasos],
    };
    solicitud = await aplicarReingreso(solicitud);
    guardarSolicitudEditada(paraGuardar(solicitud));
    return obtenerSolicitud(id);
}

// Agrega una nota al seguimiento de una solicitud. Recibe el id y el texto (obligatorio).
export async function agregarNotaSolicitud (id, texto) {
    const actual = await obtenerSolicitud(id);
    if (!actual) throw new Error('La solicitud no existe');
    if (!texto?.trim()) throw errorDeValidacion({ nota: 'Escribí la nota' });
    guardarSolicitudEditada(paraGuardar({ ...actual, seguimiento: [...actual.seguimiento, paso('Nota agregada', texto.trim())] }));
}
