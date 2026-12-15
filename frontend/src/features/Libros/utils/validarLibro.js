import { ESTADOS_LIBRO, IDIOMAS } from './catalogos';
import { mananaISO } from '../../../shared/utils/formato';

// Deja solo los numeros de un ISBN: '978-987-762-403-9' -> '9789877624039'
export const limpiarIsbn = (isbn) => String(isbn ?? '').replace(/[\s-]/g, '');

// Valida los datos del formulario de un libro. Devuelve { campo: 'mensaje' }; si esta vacio, todo esta bien.
// Los valores llegan como texto (tal cual los escribe el usuario). Recibe:
// - datos: { titulo, autorId, editorialId, categoriaId, isbn, idioma, paginas, fechaPublicacion, precio, precioOferta,
//            stockInicial, stockMinimo, pasillo, estante, estado, enPreventa, fechaSalida }
// - opciones: { editando, isbnsOcupados } -> `editando` evita pedir el stock inicial (no se edita) e
//   `isbnsOcupados` es la lista de ISBN de los demas libros, para no repetir.
// La usan la api (para no aceptar datos malos) y el formulario (para mostrar los errores).
export function validarLibro (datos, { editando = false, isbnsOcupados = [] } = {}) {
    const errores = {};

    if (!datos.titulo?.trim()) errores.titulo = 'Escribí el título';
    else if (datos.titulo.trim().length > 150) errores.titulo = 'El título es demasiado largo (máximo 150 caracteres)';

    if (!datos.autorId) errores.autorId = 'Elegí el autor';
    if (!datos.editorialId) errores.editorialId = 'Elegí la editorial';
    if (!datos.categoriaId) errores.categoriaId = 'Elegí la categoría';

    const isbn = limpiarIsbn(datos.isbn);
    if (!isbn) errores.isbn = 'Escribí el ISBN';
    else if (!/^\d{10}(\d{3})?$/.test(isbn)) errores.isbn = 'El ISBN debe tener 10 o 13 números';
    else if (isbnsOcupados.includes(isbn)) errores.isbn = 'Ya existe un libro con ese ISBN';

    if (!IDIOMAS.includes(datos.idioma)) errores.idioma = 'Elegí el idioma';

    if (String(datos.paginas ?? '').trim() === '') errores.paginas = 'Indicá la cantidad de páginas';
    else if (!Number.isInteger(Number(datos.paginas)) || Number(datos.paginas) <= 0) errores.paginas = 'Las páginas deben ser un número entero mayor a 0';

    if (!datos.fechaPublicacion) errores.fechaPublicacion = 'Indicá la fecha de publicación';

    if (datos.sinopsis && datos.sinopsis.length > 1500) errores.sinopsis = 'La sinopsis es demasiado larga (máximo 1500 caracteres)';

    const precio = Number(datos.precio);
    if (String(datos.precio ?? '').trim() === '') errores.precio = 'Indicá el precio';
    else if (!Number.isFinite(precio) || precio < 0) errores.precio = 'El precio no puede ser negativo';

    if (String(datos.precioOferta ?? '').trim() !== '') {
        const oferta = Number(datos.precioOferta);
        if (!Number.isFinite(oferta) || oferta < 0) errores.precioOferta = 'El precio en oferta no puede ser negativo';
        else if (!errores.precio && oferta > precio) errores.precioOferta = 'La oferta no puede superar al precio';
    }

    if (!editando) {
        if (String(datos.stockInicial ?? '').trim() === '') errores.stockInicial = 'Indicá el stock inicial';
        else if (!Number.isInteger(Number(datos.stockInicial)) || Number(datos.stockInicial) < 0) errores.stockInicial = 'Debe ser un entero de 0 o más';
    }
    if (String(datos.stockMinimo ?? '').trim() === '') errores.stockMinimo = 'Indicá el stock mínimo';
    else if (!Number.isInteger(Number(datos.stockMinimo)) || Number(datos.stockMinimo) < 0) errores.stockMinimo = 'Debe ser un entero de 0 o más';

    if ((datos.pasillo ?? '').trim().length > 10) errores.pasillo = 'Máximo 10 caracteres';
    if ((datos.estante ?? '').trim().length > 10) errores.estante = 'Máximo 10 caracteres';

    if (!ESTADOS_LIBRO[datos.estado]) errores.estado = 'Elegí el estado';

    // La fecha de salida solo existe en las preventas y siempre es futura (desde manana)
    if (datos.enPreventa) {
        if (!datos.fechaSalida) errores.fechaSalida = 'Indicá la fecha de salida de la preventa';
        else if (datos.fechaSalida < mananaISO()) errores.fechaSalida = 'La fecha de salida debe ser futura';
    }

    return errores;
}
