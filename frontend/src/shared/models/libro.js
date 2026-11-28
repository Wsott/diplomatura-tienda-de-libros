/**
 * @typedef {Object} Libro
 * @property {number} id
 * @property {string} titulo
 * @property {number} autorId
 * @property {number} editorialId
 * @property {number} categoriaId
 * @property {string} isbn
 * @property {string} idioma
 * @property {number} paginas
 * @property {string} fechaPublicacion  'AAAA-MM-DD'
 * @property {string} sinopsis
 * @property {string} portadaUrl
 * @property {string[]} imagenesUrl
 * @property {number} precio
 * @property {number|null} precioOferta
 * @property {number|null} promocionId
 * @property {{actual:number, minimo:number, ubicacion:{zona:string|null, estante:string|null}|null}} stock
 * @property {'publicado'|'borrador'|'baja'} estado
 * @property {boolean} enPreventa
 * @property {string|null} fechaSalida
 * @property {boolean} esNovedad
 * @property {boolean} masVendido
 * @property {string} fechaCreacion
 * @property {boolean} eliminado  borrado logico
 */

// Arma un Libro a partir de datos crudos (libros.json, o lo que devuelva el backend).
// Recibe un objeto cualquiera y devuelve un Libro con todos los campos presentes y del tipo correcto.
export function construirLibro (d) {
    return {
        id: d.id,
        titulo: d.titulo ?? '',
        autorId: d.autorId ?? null,
        editorialId: d.editorialId ?? null,
        categoriaId: d.categoriaId ?? null,
        isbn: d.isbn ?? '',
        idioma: d.idioma ?? 'Español',
        paginas: Number(d.paginas ?? 0),
        fechaPublicacion: d.fechaPublicacion ?? '',
        sinopsis: d.sinopsis ?? '',
        portadaUrl: d.portadaUrl ?? '',
        imagenesUrl: d.imagenesUrl ?? [],
        precio: Number(d.precio ?? 0),
        precioOferta: d.precioOferta ?? null,
        promocionId: d.promocionId ?? null,
        stock: {
            actual: Number(d.stock?.actual ?? 0),
            minimo: Number(d.stock?.minimo ?? 0),
            ubicacion: d.stock?.ubicacion ?? null,
        },
        estado: d.estado ?? 'publicado',
        enPreventa: Boolean(d.enPreventa),
        fechaSalida: d.fechaSalida ?? null,
        esNovedad: Boolean(d.esNovedad),
        masVendido: Boolean(d.masVendido),
        fechaCreacion: d.fechaCreacion ?? new Date().toISOString(),
        eliminado: d.eliminado === true,
    };
}
