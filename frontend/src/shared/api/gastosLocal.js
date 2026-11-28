import { useSyncExternalStore } from 'react';

// Gastos tocados desde la aplicacion. Todavia no hay base de datos: se guardan en el localStorage del navegador
// y se aplican encima de public/json/gastos.json:
// - creados: lista de gastos nuevos.
// - editados: { [idGasto]: gasto } con la version editada completa, que reemplaza a la original.
// - eliminados: lista de ids de gastos borrados (se ocultan, sean del json o creados en la app).
// Cuando exista el backend, este archivo se reemplaza por llamadas a la api y el resto de la app no cambia.
const CLAVE_CREADOS = 'gastosCreados';
const CLAVE_EDITADOS = 'gastosEditados';
const CLAVE_ELIMINADOS = 'gastosEliminados';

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
        if ([CLAVE_CREADOS, CLAVE_EDITADOS, CLAVE_ELIMINADOS, null].includes(evento.key)) avisarCambio();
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

// Guarda un valor en una clave y avisa a quienes estan mirando.
// Lanza un Error si el navegador no deja guardar (localStorage bloqueado o lleno).
function escribir (clave, valor) {
    try {
        localStorage.setItem(clave, JSON.stringify(valor));
    } catch {
        throw new Error('No se pudo guardar el cambio en este navegador');
    }
    avisarCambio();
}

// Lista de gastos creados desde la app.
export function leerGastosCreados () {
    return leer(CLAVE_CREADOS, [], Array.isArray);
}

// Versiones editadas: { [id]: gasto }.
export function leerGastosEditados () {
    return leer(CLAVE_EDITADOS, {}, v => v && typeof v === 'object' && !Array.isArray(v));
}

// Ids de los gastos eliminados.
export function leerGastosEliminados () {
    return leer(CLAVE_ELIMINADOS, [], Array.isArray);
}

// Agrega un gasto nuevo.
export function guardarGastoCreado (gasto) {
    escribir(CLAVE_CREADOS, [...leerGastosCreados(), gasto]);
}

// Guarda la version editada de un gasto (reemplaza a la original, sea del json o creada en la app).
export function guardarGastoEditado (gasto) {
    escribir(CLAVE_EDITADOS, { ...leerGastosEditados(), [gasto.id]: gasto });
}

// Marca un gasto como eliminado.
export function guardarGastoEliminado (id) {
    escribir(CLAVE_ELIMINADOS, [...leerGastosEliminados(), id]);
}

const suscribir = (oyente) => {
    oyentes.add(oyente);
    return () => oyentes.delete(oyente);
};

// Devuelve un numero que cambia cada vez que se modifica un gasto (en esta u otra pestana).
// Se usa como dependencia al armar la funcion que pide los datos: asi useAsync vuelve a pedirlos.
export function useVersionGastos () {
    return useSyncExternalStore(suscribir, () => version);
}
