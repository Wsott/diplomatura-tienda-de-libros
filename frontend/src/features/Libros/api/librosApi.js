import { obtenerAutores, obtenerCategorias, obtenerEditoriales, obtenerLibrosBase } from '../../../shared/api/catalogoLibros';
import { obtenerLibrosConStock } from '../../../shared/api/librosConStock';
import { guardarLibroCreado, guardarLibroEditado, guardarRegistroCreado } from '../../../shared/api/librosLocal';
import { REGISTROS } from '../utils/catalogos';
import { zonaDePasillo } from '../utils/formato';
import { limpiarIsbn, validarLibro } from '../utils/validarLibro';

// Error con el primer mensaje a la vista y el detalle por campo en `errores`
function errorDeValidacion (errores) {
    return Object.assign(new Error(Object.values(errores)[0]), { errores });
}

// Ordena una lista de { nombre } alfabeticamente (sin importar mayusculas ni acentos)
const ordenarPorNombre = (lista) => [...lista].sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));

// Deja un texto en minusculas y sin tildes, para comparar nombres
const normalizar = (texto) => String(texto).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();

// Funcion que lista cada catalogo, segun su tipo
const LISTAR = { autores: obtenerAutores, editoriales: obtenerEditoriales, categorias: obtenerCategorias };

// Autores, editoriales y categorias para los selects del formulario, cada lista ordenada por nombre.
// Devuelve { autores, editoriales, categorias }, cada una [{ id, nombre }].
export async function obtenerCatalogosLibro () {
    const [autores, editoriales, categorias] = await Promise.all([obtenerAutores(), obtenerEditoriales(), obtenerCategorias()]);
    return { autores: ordenarPorNombre(autores), editoriales: ordenarPorNombre(editoriales), categorias: ordenarPorNombre(categorias) };
}

// Da de alta un autor, una editorial o una categoria. Recibe el tipo ('autores' | 'editoriales' | 'categorias') y el nombre.
// Lanza un Error (con `errores.nombre`) si esta vacio, es muy corto o ya existe uno igual.
// Devuelve el registro creado { id, nombre } (la categoria lleva ademas una imagen generica).
export async function crearRegistroCatalogo (tipo, nombre) {
    const limpio = (nombre ?? '').trim();
    const { singular, articulo } = REGISTROS[tipo];
    const existentes = await LISTAR[tipo](); // los registros que ya hay, para no repetir y para calcular el id nuevo
    const errores = {};
    if (!limpio) errores.nombre = `Escribí el nombre ${articulo === 'el' ? 'del' : 'de la'} ${singular}`;
    else if (limpio.length < 2) errores.nombre = 'El nombre es demasiado corto';
    else if (limpio.length > 80) errores.nombre = 'El nombre es demasiado largo (máximo 80 caracteres)';
    else if (existentes.some(r => normalizar(r.nombre) === normalizar(limpio))) errores.nombre = `Ya existe ${articulo === 'el' ? 'un' : 'una'} ${singular} con ese nombre`;
    if (Object.keys(errores).length) throw errorDeValidacion(errores);

    const id = Math.max(0, ...existentes.map(r => r.id)) + 1;
    const registro = { id, nombre: limpio, ...(tipo === 'categorias' && { imagenUrl: `https://placehold.co/400x250?text=${encodeURIComponent(limpio)}` }) };
    guardarRegistroCreado(tipo, registro);
    return registro;
}

// Un libro por su id para cargar el formulario, o undefined si no existe.
// Devuelve el libro tal cual se guarda, pero con `stock.actual` ya ajustado por los movimientos (el stock real).
export async function obtenerLibro (id) {
    return (await obtenerLibrosConStock()).find(l => l.id === id);
}

// Convierte los textos del formulario en el libro que se guarda: numeros como numeros, vacios como null.
// Recibe los datos del formulario; devuelve solo los campos que cambian en un libro (sin id, stock actual ni portada).
function aLibro (datos) {
    return {
        titulo: datos.titulo.trim(),
        autorId: Number(datos.autorId),
        editorialId: Number(datos.editorialId),
        categoriaId: Number(datos.categoriaId),
        isbn: limpiarIsbn(datos.isbn),
        idioma: datos.idioma,
        paginas: Number(datos.paginas),
        fechaPublicacion: datos.fechaPublicacion,
        sinopsis: datos.sinopsis?.trim() ?? '',
        precio: Number(datos.precio),
        precioOferta: String(datos.precioOferta ?? '').trim() === '' ? null : Number(datos.precioOferta),
        estado: datos.estado,
        enPreventa: Boolean(datos.enPreventa),
        fechaSalida: datos.enPreventa ? datos.fechaSalida : null, // solo las preventas tienen fecha de salida
    };
}

// La ubicacion es opcional: sin pasillo ni estante se guarda null; si falta uno solo, ese queda en null.
function aUbicacion ({ pasillo, estante }) {
    const zona = zonaDePasillo(pasillo);
    const est = estante?.trim() || null;
    return zona || est ? { zona, estante: est } : null;
}

// ISBN de los libros que no son `idExcluido` (para no marcar como repetido el ISBN del propio libro al editar)
async function isbnsDeOtros (idExcluido) {
    return (await obtenerLibrosBase()).filter(l => l.id !== idExcluido).map(l => l.isbn);
}

// Da de alta un libro. Recibe los datos del formulario (ver validarLibro). Valida y, si algo falla, lanza un Error con
// `errores` por campo. El stock inicial pasa a ser el stock actual. Sin imagen propia usa una portada generica.
// Devuelve el libro guardado.
export async function crearLibro (datos) {
    const errores = validarLibro(datos, { isbnsOcupados: await isbnsDeOtros() });
    if (Object.keys(errores).length) throw errorDeValidacion(errores);

    const base = aLibro(datos);
    const id = Math.max(0, ...(await obtenerLibrosBase()).map(l => l.id)) + 1;
    const libro = {
        id,
        ...base,
        portadaUrl: `https://placehold.co/300x450?text=${encodeURIComponent(base.titulo)}`,
        imagenesUrl: [],
        promocionId: null,
        stock: { actual: Number(datos.stockInicial), minimo: Number(datos.stockMinimo), ubicacion: aUbicacion(datos) },
        esNovedad: false,
        masVendido: false,
        fechaCreacion: new Date().toISOString(),
    };
    guardarLibroCreado(libro);
    return libro;
}

// Modifica un libro. Recibe el id y los datos del formulario. El stock actual no se toca (se cambia con movimientos de stock)
// ni la portada, la promocion o las marcas de novedad / mas vendido. Lanza un Error con `errores` si algo no esta bien.
// Devuelve el libro guardado.
export async function actualizarLibro (id, datos) {
    const actual = (await obtenerLibrosBase()).find(l => l.id === id);
    if (!actual) throw new Error('El libro no existe');

    const errores = validarLibro(datos, { editando: true, isbnsOcupados: await isbnsDeOtros(id) });
    if (Object.keys(errores).length) throw errorDeValidacion(errores);

    const libro = {
        ...actual,
        ...aLibro(datos),
        stock: { ...actual.stock, minimo: Number(datos.stockMinimo), ubicacion: aUbicacion(datos) },
    };
    guardarLibroEditado(libro);
    return libro;
}

// Da de baja un libro: pasa a estado 'baja' (no se borra, se puede reactivar cambiando el estado). Devuelve el libro.
export async function darDeBajaLibro (id) {
    const actual = (await obtenerLibrosBase()).find(l => l.id === id);
    if (!actual) throw new Error('El libro no existe');
    const libro = { ...actual, estado: 'baja' };
    guardarLibroEditado(libro);
    return libro;
}
