import { useSyncExternalStore } from 'react';

// Movimientos de stock registrados desde la aplicacion.
// Todavia no hay base de datos: se guardan en el localStorage del navegador, como una lista de movimientos
// con la misma forma que los de public/json/movimientosStock.json. Cuando exista el backend, este archivo
// se reemplaza por llamadas a la api y el resto de la app no cambia.
const CLAVE = 'movimientosStock';

// Funciones que quieren enterarse cuando se guarda un movimiento (las usa useSyncExternalStore)
const oyentes = new Set();

// Numero que sube cada vez que cambian los movimientos. Los hooks lo usan para volver a pedir sus datos.
let version = 0;

function avisarCambio () {
    version += 1;
    oyentes.forEach(oyente => oyente());
}

// Si otra pestana del navegador guarda un movimiento, tambien nos enteramos (key null = se borro todo el localStorage)
if (typeof window !== 'undefined') {
    window.addEventListener('storage', (evento) => {
        if (evento.key === CLAVE || evento.key === null) avisarCambio();
    });
}

// Lista de movimientos guardados. Si no hay nada, o el contenido esta roto, devuelve una lista vacia.
export function leerMovimientosLocales () {
    try {
        const guardado = localStorage.getItem(CLAVE);
        const lista = guardado ? JSON.parse(guardado) : [];
        return Array.isArray(lista) ? lista : [];
    } catch {
        return [];
    }
}

// Agrega un movimiento a la lista guardada y avisa a quienes estan mirando.
// Lanza un Error si el navegador no deja guardar (por ejemplo, localStorage bloqueado o lleno).
export function guardarMovimientoLocal (movimiento) {
    try {
        localStorage.setItem(CLAVE, JSON.stringify([...leerMovimientosLocales(), movimiento]));
    } catch {
        throw new Error('No se pudo guardar el movimiento en este navegador');
    }
    avisarCambio();
}

const suscribir = (oyente) => {
    oyentes.add(oyente);
    return () => oyentes.delete(oyente);
};

// Devuelve un numero que cambia cada vez que se registra un movimiento (en esta u otra pestana).
// Se usa como dependencia al armar la funcion que pide los datos: asi useAsync vuelve a pedirlos.
export function useVersionMovimientos () {
    return useSyncExternalStore(suscribir, () => version);
}
