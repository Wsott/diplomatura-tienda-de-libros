import { pedirAutores, pedirCategorias, pedirEditoriales, pedirLibros } from './recursos';
import { REGISTROS } from '../utils/catalogos';
import { validarLibro } from '../utils/validarLibro';
import { normalizar } from '../../../shared/utils/texto';

// Mientras no exista la API solo se puede leer (GET): guardar cambios todavia no esta disponible.
// Cuando haya API, las funciones de escritura de este archivo pasan a hacer POST / PUT / PATCH sobre BASE_URL + '/libros'
// (y '/autores', '/editoriales', '/categorias' para los registros del catalogo).
const soloLectura = () => new Error('Por ahora la aplicación es de solo lectura: no se pueden guardar cambios.');

// Error con el primer mensaje a la vista y el detalle por campo en `errores`
function errorDeValidacion (errores) {
    return Object.assign(new Error(Object.values(errores)[0]), { errores });
}

// Ordena una lista de { nombre } alfabeticamente (sin importar mayusculas ni acentos)
const ordenarPorNombre = (lista) => [...lista].sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));

// Pedido (GET) de cada catalogo, segun su tipo
const PEDIDOS = { autores: pedirAutores, editoriales: pedirEditoriales, categorias: pedirCategorias };

// Autores, editoriales y categorias para los selects del formulario, cada lista ordenada por nombre.
// Devuelve { autores, editoriales, categorias }, cada una [{ id, nombre }].
export async function obtenerCatalogosLibro () {
    const [autores, editoriales, categorias] = await Promise.all([pedirAutores(), pedirEditoriales(), pedirCategorias()]);
    return { autores: ordenarPorNombre(autores), editoriales: ordenarPorNombre(editoriales), categorias: ordenarPorNombre(categorias) };
}

// Da de alta un autor, una editorial o una categoria. Recibe el tipo ('autores' | 'editoriales' | 'categorias') y el nombre.
// Lanza un Error (con `errores.nombre`) si esta vacio, es muy corto o ya existe uno igual.
// Si todo esta bien, hoy lanza un Error de solo lectura (a futuro: POST; la categoria llevaria ademas una imagen generica).
export async function crearRegistroCatalogo (tipo, nombre) {
    const limpio = (nombre ?? '').trim();
    const { singular, articulo } = REGISTROS[tipo];
    const existentes = await PEDIDOS[tipo](); // los registros que ya hay, para no repetir
    const errores = {};
    if (!limpio) errores.nombre = `Escribí el nombre ${articulo === 'el' ? 'del' : 'de la'} ${singular}`;
    else if (limpio.length < 2) errores.nombre = 'El nombre es demasiado corto';
    else if (limpio.length > 80) errores.nombre = 'El nombre es demasiado largo (máximo 80 caracteres)';
    else if (existentes.some(r => normalizar(r.nombre) === normalizar(limpio))) errores.nombre = `Ya existe ${articulo === 'el' ? 'un' : 'una'} ${singular} con ese nombre`;
    if (Object.keys(errores).length) throw errorDeValidacion(errores);

    throw soloLectura();
}

// Un libro por su id para cargar el formulario, o undefined si no existe.
// Devuelve el libro con su stock real (ver recursos.js).
export async function obtenerLibro (id) {
    return (await pedirLibros()).find(l => l.id === id);
}

// ISBN de los libros que no son `idExcluido` (para no marcar como repetido el ISBN del propio libro al editar)
async function isbnsDeOtros (idExcluido) {
    return (await pedirLibros()).filter(l => l.id !== idExcluido).map(l => l.isbn);
}

// Da de alta un libro. Recibe los datos del formulario (ver validarLibro). Valida y, si algo falla, lanza un Error con
// `errores` por campo. Si todo esta bien, hoy lanza un Error de solo lectura (a futuro: POST con los datos del formulario
// convertidos a libro: numeros como numeros, vacios como null, el stock inicial como stock actual y una portada generica).
export async function crearLibro (datos) {
    const errores = validarLibro(datos, { isbnsOcupados: await isbnsDeOtros() });
    if (Object.keys(errores).length) throw errorDeValidacion(errores);

    throw soloLectura();
}

// Modifica un libro. Recibe el id y los datos del formulario. Lanza un Error si no existe o con `errores` si algo no esta bien.
// Si todo esta bien, hoy lanza un Error de solo lectura (a futuro: PUT; el stock actual no se toca, se cambia con movimientos).
export async function actualizarLibro (id, datos) {
    const actual = (await pedirLibros()).find(l => l.id === id);
    if (!actual) throw new Error('El libro no existe');

    const errores = validarLibro(datos, { editando: true, isbnsOcupados: await isbnsDeOtros(id) });
    if (Object.keys(errores).length) throw errorDeValidacion(errores);

    throw soloLectura();
}

// Da de baja un libro (pasaria a estado 'baja'). Lanza un Error si no existe; si existe, hoy lanza un Error de solo lectura
// (a futuro: PATCH con { estado: 'baja' }).
export async function darDeBajaLibro (id) {
    const actual = (await pedirLibros()).find(l => l.id === id);
    if (!actual) throw new Error('El libro no existe');
    throw soloLectura();
}
