import { repoAutores, repoCategorias, repoEditoriales, repoLibros } from './repositorios';

// Todos los libros vigentes (los eliminados no estan). Devuelve [Libro] (ver shared/models/libro.js).
// El stock es el de partida (`stock.actual` sin movimientos): para el stock real ver librosConStock.js.
export const obtenerLibrosBase = () => repoLibros.listar();

// Autores: [{ id, nombre }]
export const obtenerAutores = () => repoAutores.listar();

// Editoriales: [{ id, nombre }]
export const obtenerEditoriales = () => repoEditoriales.listar();

// Categorias: [{ id, nombre, imagenUrl }]
export const obtenerCategorias = () => repoCategorias.listar();
