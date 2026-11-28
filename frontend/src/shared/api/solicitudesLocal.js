import { useSyncExternalStore } from 'react';

// Reclamos y devoluciones (solicitudes) hechos desde la aplicacion.
// Todavia no hay base de datos: se guardan en el localStorage del navegador, encima de public/json/solicitudes.json:
//   solicitudesCreadas   [solicitud]      las que se registraron desde la app
//   solicitudesEditadas  { [id]: solicitud }  version completa de las que se modificaron (sean del json o creadas)
// Cuando exista el backend, este archivo se reemplaza por llamadas a la api y el resto de la app no cambia.
const CLAVE_CREADAS = 'solicitudesCreadas';
const CLAVE_EDITADAS = 'solicitudesEditadas';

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
        if (evento.key === CLAVE_CREADAS || evento.key === CLAVE_EDITADAS || evento.key === null) avisarCambio();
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

// Solicitudes registradas desde la app: [solicitud]
export const leerSolicitudesCreadas = () => leer(CLAVE_CREADAS, [], Array.isArray);

// Solicitudes modificadas: { [id]: solicitud completa }
export const leerSolicitudesEditadas = () => leer(CLAVE_EDITADAS, {}, v => v && typeof v === 'object' && !Array.isArray(v));

// Guarda una solicitud nueva y avisa a quienes estan mirando
export function guardarSolicitudCreada (solicitud) {
    escribir(CLAVE_CREADAS, [...leerSolicitudesCreadas(), solicitud]);
    avisarCambio();
}

// Guarda la version completa de una solicitud modificada (reemplaza la anterior) y avisa
export function guardarSolicitudEditada (solicitud) {
    escribir(CLAVE_EDITADAS, { ...leerSolicitudesEditadas(), [solicitud.id]: solicitud });
    avisarCambio();
}

const suscribir = (oyente) => {
    oyentes.add(oyente);
    return () => oyentes.delete(oyente);
};

// Devuelve un numero que cambia cada vez que se crea o modifica una solicitud (en esta u otra pestana).
// Se usa como dependencia al armar la funcion que pide los datos: asi useAsync vuelve a pedirlos.
export function useVersionSolicitudes () {
    return useSyncExternalStore(suscribir, () => version);
}
