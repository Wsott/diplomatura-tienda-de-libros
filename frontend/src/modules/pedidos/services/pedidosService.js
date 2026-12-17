import { pedirLibros, pedirPedidos, pedirSucursal } from './recursos';
import { siguienteEstado } from '../utils/estadoPedido';
import { primerError, validarEnvio, validarMensaje } from '../utils/validarEtapa';
import { normalizar } from '../../../shared/utils/texto';
import { paginar } from '../../../shared/utils/paginar';

// Cantidad de pedidos por pagina
export const POR_PAGINA = 6;

// Opcion "sin filtro" del select de estado
export const TODOS_LOS_ESTADOS = '';

// Mientras no exista la API solo se puede leer (GET): guardar cambios todavia no esta disponible.
// Cuando haya API, las funciones de escritura de este archivo pasan a hacer PUT / PATCH sobre BASE_URL + '/pedidos'
// (y, al reservar el stock de un pedido, un POST sobre BASE_URL + '/movimientosStock' por cada libro).
const soloLectura = () => new Error('Por ahora la aplicación es de solo lectura: no se pueden guardar cambios.');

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
    return (await pedirPedidos()).map(conCliente);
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
    const libros = await pedirLibros();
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

// Datos de la sucursal (direccion y horarios) para armar el aviso de retiro.
export async function obtenerSucursal () {
    return pedirSucursal();
}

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
// Requisitos de En preparacion -> Listo/Enviado: el stock tiene que alcanzar para todos los libros y se tienen que
// cargar el mensaje o los datos de envio.
// Si algo no se cumple lanza un Error con `errores` (por campo) y, si falta stock, `codigo: 'sin_stock'`.
// Si todo esta bien, hoy lanza un Error de solo lectura (a futuro: PATCH del pedido con el estado nuevo, el historial,
// el pago confirmado, el mensaje o el envio, y la reserva del stock con un egreso por libro).
export async function completarEtapa (id, datos = {}) {
    const pedido = await buscarPedido(id);
    const siguiente = siguienteEstado(pedido.estado);
    if (!siguiente) throw new Error('El pedido ya está en la última etapa');

    // Sin pago confirmado no se puede pasar a Recibido
    if (pedido.estado === 'pendiente' && pedido.pago.estado !== 'pagado' && !datos.confirmarPago) {
        throw errorDeValidacion({ pago: 'Confirmá el pago para poder continuar' });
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
        }
    }

    throw soloLectura();
}

// Guarda un mensaje para el cliente (hoy sirve para avisar que falta stock). Recibe el id del pedido y
// { tipo: 'reemplazo' | 'descuento', texto }. El pedido sigue en la misma etapa.
// Lanza un Error si el pedido no existe o el texto es muy corto. Si todo esta bien, hoy lanza un Error de solo lectura
// (a futuro: POST del mensaje sobre el pedido; todavia no se manda por mail).
export async function enviarMensajeCliente (id, { texto }) {
    await buscarPedido(id);
    const errores = validarMensaje(texto);
    if (Object.keys(errores).length) throw errorDeValidacion(errores);

    throw soloLectura();
}
