import { BASE_URL } from '../../../config/api';

// Pedidos de datos (GET) que necesita el reporte de ventas. Cada modulo hace su propio fetch.
// La URL se arma como BASE_URL + recurso (ver src/config/api.js): con una API real solo cambia BASE_URL.

// GET de una lista del recurso indicado ('libros', 'autores'...), sin las filas eliminadas (borrado logico).
// Lanza un Error con `mensaje` si falla.
async function pedirLista (recurso, mensaje) {
    const respuesta = await fetch(`${BASE_URL}/${recurso}`);
    if (!respuesta.ok) throw new Error(mensaje);
    const filas = await respuesta.json();
    return filas.filter(f => !f.eliminado);
}

// Pedidos vigentes: la base de las ventas.
export const pedirPedidos = () => pedirLista('pedidos', 'No se pudieron cargar los pedidos');

// Libros vigentes (solo se usa la categoria de cada uno).
export const pedirLibros = () => pedirLista('libros', 'No se pudieron cargar los libros');

// Autores vigentes: [{ id, nombre }]
export const pedirAutores = () => pedirLista('autores', 'No se pudieron cargar los autores');

// Categorias vigentes: [{ id, nombre, imagenUrl }]
export const pedirCategorias = () => pedirLista('categorias', 'No se pudieron cargar las categorias');
