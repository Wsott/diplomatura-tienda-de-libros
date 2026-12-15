// Corta una lista en paginas. Recibe la lista ya filtrada y ordenada, la pagina pedida (empieza en 1) y cuantas
// filas entran por pagina. Si la pagina se pasa del final (o es menor a 1) se corrige a la mas cercana.
// Devuelve { filas, total, pagina, totalPaginas }: las filas de esa pagina, cuantas hay en total, la pagina
// realmente devuelta y cuantas paginas hay (minimo 1, aunque la lista este vacia).
// Con un backend, esto lo haria el servidor y la respuesta tendria la misma forma.
export function paginar (lista, pagina, porPagina) {
    const total = lista.length;
    const totalPaginas = Math.max(1, Math.ceil(total / porPagina));
    const paginaActual = Math.min(Math.max(1, pagina), totalPaginas);
    const desde = (paginaActual - 1) * porPagina;
    return { filas: lista.slice(desde, desde + porPagina), total, pagina: paginaActual, totalPaginas };
}
