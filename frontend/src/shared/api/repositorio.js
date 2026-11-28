import { useSyncExternalStore } from 'react';

// Repositorio generico: guarda UNA lista por entidad en el localStorage del navegador.
// - La primera vez que se pide, la lista se siembra desde el json de public/json (cada fila pasa por la fabrica).
// - Despues solo se lee y se escribe esa lista: no hay una lista "original" y otra "editada".
// - Borrar es logico: la fila queda guardada con `eliminado: true` y las consultas la esconden.
// Cuando exista el backend, solo cambia este archivo (o cada repositorio): el resto de la app no se entera.

// Todos los repositorios creados. Sirve para enterarse de cambios hechos en otra pestana.
const repositorios = [];

if (typeof window !== 'undefined') {
    window.addEventListener('storage', (evento) => {
        // key null = se borro todo el localStorage
        repositorios.forEach(r => { if (evento.key === null || evento.key === r.clave) r.avisarCambio(); });
    });
}

// Error comun cuando el navegador no deja guardar (localStorage bloqueado o lleno)
const errorDeGuardado = () => new Error('No se pudo guardar el cambio en este navegador');

// Crea el repositorio de una entidad.
// Recibe { clave, urlJson, fabrica, siembra? }:
// - clave: nombre bajo el que se guarda la lista en localStorage (ej. 'gastos').
// - urlJson: archivo con los datos de partida (ej. '/json/gastos.json').
// - fabrica: funcion (datosCrudos) => entidad, que ordena y completa los campos (ver shared/models).
// - siembra: (opcional) funcion (entidad) => entidad que se aplica solo a las filas del json (ej. marcar historicos).
// Devuelve { clave, listar, obtener, crear, guardar, actualizar, eliminar, avisarCambio, useVersion }.
export function crearRepositorio ({ clave, urlJson, fabrica, siembra = (x) => x }) {
    // Funciones que quieren enterarse cuando hay un cambio (las usa useSyncExternalStore)
    const oyentes = new Set();
    // Numero que sube cada vez que cambia algo. Los hooks lo usan para volver a pedir sus datos.
    // Va dentro de un objeto (y no en una variable suelta) para que el React Compiler no separe la funcion
    // que lo lee de su ambito: con una variable que se reasigna, esa funcion queda sin acceso a ella.
    const contador = { version: 0 };
    // Promesa de la siembra, para pedir el json una sola vez aunque lo pidan varios a la vez
    let sembrando = null;

    const avisarCambio = () => {
        contador.version += 1;
        oyentes.forEach(oyente => oyente());
    };

    // Lee la lista guardada. Devuelve null si no hay nada o el contenido esta roto (asi se sabe que falta sembrar).
    const leerGuardada = () => {
        try {
            const guardado = localStorage.getItem(clave);
            const lista = guardado ? JSON.parse(guardado) : null;
            return Array.isArray(lista) ? lista : null;
        } catch {
            return null;
        }
    };

    // Guarda la lista completa. Lanza un Error si el navegador no deja.
    const escribir = (lista) => {
        try {
            localStorage.setItem(clave, JSON.stringify(lista));
        } catch {
            throw errorDeGuardado();
        }
    };

    // Asegura que la lista exista en localStorage: si falta, la pide al json y la guarda (sin avisar cambio).
    const iniciar = async () => {
        if (leerGuardada()) return;
        sembrando ??= (async () => {
            const respuesta = await fetch(urlJson);
            if (!respuesta.ok) throw new Error(`No se pudo cargar ${urlJson}`);
            const crudos = await respuesta.json();
            // Si mientras tanto alguien guardo algo, se respeta lo guardado
            if (!leerGuardada()) escribir(crudos.map(fila => siembra(fabrica(fila))));
        })().finally(() => { sembrando = null; });
        await sembrando;
    };

    // Lista guardada completa (con eliminados), ya sembrada
    const leerTodo = async () => {
        await iniciar();
        return leerGuardada() ?? [];
    };

    // Todas las filas que no estan eliminadas. Con `incluirEliminados: true` trae tambien las borradas.
    const listar = async ({ incluirEliminados = false } = {}) => {
        const todo = await leerTodo();
        return incluirEliminados ? todo : todo.filter(x => !x.eliminado);
    };

    // Una fila por su id, o undefined si no existe o esta eliminada.
    const obtener = async (id) => (await listar()).find(x => x.id === id);

    // Agrega una fila nueva. El id es el siguiente al mayor que exista (contando tambien las eliminadas,
    // para no reusar un id). Devuelve la fila guardada.
    const crear = async (datos) => {
        const todo = await leerTodo();
        const entidad = fabrica({ ...datos, id: Math.max(0, ...todo.map(x => x.id)) + 1 });
        escribir([...todo, entidad]);
        avisarCambio();
        return entidad;
    };

    // Reemplaza la fila que tenga el mismo id (o la agrega si no esta). Devuelve la fila guardada.
    const guardar = async (entidad) => {
        const todo = await leerTodo();
        const nueva = fabrica(entidad);
        const existe = todo.some(x => x.id === nueva.id);
        escribir(existe ? todo.map(x => (x.id === nueva.id ? nueva : x)) : [...todo, nueva]);
        avisarCambio();
        return nueva;
    };

    // Cambia algunos campos de una fila existente y la guarda. Lanza un Error si no existe.
    const actualizar = async (id, cambios) => {
        const actual = (await leerTodo()).find(x => x.id === id);
        if (!actual) throw new Error('El registro no existe');
        return guardar({ ...actual, ...cambios, id });
    };

    // Borrado logico: marca la fila con `eliminado: true`. Lanza un Error si no existe.
    const eliminar = (id) => actualizar(id, { eliminado: true });

    const suscribir = (oyente) => {
        oyentes.add(oyente);
        return () => oyentes.delete(oyente);
    };

    // Hook: devuelve un numero que cambia cada vez que se toca esta lista (en esta u otra pestana).
    // Se usa como dependencia al armar la funcion que pide los datos: asi useAsync vuelve a pedirlos.
    // La funcion que lee el contador se define aca afuera (no adentro del hook): el React Compiler saca a nivel de
    // modulo las funciones sueltas de un hook y esta quedaria sin acceso a `contador`. Por eso el hook tambien
    // lleva 'use no memo': no tiene nada que optimizar.
    const leerVersion = () => contador.version;
    const useVersion = () => {
        'use no memo';
        return useSyncExternalStore(suscribir, leerVersion);
    };

    const repositorio = { clave, listar, obtener, crear, guardar, actualizar, eliminar, avisarCambio, useVersion };
    repositorios.push(repositorio);
    return repositorio;
}
