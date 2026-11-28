import { obtenerAutores, obtenerCategorias, obtenerLibrosBase } from '../../../shared/api/catalogoLibros';
import { guardarEstadoPromocion, guardarPromocionCreada, guardarPromocionEditada, leerEstadosPromociones, leerPromocionesCreadas, leerPromocionesEditadas } from '../../../shared/api/promocionesLocal';
import { claveDeEstadoPromocion, estadoInicial, puedeCancelar, puedeEditar, puedeParar } from '../utils/estadoPromocion';
import { normalizar } from '../utils/texto';
import { validarPromocion } from '../utils/validarPromocion';

// Opcion "sin filtro" del select de estado. El componente y la api comparten este valor.
export const TODOS_ESTADOS_PROMOCION = 'Todos';

// Cantidad de promociones por pagina
export const POR_PAGINA = 5;

// Pide un json de public/json y lo devuelve ya convertido.
// Cuando exista el backend, solo hay que cambiar esta funcion (y los filtros pasarian a ser parametros de la url).
async function pedirJson (nombre) {
    const respuesta = await fetch(`/json/${nombre}.json`);
    if (!respuesta.ok) throw new Error(`No se pudo cargar ${nombre}`);
    return respuesta.json();
}

// Todas las promociones: las de promociones.json y las creadas desde la app, ya con las ediciones aplicadas
// (sin los cambios de estado de parar / cancelar, que se aplican aparte).
async function pedirTodasLasPromociones () {
    const editadas = leerPromocionesEditadas();
    return [...await pedirJson('promociones'), ...leerPromocionesCreadas()].map(p => editadas[p.id] ?? p);
}

// Una pagina de promociones.
// Recibe { nombre, fecha, estado, pagina, porPagina }:
// - nombre: texto que debe aparecer en el nombre de la promocion (sin importar mayusculas ni acentos).
// - fecha: 'AAAA-MM-DD'. Deja solo las promociones cuya vigencia incluye ese dia. Vacio = sin filtro.
// - estado: texto del estado ('Activa', 'Programada'...), o TODOS_ESTADOS_PROMOCION.
// - pagina: numero de pagina (empieza en 1). Si se pasa del final, se devuelve la ultima.
// Devuelve { filas, total, pagina, totalPaginas }, donde cada fila es:
//   { id, nombre, tipo, valor, alcance, detalleAlcance, fechaInicio, fechaFin, codigoCupon, estado }
// `tipo` es 'porcentaje' | 'monto_fijo', `alcance` es 'categoria' | 'libros_seleccionados' | 'todo_el_catalogo'
// y `detalleAlcance` es el nombre de la categoria o la cantidad de libros (null si no aplica).
// `estado` es la clave de ESTADOS_PROMOCION, con los cambios guardados (parar / cancelar) ya aplicados.
export async function obtenerPromociones ({ nombre = '', fecha = '', estado = TODOS_ESTADOS_PROMOCION, pagina = 1, porPagina = POR_PAGINA } = {}) {
    const [promociones, categorias] = await Promise.all([pedirTodasLasPromociones(), obtenerCategorias()]);

    const nombreCategoria = Object.fromEntries(categorias.map(c => [c.id, c.nombre]));
    const estadosGuardados = leerEstadosPromociones();

    const texto = normalizar(nombre);
    const claveEstado = claveDeEstadoPromocion(estado);

    const filtradas = promociones
        .map(p => ({
            id: p.id,
            nombre: p.nombre,
            tipo: p.tipo,
            valor: p.valor,
            alcance: p.alcance,
            detalleAlcance: p.alcance === 'categoria' ? nombreCategoria[p.categoriaId] : p.alcance === 'libros_seleccionados' ? p.libroIds.length : null,
            fechaInicio: p.fechaInicio,
            fechaFin: p.fechaFin,
            codigoCupon: p.codigoCupon,
            estado: estadosGuardados[p.id] ?? p.estado,
        }))
        .filter(p => !texto || normalizar(p.nombre).includes(texto))
        .filter(p => !fecha || (p.fechaInicio <= fecha && fecha <= p.fechaFin)) // las fechas ISO se comparan como texto
        .filter(p => !claveEstado || p.estado === claveEstado);

    const total = filtradas.length;
    const totalPaginas = Math.max(1, Math.ceil(total / porPagina));
    const paginaActual = Math.min(Math.max(1, pagina), totalPaginas);
    const desde = (paginaActual - 1) * porPagina;

    return { filas: filtradas.slice(desde, desde + porPagina), total, pagina: paginaActual, totalPaginas };
}

// Obtiene el estado actual de una promocion (con los cambios guardados) o undefined si no existe.
async function estadoActual (id) {
    const promociones = await pedirTodasLasPromociones();
    const promocion = promociones.find(p => p.id === id);
    return promocion && { ...promocion, estado: leerEstadosPromociones()[id] ?? promocion.estado };
}

// Para una promocion activa: pasa a 'finalizada'. Lanza un Error si no existe o ya no esta activa.
export async function pararPromocion (id) {
    const promocion = await estadoActual(id);
    if (!promocion) throw new Error('La promoción no existe');
    if (!puedeParar(promocion)) throw new Error('Solo se pueden parar las promociones activas');
    guardarEstadoPromocion(id, 'finalizada');
}

// Para una promocion programada: pasa a 'cancelada'. Lanza un Error si no existe o ya no esta programada.
export async function cancelarPromocion (id) {
    const promocion = await estadoActual(id);
    if (!promocion) throw new Error('La promoción no existe');
    if (!puedeCancelar(promocion)) throw new Error('Solo se pueden cancelar las promociones programadas');
    guardarEstadoPromocion(id, 'cancelada');
}

// Datos para armar el formulario de nueva promocion.
// Devuelve { libros, categorias }:
// - libros: [{ id, titulo, autor, categoriaId, portadaUrl, precio }]
// - categorias: [{ id, nombre }]
export async function obtenerOpcionesPromocion () {
    const [libros, autores, categorias] = await Promise.all([obtenerLibrosBase(), obtenerAutores(), obtenerCategorias()]);
    const nombreAutor = Object.fromEntries(autores.map(a => [a.id, a.nombre]));
    return {
        libros: libros.map(l => ({ id: l.id, titulo: l.titulo, autor: nombreAutor[l.autorId], categoriaId: l.categoriaId, portadaUrl: l.portadaUrl, precio: l.precio })),
        categorias: categorias.map(c => ({ id: c.id, nombre: c.nombre })),
    };
}

// Revisa los datos del formulario contra los cupones de las demas promociones.
// Si hay problemas lanza un Error con `errores` ({ campo: mensaje }); el mensaje del Error es el primero.
function validarODetener (datos, otras) {
    const errores = validarPromocion(datos, otras.map(p => p.codigoCupon));
    if (Object.keys(errores).length > 0) {
        throw Object.assign(new Error(Object.values(errores)[0]), { errores });
    }
}

// Pasa los datos del formulario a la forma de una promocion guardada (sin id ni estado).
function armarPromocion (datos) {
    return {
        nombre: datos.nombre.trim(),
        tipo: datos.tipo,
        valor: Number(datos.valor),
        alcance: datos.alcance,
        libroIds: datos.alcance === 'libros_seleccionados' ? datos.libroIds : [],
        categoriaId: datos.alcance === 'categoria' ? Number(datos.categoriaId) : null,
        fechaInicio: datos.fechaInicio,
        fechaFin: datos.fechaFin,
        codigoCupon: datos.codigoCupon.trim() || null,
    };
}

// Crea una promocion. Recibe { nombre, tipo, valor, alcance, libroIds, categoriaId, fechaInicio, fechaFin, codigoCupon, activarAlGuardar }.
// - Si los datos no son validos lanza un Error con `errores` ({ campo: mensaje }) y no guarda nada.
// - Si todo esta bien la guarda (con id y estado inicial) y la devuelve.
export async function crearPromocion (datos) {
    const existentes = await pedirTodasLasPromociones();
    validarODetener(datos, existentes);

    const hoy = new Date().toLocaleDateString('sv-SE'); // 'AAAA-MM-DD' en hora local
    const promocion = {
        id: Math.max(0, ...existentes.map(p => p.id)) + 1,
        ...armarPromocion(datos),
        estado: estadoInicial(datos.fechaInicio, datos.fechaFin, datos.activarAlGuardar, hoy),
    };
    guardarPromocionCreada(promocion);
    return promocion;
}

// Una promocion para llenar el formulario de edicion, o undefined si no existe.
// Devuelve { id, nombre, tipo, valor, alcance, libroIds, categoriaId, fechaInicio, fechaFin, codigoCupon, estado }
// con las ediciones y el estado actual ya aplicados.
export async function obtenerPromocion (id) {
    return estadoActual(id);
}

// Guarda los cambios de una promocion. Recibe su `id` y los datos del formulario (los mismos que crearPromocion).
// - Solo se pueden editar las activas y las programadas: si no, lanza un Error.
// - Si los datos no son validos lanza un Error con `errores` ({ campo: mensaje }) y no guarda nada.
// - El estado no cambia al editar. Devuelve la promocion guardada.
export async function actualizarPromocion (id, datos) {
    const existentes = await pedirTodasLasPromociones();
    const actual = await estadoActual(id);
    if (!actual) throw new Error('La promoción no existe');
    if (!puedeEditar(actual)) throw new Error('Solo se pueden editar las promociones activas o programadas');
    validarODetener(datos, existentes.filter(p => p.id !== id)); // su propio cupon no cuenta como repetido

    const promocion = { id, ...armarPromocion(datos), estado: actual.estado };
    guardarPromocionEditada(promocion);
    return promocion;
}
