import { obtenerAutores } from '../../../shared/api/catalogoLibros';
import { obtenerLibrosConStock } from '../../../shared/api/librosConStock';
import { calcularEstadoStock, claveDeEstado } from '../../CatalogoStock/utils/estadoStock';

// Opciones "sin filtro" de los selects. El componente y la api comparten estos valores.
export const TODAS_ZONAS = 'Todas';
export const TODOS_ESTADOS_DEPOSITO = 'Todos';

// Nombre de la "zona" de los libros que no tienen ubicacion cargada (la ubicacion es opcional)
export const SIN_UBICACION = 'Sin ubicación';

// Cantidad de ejemplares por pagina
export const POR_PAGINA = 5;

// Orden en que se muestran las zonas conocidas; las demas van despues, por orden alfabetico, y "Sin ubicacion" al final
const ORDEN_ZONAS = ['Pasillo A', 'Pasillo B', 'Pasillo C', 'Pasillo D', 'Depósito trasero', 'Vitrina del local'];

// Pasa a minusculas y saca los acentos, para que buscar "deposito" encuentre "Depósito".
const normalizar = (texto) => String(texto).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();

// Posicion de una zona en el mapa
function posicionDeZona (zona) {
    if (zona === SIN_UBICACION) return Number.MAX_SAFE_INTEGER;
    const i = ORDEN_ZONAS.indexOf(zona);
    return i >= 0 ? i : ORDEN_ZONAS.length;
}

// Todos los libros listos para mostrar en el deposito: con su stock real, su autor y su ubicacion (zona y estante).
// Solo se usa adentro de este archivo. Los libros dados de baja no se cuentan: ya no se venden ni se reponen.
async function pedirEjemplares () {
    const [libros, autores] = await Promise.all([obtenerLibrosConStock(), obtenerAutores()]);
    const nombreAutor = Object.fromEntries(autores.map(a => [a.id, a.nombre]));
    return libros
        .filter(l => l.estado !== 'baja')
        .map(l => ({
            id: l.id,
            titulo: l.titulo,
            autor: nombreAutor[l.autorId],
            portadaUrl: l.portadaUrl,
            isbn: l.isbn,
            zona: l.stock.ubicacion?.zona ?? SIN_UBICACION,
            estante: l.stock.ubicacion?.estante ?? null,
            stock: l.stock.actual,
            minimo: l.stock.minimo,
            estado: calcularEstadoStock(l.stock),
        }));
}

// Zonas del deposito para el mapa, en orden. Devuelve [{ zona, titulos, stockBajo }]:
// - titulos: cuantos libros hay en esa zona.
// - stockBajo: true si al menos uno esta con stock bajo o sin stock.
// Siempre cuenta todos los libros (los filtros no cambian el mapa). La ultima zona es siempre "Sin ubicacion":
// reune los libros que no tienen ubicacion cargada.
export async function obtenerMapaDeposito () {
    // "Sin ubicacion" siempre figura (aunque ahora tenga 0 titulos), para poder consultar los libros sin ubicacion cargada
    const zonas = { [SIN_UBICACION]: { zona: SIN_UBICACION, titulos: 0, stockBajo: false } };
    for (const e of await pedirEjemplares()) {
        zonas[e.zona] ??= { zona: e.zona, titulos: 0, stockBajo: false };
        zonas[e.zona].titulos += 1;
        if (e.estado !== 'normal') zonas[e.zona].stockBajo = true;
    }
    return Object.values(zonas).sort((a, b) => posicionDeZona(a.zona) - posicionDeZona(b.zona) || a.zona.localeCompare(b.zona, 'es'));
}

// Una pagina de ejemplares de una zona (o de todo el deposito).
// Recibe { busqueda, zona, estado, pagina, porPagina }:
// - busqueda: texto que debe aparecer en el titulo, el ISBN o la ubicacion (zona y estante).
// - zona: nombre de la zona (ej. 'Pasillo A') o TODAS_ZONAS.
// - estado: texto del estado ('Normal', 'Stock bajo', 'Sin stock') o TODOS_ESTADOS_DEPOSITO.
// - pagina: numero de pagina (empieza en 1). Si se pasa del final, se devuelve la ultima.
// Devuelve { filas, total, pagina, totalPaginas }; cada fila es { id, titulo, autor, portadaUrl, isbn, zona, estante, stock, minimo, estado }.
// Van ordenados por zona y estante.
export async function obtenerEjemplares ({ busqueda = '', zona = TODAS_ZONAS, estado = TODOS_ESTADOS_DEPOSITO, pagina = 1, porPagina = POR_PAGINA } = {}) {
    const texto = normalizar(busqueda);
    const claveEstado = claveDeEstado(estado);

    const lista = (await pedirEjemplares())
        .filter(e => zona === TODAS_ZONAS || e.zona === zona)
        .filter(e => !claveEstado || e.estado === claveEstado)
        .filter(e => !texto || normalizar(`${e.titulo} ${e.isbn} ${e.zona} ${e.estante ?? ''}`).includes(texto))
        .sort((a, b) => posicionDeZona(a.zona) - posicionDeZona(b.zona) || a.zona.localeCompare(b.zona, 'es')
            || String(a.estante ?? '').localeCompare(String(b.estante ?? ''), 'es', { numeric: true }) || a.titulo.localeCompare(b.titulo, 'es'));

    const total = lista.length;
    const totalPaginas = Math.max(1, Math.ceil(total / porPagina));
    const paginaActual = Math.min(Math.max(1, pagina), totalPaginas);
    const desde = (paginaActual - 1) * porPagina;

    return { filas: lista.slice(desde, desde + porPagina), total, pagina: paginaActual, totalPaginas };
}
