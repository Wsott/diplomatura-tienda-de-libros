import { leerLibrosCreados, leerLibrosEditados, leerRegistrosCreados } from './librosLocal';

// Pide un json de public/json. Cuando exista el backend, solo hay que cambiar estas funciones.
async function pedirJson (nombre) {
    const respuesta = await fetch(`/json/${nombre}.json`);
    if (!respuesta.ok) throw new Error(`No se pudo cargar ${nombre}`);
    return respuesta.json();
}

// Todos los libros vigentes: los de libros.json y los creados en la app, con las ediciones aplicadas.
// El stock es el de partida (`stock.actual` sin movimientos): para el stock real ver librosConStock.js.
export async function obtenerLibrosBase () {
    const editados = leerLibrosEditados();
    return [...await pedirJson('libros'), ...leerLibrosCreados()].map(l => editados[l.id] ?? l);
}

// Autores: [{ id, nombre }] (los del json y los creados en la app)
export async function obtenerAutores () {
    return [...await pedirJson('autores'), ...leerRegistrosCreados('autores')];
}

// Editoriales: [{ id, nombre }] (las del json y las creadas en la app)
export async function obtenerEditoriales () {
    return [...await pedirJson('editoriales'), ...leerRegistrosCreados('editoriales')];
}

// Categorias: [{ id, nombre, imagenUrl }] (las del json y las creadas en la app)
export async function obtenerCategorias () {
    return [...await pedirJson('categorias'), ...leerRegistrosCreados('categorias')];
}
