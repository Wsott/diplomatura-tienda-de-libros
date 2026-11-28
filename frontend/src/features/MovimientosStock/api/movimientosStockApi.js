import { obtenerLibrosBase } from '../../../shared/api/catalogoLibros';
import { obtenerLibrosConStock } from '../../../shared/api/librosConStock';
import { guardarMovimientoLocal, leerMovimientosLocales } from '../../../shared/api/movimientosLocal';

// Usuario que figura en los movimientos. Todavia no hay login: es el de los datos de ejemplo (usuarios.json).
const USUARIO_ID = 3;

// Pide un json de public/json y lo devuelve ya convertido.
async function pedirJson (nombre) {
    const respuesta = await fetch(`/json/${nombre}.json`);
    if (!respuesta.ok) throw new Error(`No se pudo cargar ${nombre}`);
    return respuesta.json();
}

// Los `max` movimientos mas recientes, el ultimo primero.
// Junta los historicos (public/json/movimientosStock.json) con los registrados desde la app (localStorage).
// Devuelve [{ id, tipo, cantidad, motivo, fecha, titulo }], donde `titulo` es el del libro.
export async function obtenerUltimosMovimientos (max = 5) {
    const [historicos, libros] = await Promise.all([pedirJson('movimientosStock'), obtenerLibrosBase()]);
    const tituloDe = Object.fromEntries(libros.map(l => [l.id, l.titulo]));

    return [...historicos, ...leerMovimientosLocales()]
        // mas nuevo primero; si tienen la misma fecha, el de id mayor
        .sort((a, b) => new Date(b.fecha) - new Date(a.fecha) || b.id - a.id)
        .slice(0, max)
        .map(m => ({
            id: m.id,
            tipo: m.tipo,
            cantidad: m.cantidad,
            motivo: m.motivo,
            fecha: m.fecha,
            titulo: tituloDe[m.libroId] ?? 'Libro desconocido',
        }));
}

// Revisa los datos del formulario. Devuelve un objeto con un mensaje por cada campo con problema
// ({ libroId?, cantidad? }); si esta vacio, los datos son validos.
// `disponible` es el stock actual del libro elegido (undefined si no se eligio ninguno).
function validar ({ libroId, tipo, cantidad }, disponible) {
    const errores = {};
    if (!libroId) errores.libroId = 'Elegí un libro';

    if (!Number.isInteger(cantidad) || cantidad <= 0) {
        errores.cantidad = 'Ingresá una cantidad entera mayor a 0';
    } else if (tipo === 'egreso' && disponible !== undefined && cantidad > disponible) {
        errores.cantidad = `Stock insuficiente (disponible: ${disponible})`;
    }
    return errores;
}

// Registra un movimiento nuevo. Recibe { libroId, tipo, cantidad, motivo, observaciones }
// (libroId como numero o texto, cantidad como numero).
// - Si los datos no son validos lanza un Error con `errores` ({ campo: mensaje }) y no guarda nada.
// - Si todo esta bien lo guarda (con id, fecha y usuario) y devuelve el movimiento junto con el `titulo` del libro.
export async function registrarMovimiento (datos) {
    const [libros, historicos] = await Promise.all([obtenerLibrosConStock(), pedirJson('movimientosStock')]);
    const libro = libros.find(l => String(l.id) === String(datos.libroId));

    const errores = validar(datos, libro?.stock.actual);
    if (Object.keys(errores).length > 0) {
        // el mensaje del Error es el primer problema; `errores` trae todos para marcar cada campo
        throw Object.assign(new Error(Object.values(errores)[0]), { errores });
    }

    // id siguiente al mayor que exista, mirando tambien los historicos
    const ids = [...historicos, ...leerMovimientosLocales()].map(m => m.id);
    const movimiento = {
        id: Math.max(0, ...ids) + 1,
        libroId: libro.id,
        tipo: datos.tipo,
        cantidad: datos.cantidad,
        motivo: datos.motivo,
        observaciones: datos.observaciones?.trim() ?? '',
        usuarioId: USUARIO_ID,
        fecha: new Date().toISOString(),
    };

    guardarMovimientoLocal(movimiento);
    return { ...movimiento, titulo: libro.titulo };
}
