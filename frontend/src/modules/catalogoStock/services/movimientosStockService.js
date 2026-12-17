import { pedirLibros, pedirMovimientos } from './recursos';

// Mientras no exista la API solo se puede leer (GET): guardar cambios todavia no esta disponible.
// Cuando haya API, registrarMovimiento pasa a hacer un POST sobre BASE_URL + '/movimientosStock'
// (con usuarioId, que hoy no hay login: seria el usuario 3 de los datos de ejemplo).
const soloLectura = () => new Error('Por ahora la aplicación es de solo lectura: no se pueden guardar cambios.');

// Libros con su stock actual, para el select del formulario de movimientos. Devuelve [Libro] (ver models/libro.js).
export const obtenerLibrosConStock = () => pedirLibros();

// Los `max` movimientos mas recientes, el ultimo primero.
// Devuelve [{ id, tipo, cantidad, motivo, fecha, titulo }], donde `titulo` es el del libro.
export async function obtenerUltimosMovimientos (max = 5) {
    const [movimientos, libros] = await Promise.all([pedirMovimientos(), pedirLibros()]);
    const tituloDe = Object.fromEntries(libros.map(l => [l.id, l.titulo]));

    return movimientos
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
// - Si todo esta bien, hoy lanza un Error de solo lectura (a futuro: POST).
export async function registrarMovimiento (datos) {
    const libros = await pedirLibros();
    const libro = libros.find(l => String(l.id) === String(datos.libroId));

    const errores = validar(datos, libro?.stock.actual);
    if (Object.keys(errores).length > 0) {
        // el mensaje del Error es el primer problema; `errores` trae todos para marcar cada campo
        throw Object.assign(new Error(Object.values(errores)[0]), { errores });
    }

    throw soloLectura();
}
