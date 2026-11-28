// Listas fijas del formulario de libros.

// Idiomas disponibles
export const IDIOMAS = ['Español', 'Inglés', 'Portugués', 'Francés', 'Italiano', 'Alemán', 'Otro'];

// Estados de publicacion: clave (la que se guarda) -> texto que se ve
export const ESTADOS_LIBRO = {
    publicado: 'Publicado',
    borrador: 'Borrador',
    baja: 'Baja',
};

// Los tres catalogos que se pueden ampliar desde el formulario. Cada uno dice como se llama una unidad
// (para los textos) y en que campo del libro se guarda el id.
export const REGISTROS = {
    autores:     { singular: 'autor',     articulo: 'el',  campo: 'autorId' },
    editoriales: { singular: 'editorial', articulo: 'la',  campo: 'editorialId' },
    categorias:  { singular: 'categoría', articulo: 'la',  campo: 'categoriaId' },
};
