import { guardarCambiosPedido, leerCambiosPedidos } from '../../../shared/api/pedidosLocal';
import { obtenerLibrosConStock } from '../../../shared/api/librosConStock';
import { registrarMovimiento } from '../../MovimientosStock/api/movimientosStockApi';
import { siguienteEstado } from '../utils/estadoPedido';
import { primerError, validarEnvio, validarMensaje } from '../utils/validarEtapa';

// Cantidad de pedidos por pagina
export const POR_PAGINA = 6;

// Opcion "sin filtro" del select de estado
export const TODOS_LOS_ESTADOS = '';

// Usuario que figura en los cambios de estado. Todavia no hay login: es el de los datos de ejemplo (usuarios.json).
const USUARIO_ID = 4;

// Pide un json de public/json. Cuando exista el backend, solo hay que cambiar estas llamadas.
async function pedirJson (nombre) {
    const respuesta = await fetch(`/json/${nombre}.json`);
    if (!respuesta.ok) throw new Error(`No se pudo cargar ${nombre}`);
    return respuesta.json();
}

// Error con el primer mensaje a la vista y el detalle por campo en `errores` (y un `codigo` opcional para distinguirlo)
function errorDeValidacion (errores, codigo) {
    return Object.assign(new Error(primerError(errores)), { errores, codigo });
}

// Junta un pedido del json con los cambios hechos desde la app (estado, pago, historial, envio, mensajes, stock).
// Devuelve el pedido ya al dia, con `cliente` (nombre completo) y `envio`, `mensajes` y `stockReservado` siempre presentes.
function aplicarCambios (pedido, cambios = {}) {
    return {
        ...pedido,
        cliente: { ...pedido.contacto, nombreCompleto: `${pedido.contacto.nombre} ${pedido.contacto.apellido}` },
        estado: cambios.estado ?? pedido.estado,
        pago: { ...pedido.pago, estado: cambios.pagoEstado ?? pedido.pago.estado },
        historialEstados: [...pedido.historialEstados, ...(cambios.historial ?? [])],
        envio: cambios.envio ?? pedido.envio ?? null,
        mensajes: cambios.mensajes ?? [],
        stockReservado: cambios.stockReservado ?? false,
        ultimaActualizacion: cambios.ultimaActualizacion ?? pedido.ultimaActualizacion,
    };
}

// Todos los pedidos al dia (los del json con los cambios locales aplicados). Solo se usa adentro de este archivo.
async function pedirTodosLosPedidos () {
    const cambios = leerCambiosPedidos();
    const pedidos = await pedirJson('pedidos');
    return pedidos.map(p => aplicarCambios(p, cambios[p.id]));
}

// Deja un texto en minusculas y sin tildes, para buscar sin que importen mayusculas ni acentos
const normalizar = (texto) => String(texto).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

// Una pagina de pedidos, el mas reciente primero.
// Recibe { busqueda, estado, desde, pagina, porPagina }:
// - busqueda: parte del numero de pedido o del nombre/apellido del cliente. Vacio = todos.
// - estado: clave de estado ('en_preparacion'...) o TODOS_LOS_ESTADOS.
// - desde: 'AAAA-MM-DD'; deja los pedidos hechos ese dia o despues. Vacio = sin limite.
// - pagina: numero de pagina (empieza en 1). Si se pasa del final, se devuelve la ultima.
// Devuelve { filas, total, pagina, totalPaginas }. Cada fila es el pedido completo (ver obtenerPedido)
// con `cliente.nombreCompleto`, asi la tabla y el panel lateral no tienen que volver a pedirlo.
export async function obtenerPedidos ({ busqueda = '', estado = TODOS_LOS_ESTADOS, desde = '', pagina = 1, porPagina = POR_PAGINA } = {}) {
    const texto = normalizar(busqueda.trim());
    const lista = (await pedirTodosLosPedidos())
        .filter(p => !estado || p.estado === estado)
        .filter(p => !desde || p.fecha.slice(0, 10) >= desde) // las fechas ISO se comparan como texto
        .filter(p => !texto || String(p.id).includes(texto) || normalizar(p.cliente.nombreCompleto).includes(texto))
        .sort((a, b) => b.fecha.localeCompare(a.fecha) || b.id - a.id);

    const total = lista.length;
    const totalPaginas = Math.max(1, Math.ceil(total / porPagina));
    const paginaActual = Math.min(Math.max(1, pagina), totalPaginas);
    const desdeFila = (paginaActual - 1) * porPagina;

    return { filas: lista.slice(desdeFila, desdeFila + porPagina), total, pagina: paginaActual, totalPaginas };
}

// Un pedido por su id, o undefined si no existe. Ademas de los datos del pedido trae `stock`:
// [{ libroId, titulo, cantidad, disponible, alcanza }], que dice si el stock cubre cada libro.
// Si el stock ya se reservo (`stockReservado`), todos figuran como que alcanzan.
export async function obtenerPedido (id) {
    const pedido = (await pedirTodosLosPedidos()).find(p => p.id === id);
    if (!pedido) return undefined;
    return { ...pedido, stock: await calcularStock(pedido) };
}

// Revisa, libro por libro, si el stock actual alcanza para el pedido.
async function calcularStock (pedido) {
    const libros = await obtenerLibrosConStock();
    return pedido.items.map(item => {
        const disponible = libros.find(l => l.id === item.libroId)?.stock.actual ?? 0;
        return {
            libroId: item.libroId,
            titulo: item.titulo,
            cantidad: item.cantidad,
            disponible,
            alcanza: pedido.stockReservado || disponible >= item.cantidad,
        };
    });
}

// Datos de la sucursal (direccion y horarios) para armar el aviso de retiro. Devuelve el contenido de local.json.
export async function obtenerSucursal () {
    return pedirJson('local');
}

// Entrada nueva del historial de estados
const entradaHistorial = (estado, nota) => ({ estado, fecha: new Date().toISOString(), usuarioId: USUARIO_ID, ...(nota && { nota }) });

// Lee el pedido y falla con un mensaje claro si no existe
async function buscarPedido (id) {
    const pedido = (await pedirTodosLosPedidos()).find(p => p.id === id);
    if (!pedido) throw new Error('El pedido no existe');
    return pedido;
}

// Cambios que ya tiene guardados el pedido (o un objeto vacio)
const cambiosDe = (id) => leerCambiosPedidos()[id] ?? {};

// Pasa el pedido a la etapa siguiente. Solo se avanza, nunca se vuelve atras. Recibe el id y los datos de la etapa:
// - { confirmarPago: true } al pasar de Pendiente a Recibido, si el pago todavia no figura como pagado.
// - { mensajeRetiro } al pasar de En preparacion a Listo para retirar (retiro en sucursal): texto para el cliente.
// - { envio: { empresa, codigoSeguimiento, fechaEstimada } } al pasar de En preparacion a Enviado (domicilio).
// Requisitos de En preparacion -> Listo/Enviado: el stock tiene que alcanzar para todos los libros (se reserva
// registrando un egreso por libro, una sola vez por pedido) y se tienen que cargar el mensaje o los datos de envio.
// Si algo no se cumple lanza un Error con `errores` (por campo) y, si falta stock, `codigo: 'sin_stock'`.
// Devuelve el pedido actualizado.
export async function completarEtapa (id, datos = {}) {
    const pedido = await buscarPedido(id);
    const siguiente = siguienteEstado(pedido.estado);
    if (!siguiente) throw new Error('El pedido ya está en la última etapa');

    const previos = cambiosDe(id);
    const nuevos = { ...previos, estado: siguiente, ultimaActualizacion: new Date().toISOString() };
    let nota;

    if (pedido.estado === 'pendiente' && pedido.pago.estado !== 'pagado') {
        // Sin pago confirmado no se puede pasar a Recibido
        if (!datos.confirmarPago) throw errorDeValidacion({ pago: 'Confirmá el pago para poder continuar' });
        nuevos.pagoEstado = 'pagado';
        nota = 'Pago confirmado';
    }

    if (pedido.estado === 'en_preparacion') {
        const esRetiro = pedido.entrega.tipo === 'retiro';
        const errores = esRetiro
            ? validarMensaje(datos.mensajeRetiro)
            : Object.fromEntries(Object.entries(validarEnvio(datos.envio)).map(([campo, mensaje]) => [`envio_${campo}`, mensaje]));
        if (Object.keys(errores).length) {
            // Mensaje del aviso de retiro: se guarda con el nombre "texto" del validador; el formulario lo muestra como mensajeRetiro
            throw errorDeValidacion(esRetiro ? { mensajeRetiro: errores.texto } : errores);
        }

        // Stock: se revisa todo antes de descontar nada, para no dejar un pedido a medias
        if (!pedido.stockReservado) {
            const faltantes = (await calcularStock(pedido)).filter(s => !s.alcanza);
            if (faltantes.length) {
                const lista = faltantes.map(f => `${f.titulo} (pedidos ${f.cantidad}, disponibles ${f.disponible})`).join(', ');
                throw Object.assign(new Error(`No hay stock suficiente: ${lista}`), { errores: { stock: lista }, codigo: 'sin_stock', faltantes });
            }
            for (const item of pedido.items) {
                await registrarMovimiento({
                    libroId: item.libroId, tipo: 'egreso', cantidad: item.cantidad, motivo: 'venta',
                    observaciones: `Reserva del pedido N° ${pedido.id}`,
                });
            }
            nuevos.stockReservado = true;
        }

        if (esRetiro) {
            nuevos.mensajes = [...(previos.mensajes ?? []), { id: Date.now(), tipo: 'retiro', texto: datos.mensajeRetiro.trim(), fecha: new Date().toISOString(), usuarioId: USUARIO_ID }];
        } else {
            nuevos.envio = {
                empresa: datos.envio.empresa.trim(),
                codigoSeguimiento: datos.envio.codigoSeguimiento.trim(),
                fechaEstimada: datos.envio.fechaEstimada || null,
            };
            nota = `Enviado con ${nuevos.envio.empresa} (seguimiento ${nuevos.envio.codigoSeguimiento})`;
        }
    }

    nuevos.historial = [...(previos.historial ?? []), entradaHistorial(siguiente, nota)];
    guardarCambiosPedido(id, nuevos);
    return obtenerPedido(id);
}

// Guarda un mensaje para el cliente (hoy sirve para avisar que falta stock). Recibe el id del pedido y
// { tipo: 'reemplazo' | 'descuento', texto }. El pedido sigue en la misma etapa.
// Lanza un Error si el texto es muy corto. Todavia no se manda por mail: queda registrado en el pedido.
export async function enviarMensajeCliente (id, { tipo, texto }) {
    await buscarPedido(id);
    const errores = validarMensaje(texto);
    if (Object.keys(errores).length) throw errorDeValidacion(errores);

    const previos = cambiosDe(id);
    const mensaje = { id: Date.now(), tipo, texto: texto.trim(), fecha: new Date().toISOString(), usuarioId: USUARIO_ID };
    guardarCambiosPedido(id, { ...previos, mensajes: [...(previos.mensajes ?? []), mensaje], ultimaActualizacion: mensaje.fecha });
}
