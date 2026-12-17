import { BASE_URL } from '../../../config/api';
import { construirPromocion } from '../models/promocion';

// Pedidos de datos (GET) que necesita el modulo de promociones. Cada modulo hace su propio fetch.
// La URL se arma como BASE_URL + recurso (ver src/config/api.js): con una API real solo cambia BASE_URL.

// GET de una lista del recurso indicado ('libros', 'autores'...). Lanza un Error con `mensaje` si falla.
async function pedirLista (recurso, mensaje) {
    const respuesta = await fetch(`${BASE_URL}/${recurso}`);
    if (!respuesta.ok) throw new Error(mensaje);
    return respuesta.json();
}

// Todas las promociones vigentes (las eliminadas no estan). Devuelve [Promocion] (ver models/promocion.js).
// Cuando exista el backend, los filtros pasarian a ser parametros de la url.
export async function pedirPromociones () {
    const crudas = await pedirLista('promociones', 'No se pudieron cargar las promociones');
    return crudas.map(construirPromocion).filter(p => !p.eliminado);
}

// Libros vigentes, tal como vienen del recurso (solo se usan id, titulo, autorId, categoriaId, portadaUrl y precio).
export async function pedirLibros () {
    const libros = await pedirLista('libros', 'No se pudieron cargar los libros');
    return libros.filter(l => !l.eliminado);
}

// Autores vigentes: [{ id, nombre }]
export async function pedirAutores () {
    const autores = await pedirLista('autores', 'No se pudieron cargar los autores');
    return autores.filter(a => !a.eliminado);
}

// Categorias vigentes: [{ id, nombre, imagenUrl }]
export async function pedirCategorias () {
    const categorias = await pedirLista('categorias', 'No se pudieron cargar las categorias');
    return categorias.filter(c => !c.eliminado);
}
