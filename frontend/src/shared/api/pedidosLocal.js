import { useSyncExternalStore } from 'react';

// Cambios hechos a los pedidos desde la aplicacion (completar una etapa, mandar un mensaje al cliente).
// Todavia no hay base de datos: se guardan en el localStorage del navegador como un objeto
// { [idPedido]: cambios } que se aplica encima de public/json/pedidos.json. Los `cambios` de un pedido son:
//   estado               nuevo estado del pedido
//   pagoEstado           'pagado' si se confirmo el pago desde la app
//   historial            [{ estado, fecha, usuarioId, nota? }] pasos nuevos que se suman al historial
//   envio                { empresa, codigoSeguimiento, fechaEstimada } datos del envio, si es a domicilio
//   mensajes             [{ id, tipo, texto, fecha, usuarioId }] mensajes dejados para el cliente
//   stockReservado       true cuando ya se descontaron del stock los libros del pedido
//   ultimaActualizacion  fecha ISO del ultimo cambio
// Cuando exista el backend, este archivo se reemplaza por llamadas a la api y el resto de la app no cambia.
const CLAVE = 'pedidosCambios';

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
        if (evento.key === CLAVE || evento.key === null) avisarCambio();
    });
}

// Cambios guardados: { [idPedido]: cambios }. Si no hay nada, o el contenido esta roto, devuelve un objeto vacio.
export function leerCambiosPedidos () {
    try {
        const guardado = localStorage.getItem(CLAVE);
        const objeto = guardado ? JSON.parse(guardado) : {};
        return objeto && typeof objeto === 'object' && !Array.isArray(objeto) ? objeto : {};
    } catch {
        return {};
    }
}

// Guarda los cambios completos de un pedido (reemplazan a los que hubiera) y avisa a quienes estan mirando.
// Lanza un Error si el navegador no deja guardar (localStorage bloqueado o lleno).
export function guardarCambiosPedido (id, cambios) {
    try {
        localStorage.setItem(CLAVE, JSON.stringify({ ...leerCambiosPedidos(), [id]: cambios }));
    } catch {
        throw new Error('No se pudo guardar el cambio en este navegador');
    }
    avisarCambio();
}

const suscribir = (oyente) => {
    oyentes.add(oyente);
    return () => oyentes.delete(oyente);
};

// Devuelve un numero que cambia cada vez que se modifica un pedido (en esta u otra pestana).
// Se usa como dependencia al armar la funcion que pide los datos: asi useAsync vuelve a pedirlos.
export function useVersionPedidos () {
    return useSyncExternalStore(suscribir, () => version);
}
