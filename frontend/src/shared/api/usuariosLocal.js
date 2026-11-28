import { useSyncExternalStore } from 'react';

// Usuarios internos tocados desde la aplicacion. Todavia no hay base de datos: se guardan en el localStorage
// del navegador y se aplican encima de public/json/usuarios.json:
// - creados: lista de usuarios nuevos.
// - editados: { [idUsuario]: usuario } con la version editada completa (incluye activar / desactivar), que reemplaza a la original.
// Cada usuario guardado lleva todos sus campos, incluida la contrasena (solo es una maqueta: el backend tendra que guardarla con hash).
// Cuando exista el backend, este archivo se reemplaza por llamadas a la api y el resto de la app no cambia.
const CLAVE_CREADOS = 'usuariosCreados';
const CLAVE_EDITADOS = 'usuariosEditados';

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
        if (evento.key === CLAVE_CREADOS || evento.key === CLAVE_EDITADOS || evento.key === null) avisarCambio();
    });
}

// Lee una clave del localStorage. Si no hay nada, o el contenido esta roto, devuelve `vacio`.
function leer (clave, vacio, esValido) {
    try {
        const guardado = localStorage.getItem(clave);
        const valor = guardado ? JSON.parse(guardado) : vacio;
        return esValido(valor) ? valor : vacio;
    } catch {
        return vacio;
    }
}

// Lista de usuarios creados desde la app.
export function leerUsuariosCreados () {
    return leer(CLAVE_CREADOS, [], Array.isArray);
}

// Versiones editadas: { [id]: usuario }.
export function leerUsuariosEditados () {
    return leer(CLAVE_EDITADOS, {}, v => v && typeof v === 'object' && !Array.isArray(v));
}

// Agrega un usuario nuevo y avisa a quienes estan mirando.
// Lanza un Error si el navegador no deja guardar (localStorage bloqueado o lleno).
export function guardarUsuarioCreado (usuario) {
    try {
        localStorage.setItem(CLAVE_CREADOS, JSON.stringify([...leerUsuariosCreados(), usuario]));
    } catch {
        throw new Error('No se pudo guardar el usuario en este navegador');
    }
    avisarCambio();
}

// Guarda la version editada de un usuario (reemplaza a la original, sea del json o creada en la app) y avisa.
// Lanza un Error si el navegador no deja guardar.
export function guardarUsuarioEditado (usuario) {
    try {
        localStorage.setItem(CLAVE_EDITADOS, JSON.stringify({ ...leerUsuariosEditados(), [usuario.id]: usuario }));
    } catch {
        throw new Error('No se pudo guardar el cambio en este navegador');
    }
    avisarCambio();
}

const suscribir = (oyente) => {
    oyentes.add(oyente);
    return () => oyentes.delete(oyente);
};

// Devuelve un numero que cambia cada vez que se modifica un usuario (en esta u otra pestana).
// Se usa como dependencia al armar la funcion que pide los datos: asi useAsync vuelve a pedirlos.
export function useVersionUsuarios () {
    return useSyncExternalStore(suscribir, () => version);
}
