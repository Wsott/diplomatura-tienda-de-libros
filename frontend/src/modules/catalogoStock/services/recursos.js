import { BASE_URL } from '../../../config/api';
import { construirLibro } from '../models/libro';
import { construirMovimiento } from '../models/movimientoStock';
import { construirCategoria, construirRegistro } from '../models/registroCatalogo';

// Pedidos de datos (GET) que necesita el modulo de catalogo y stock. Cada modulo hace su propio fetch.
// La URL se arma como BASE_URL + recurso (ver src/config/api.js): con una API real solo cambia BASE_URL.

// GET de una lista del recurso indicado ('libros', 'autores'...). Lanza un Error con `mensaje` si falla.
async function pedirLista (recurso, mensaje) {
    const respuesta = await fetch(`${BASE_URL}/${recurso}`);
    if (!respuesta.ok) throw new Error(mensaje);
    return respuesta.json();
}

// Libros vigentes (los eliminados no estan) con su stock real. Devuelve [Libro] (ver models/libro.js).
// El stock de cada libro ya incluye los movimientos historicos (los de movimientosStock): hoy no se pueden registrar
// movimientos nuevos (la app es de solo lectura), asi que no hay nada mas que sumar. Con un backend, este pedido
// devolveria el stock ya calculado.
export async function pedirLibros () {
    const crudos = await pedirLista('libros', 'No se pudieron cargar los libros');
    return crudos.map(construirLibro).filter(l => !l.eliminado);
}

// Autores vigentes: [{ id, nombre }]
export async function pedirAutores () {
    const crudos = await pedirLista('autores', 'No se pudieron cargar los autores');
    return crudos.map(construirRegistro).filter(a => !a.eliminado);
}

// Editoriales vigentes: [{ id, nombre }]
export async function pedirEditoriales () {
    const crudos = await pedirLista('editoriales', 'No se pudieron cargar las editoriales');
    return crudos.map(construirRegistro).filter(e => !e.eliminado);
}

// Categorias vigentes: [{ id, nombre, imagenUrl }]
export async function pedirCategorias () {
    const crudos = await pedirLista('categorias', 'No se pudieron cargar las categorias');
    return crudos.map(construirCategoria).filter(c => !c.eliminado);
}

// Movimientos de stock vigentes. Devuelve [Movimiento] (ver models/movimientoStock.js).
export async function pedirMovimientos () {
    const crudos = await pedirLista('movimientosStock', 'No se pudieron cargar los movimientos de stock');
    return crudos.map(construirMovimiento).filter(m => !m.eliminado);
}
