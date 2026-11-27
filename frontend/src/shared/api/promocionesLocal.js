import { useSyncExternalStore } from 'react';

// Promociones tocadas desde la aplicacion. Todavia no hay base de datos: se guardan en el localStorage
// del navegador y se aplican encima de public/json/promociones.json:
// - estados: { [idPromocion]: 'finalizada' | 'cancelada' } con los cambios de estado (parar, cancelar).
// - creadas: lista de promociones nuevas, con la misma forma que las de promociones.json.
// - editadas: { [idPromocion]: promocion } con la version editada completa, que reemplaza a la original.
// Cuando exista el backend, este archivo se reemplaza por llamadas a la api y el resto de la app no cambia.
const CLAVE = 'promocionesEstado';
const CLAVE_CREADAS = 'promocionesCreadas';
const CLAVE_EDITADAS = 'promocionesEditadas';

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
        if (evento.key === CLAVE || evento.key === CLAVE_CREADAS || evento.key === CLAVE_EDITADAS || evento.key === null) avisarCambio();
    });
}

// Estados guardados: { [id]: estado }. Si no hay nada, o el contenido esta roto, devuelve un objeto vacio.
export function leerEstadosPromociones () {
    try {
        const guardado = localStorage.getItem(CLAVE);
        const objeto = guardado ? JSON.parse(guardado) : {};
        return objeto && typeof objeto === 'object' && !Array.isArray(objeto) ? objeto : {};
    } catch {
        return {};
    }
}

// Guarda el nuevo estado de una promocion y avisa a quienes estan mirando.
// Lanza un Error si el navegador no deja guardar (localStorage bloqueado o lleno).
export function guardarEstadoPromocion (id, estado) {
    try {
        localStorage.setItem(CLAVE, JSON.stringify({ ...leerEstadosPromociones(), [id]: estado }));
    } catch {
        throw new Error('No se pudo guardar el cambio en este navegador');
    }
    avisarCambio();
}

// Lista de promociones creadas desde la app. Si no hay nada, o el contenido esta roto, devuelve una lista vacia.
export function leerPromocionesCreadas () {
    try {
        const guardado = localStorage.getItem(CLAVE_CREADAS);
        const lista = guardado ? JSON.parse(guardado) : [];
        return Array.isArray(lista) ? lista : [];
    } catch {
        return [];
    }
}

// Agrega una promocion nueva a la lista guardada y avisa a quienes estan mirando.
// Lanza un Error si el navegador no deja guardar (localStorage bloqueado o lleno).
export function guardarPromocionCreada (promocion) {
    try {
        localStorage.setItem(CLAVE_CREADAS, JSON.stringify([...leerPromocionesCreadas(), promocion]));
    } catch {
        throw new Error('No se pudo guardar la promoción en este navegador');
    }
    avisarCambio();
}

// Versiones editadas: { [id]: promocion }. Si no hay nada, o el contenido esta roto, devuelve un objeto vacio.
export function leerPromocionesEditadas () {
    try {
        const guardado = localStorage.getItem(CLAVE_EDITADAS);
        const objeto = guardado ? JSON.parse(guardado) : {};
        return objeto && typeof objeto === 'object' && !Array.isArray(objeto) ? objeto : {};
    } catch {
        return {};
    }
}

// Guarda la version editada de una promocion (reemplaza a la original, sea del json o creada en la app) y avisa.
// Lanza un Error si el navegador no deja guardar (localStorage bloqueado o lleno).
export function guardarPromocionEditada (promocion) {
    try {
        localStorage.setItem(CLAVE_EDITADAS, JSON.stringify({ ...leerPromocionesEditadas(), [promocion.id]: promocion }));
    } catch {
        throw new Error('No se pudo guardar el cambio en este navegador');
    }
    avisarCambio();
}

const suscribir = (oyente) => {
    oyentes.add(oyente);
    return () => oyentes.delete(oyente);
};

// Devuelve un numero que cambia cada vez que se modifica una promocion (en esta u otra pestana).
// Se usa como dependencia al armar la funcion que pide los datos: asi useAsync vuelve a pedirlos.
export function useVersionPromociones () {
    return useSyncExternalStore(suscribir, () => version);
}
