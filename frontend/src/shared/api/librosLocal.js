import { useSyncExternalStore } from 'react';

// Libros, autores, editoriales y categorias dados de alta o modificados desde la aplicacion.
// Todavia no hay base de datos: se guardan en el localStorage del navegador, encima de los json de public/json:
//   librosCreados      [libro]              libros nuevos
//   librosEditados     { [id]: libro }      version completa de los libros modificados (sean del json o creados)
//   autoresCreados / editorialesCreadas / categoriasCreadas   [{ id, nombre, ... }]
// Cuando exista el backend, este archivo se reemplaza por llamadas a la api y el resto de la app no cambia.
const CLAVES = {
    libros: 'librosCreados',
    autores: 'autoresCreados',
    editoriales: 'editorialesCreadas',
    categorias: 'categoriasCreadas',
};
const CLAVE_EDITADOS = 'librosEditados';

// Funciones que quieren enterarse cuando hay un cambio (las usa useSyncExternalStore)
const oyentes = new Set();

// Numero que sube cada vez que cambia algo. Los hooks lo usan para volver a pedir sus datos.
let version = 0;

function avisarCambio () {
    version += 1;
    oyentes.forEach(oyente => oyente());
}

// Si otra pestana guarda un cambio, tambien nos enteramos (key null = se borro todo el localStorage)
if (typeof window !== 'undefined') {
    window.addEventListener('storage', (evento) => {
        if (evento.key === null || evento.key === CLAVE_EDITADOS || Object.values(CLAVES).includes(evento.key)) avisarCambio();
    });
}

// Lee un valor guardado como JSON. Si no hay nada, o esta roto, o no es del tipo esperado, devuelve `porDefecto`.
function leer (clave, porDefecto, esValido) {
    try {
        const guardado = localStorage.getItem(clave);
        const valor = guardado ? JSON.parse(guardado) : porDefecto;
        return esValido(valor) ? valor : porDefecto;
    } catch {
        return porDefecto;
    }
}

// Guarda un valor como JSON. Lanza un Error si el navegador no deja guardar (bloqueado o lleno).
function escribir (clave, valor) {
    try {
        localStorage.setItem(clave, JSON.stringify(valor));
    } catch {
        throw new Error('No se pudo guardar el cambio en este navegador');
    }
}

// Libros creados desde la app: [libro]
export const leerLibrosCreados = () => leer(CLAVES.libros, [], Array.isArray);

// Libros modificados: { [id]: libro completo }
export const leerLibrosEditados = () => leer(CLAVE_EDITADOS, {}, v => v && typeof v === 'object' && !Array.isArray(v));

// Guarda un libro nuevo y avisa a quienes estan mirando
export function guardarLibroCreado (libro) {
    escribir(CLAVES.libros, [...leerLibrosCreados(), libro]);
    avisarCambio();
}

// Guarda la version completa de un libro modificado (reemplaza la anterior) y avisa
export function guardarLibroEditado (libro) {
    escribir(CLAVE_EDITADOS, { ...leerLibrosEditados(), [libro.id]: libro });
    avisarCambio();
}

// Registros creados de un catalogo. `tipo` es 'autores', 'editoriales' o 'categorias'. Devuelve [{ id, nombre, ... }].
export const leerRegistrosCreados = (tipo) => leer(CLAVES[tipo], [], Array.isArray);

// Guarda un autor, editorial o categoria nuevo (segun `tipo`) y avisa
export function guardarRegistroCreado (tipo, registro) {
    escribir(CLAVES[tipo], [...leerRegistrosCreados(tipo), registro]);
    avisarCambio();
}

const suscribir = (oyente) => {
    oyentes.add(oyente);
    return () => oyentes.delete(oyente);
};

// Devuelve un numero que cambia cada vez que se crea o modifica un libro o un registro de catalogo (en esta u otra pestana).
// Se usa como dependencia al armar la funcion que pide los datos: asi useAsync vuelve a pedirlos.
export function useVersionLibros () {
    return useSyncExternalStore(suscribir, () => version);
}
