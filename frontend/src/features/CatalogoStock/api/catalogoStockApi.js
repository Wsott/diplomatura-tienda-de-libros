import { obtenerLibrosConStock } from '../../../shared/api/librosConStock';
import { calcularEstadoStock, claveDeEstado } from '../utils/estadoStock';

// Opciones "sin filtro" de los selects. El componente y la api comparten estos valores.
export const TODAS_CATEGORIAS = 'Todas';
export const TODOS_ESTADOS = 'Todos';

// Cantidad de libros por pagina
export const POR_PAGINA = 5;

// Pide un json de public/json y lo devuelve ya convertido.
// Cuando exista el backend, solo hay que cambiar esta funcion (y los filtros pasarian a ser parametros de la url).
async function pedirJson (nombre) {
    const respuesta = await fetch(`/json/${nombre}.json`);
    if (!respuesta.ok) throw new Error(`No se pudo cargar ${nombre}`);
    return respuesta.json();
}

// Pasa a minusculas y saca los acentos, para que buscar "cien anos" encuentre "Cien años".
const normalizar = (texto) => texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

// Opciones del filtro Categoria: 'Todas' y despues el nombre de cada categoria.
export async function obtenerCategoriasStock () {
    const categorias = await pedirJson('categorias');
    return [TODAS_CATEGORIAS, ...categorias.map(c => c.nombre)];
}

// Una pagina del catalogo con su stock.
// Recibe { busqueda, categoria, estado, pagina, porPagina }:
// - busqueda: texto que debe aparecer en el titulo o en el ISBN.
// - categoria: nombre de la categoria, o TODAS_CATEGORIAS.
// - estado: texto del estado ('Normal', 'Stock bajo', 'Sin stock'), o TODOS_ESTADOS.
// - pagina: numero de pagina (empieza en 1). Si se pasa del final, se devuelve la ultima.
// Devuelve { filas, total, pagina, totalPaginas }, donde cada fila es:
//   { id, titulo, autor, portadaUrl, isbn, stock, ubicacion: { zona, estante }, estado }
// y `estado` es la clave de ESTADOS_STOCK.
export async function obtenerCatalogoStock ({ busqueda = '', categoria = TODAS_CATEGORIAS, estado = TODOS_ESTADOS, pagina = 1, porPagina = POR_PAGINA } = {}) {
    const [libros, autores, categorias] = await Promise.all([
        obtenerLibrosConStock(), // libros.json con los movimientos de stock registrados ya aplicados
        pedirJson('autores'),
        pedirJson('categorias'),
    ]);

    // Los libros solo guardan el id de autor y categoria: se busca el nombre de cada uno
    const nombreAutor = Object.fromEntries(autores.map(a => [a.id, a.nombre]));
    const nombreCategoria = Object.fromEntries(categorias.map(c => [c.id, c.nombre]));

    const texto = normalizar(busqueda);
    const claveEstado = claveDeEstado(estado);

    const filtrados = libros
        .map(libro => ({
            id: libro.id,
            titulo: libro.titulo,
            autor: nombreAutor[libro.autorId],
            categoria: nombreCategoria[libro.categoriaId],
            portadaUrl: libro.portadaUrl,
            isbn: libro.isbn,
            stock: libro.stock.actual,
            ubicacion: libro.stock.ubicacion,
            estado: calcularEstadoStock(libro.stock),
        }))
        .filter(l => !texto || normalizar(l.titulo).includes(texto) || l.isbn.includes(texto))
        .filter(l => categoria === TODAS_CATEGORIAS || l.categoria === categoria)
        .filter(l => !claveEstado || l.estado === claveEstado);

    const total = filtrados.length;
    const totalPaginas = Math.max(1, Math.ceil(total / porPagina));
    const paginaActual = Math.min(Math.max(1, pagina), totalPaginas);
    const desde = (paginaActual - 1) * porPagina;

    return {
        filas: filtrados.slice(desde, desde + porPagina),
        total,
        pagina: paginaActual,
        totalPaginas,
    };
}
