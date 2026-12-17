import { BASE_URL } from '../../../config/api';

// Pedidos de datos (GET) que necesita el deposito. Cada modulo hace su propio fetch.
// La URL se arma como BASE_URL + recurso (ver src/config/api.js): con una API real solo cambia BASE_URL.

// GET de una lista del recurso indicado ('libros', 'autores'...), sin las filas eliminadas (borrado logico).
// Lanza un Error con `mensaje` si falla.
async function pedirLista (recurso, mensaje) {
    const respuesta = await fetch(`${BASE_URL}/${recurso}`);
    if (!respuesta.ok) throw new Error(mensaje);
    const filas = await respuesta.json();
    return filas.filter(f => !f.eliminado);
}

// Libros vigentes con su stock (ver nota en catalogoStock: los movimientos historicos ya estan sumados).
export const pedirLibros = () => pedirLista('libros', 'No se pudieron cargar los libros');

// Autores vigentes: [{ id, nombre }]
export const pedirAutores = () => pedirLista('autores', 'No se pudieron cargar los autores');
