import { repoPedidos } from '../../../shared/api/repositorios';
import { obtenerLibrosConStock } from '../../../shared/api/librosConStock';
import { registrarMovimiento } from '../../MovimientosStock/api/movimientosStockApi';
import { siguienteEstado } from '../utils/estadoPedido';
import { primerError, validarEnvio, validarMensaje } from '../utils/validarEtapa';
import { normalizar } from '../../../shared/utils/texto';
import { paginar } from '../../../shared/utils/paginar';

// Cantidad de pedidos por pagina
export const POR_PAGINA = 6;

// Opcion "sin filtro" del select de estado
export const TODOS_LOS_ESTADOS = '';

// Usuario que figura en los cambios de estado. Todavia no hay login: es el de los datos de ejemplo (usuarios.json).
const USUARIO_ID = 4;

// Pide un json de public/json (hoy solo la sucursal, que es un dato fijo y no se edita).
// Cuando exista el backend, solo hay que cambiar esta llamada.
async function pedirJson (nombre) {
    const respuesta = await fetch(`/json/${nombre}.json`);
    if (!respuesta.ok) throw new Error(`No se pudo cargar ${nombre}`);
    return respuesta.json();
}

// Error con el primer mensaje a la vista y el detalle por campo en `errores` (y un `codigo` opcional para distinguirlo)
function errorDeValidacion (errores, codigo) {
    return Object.assign(new Error(primerError(errores)), { errores, codigo });
}

// Agrega al pedido guardado el nombre completo del cliente (`cliente`), que no se guarda: se calcula al mostrar.
const conCliente = (pedido) => ({
    ...pedido,
    cliente: { ...pedido.contacto, nombreCompleto: `${pedido.contacto.nombre} ${pedido.contacto.apellido}` },
});

// Todos los pedidos vigentes (los eliminados no estan), con `cliente`. Solo se usa adentro de este archivo.
async function pedirTodosLosPedidos () {
    return (await repoPedidos.listar()).map(conCliente);
}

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

    return paginar(lista, pagina, porPagina);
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

    // Campos del pedido que cambian al avanzar de etapa (se guardan directo sobre el pedido)
    const cambios = { estado: siguiente, ultimaActualizacion: new Date().toISOString() };
    let nota;

    if (pedido.estado === 'pendiente' && pedido.pago.estado !== 'pagado') {
        // Sin pago confirmado no se puede pasar a Recibido
        if (!datos.confirmarPago) throw errorDeValidacion({ pago: 'Confirmá el pago para poder continuar' });
        cambios.pago = { ...pedido.pago, estado: 'pagado' };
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
            cambios.stockReservado = true;
        }

        if (esRetiro) {
            cambios.mensajes = [...pedido.mensajes, { id: Date.now(), tipo: 'retiro', texto: datos.mensajeRetiro.trim(), fecha: new Date().toISOString(), usuarioId: USUARIO_ID }];
        } else {
            cambios.envio = {
                empresa: datos.envio.empresa.trim(),
                codigoSeguimiento: datos.envio.codigoSeguimiento.trim(),
                fechaEstimada: datos.envio.fechaEstimada || null,
            };
            nota = `Enviado con ${cambios.envio.empresa} (seguimiento ${cambios.envio.codigoSeguimiento})`;
        }
    }

    cambios.historialEstados = [...pedido.historialEstados, entradaHistorial(siguiente, nota)];
    await repoPedidos.actualizar(id, cambios);
    return obtenerPedido(id);
}

// Guarda un mensaje para el cliente (hoy sirve para avisar que falta stock). Recibe el id del pedido y
// { tipo: 'reemplazo' | 'descuento', texto }. El pedido sigue en la misma etapa.
// Lanza un Error si el texto es muy corto. Todavia no se manda por mail: queda registrado en el pedido.
export async function enviarMensajeCliente (id, { tipo, texto }) {
    const pedido = await buscarPedido(id);
    const errores = validarMensaje(texto);
    if (Object.keys(errores).length) throw errorDeValidacion(errores);

    const mensaje = { id: Date.now(), tipo, texto: texto.trim(), fecha: new Date().toISOString(), usuarioId: USUARIO_ID };
    await repoPedidos.actualizar(id, { mensajes: [...pedido.mensajes, mensaje], ultimaActualizacion: mensaje.fecha });
}
