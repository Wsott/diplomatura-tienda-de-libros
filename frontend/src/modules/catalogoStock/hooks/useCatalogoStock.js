import { useCallback } from 'react';
import { useConsulta } from './useConsulta';
import { obtenerCatalogoStock, obtenerCategoriasStock } from '../services/catalogoStockService';

// Hooks del modulo: le dicen a useConsulta que funcion usar para pedir los datos.

// Una pagina del catalogo segun los filtros. Devuelve { datos, cargando, error }.
// useConsulta vuelve a pedir los datos cuando cambia la funcion que recibe; por eso se arma con
// useCallback: solo es "una funcion nueva" cuando cambian los filtros o la pagina.
// Mientras llega la respuesta de un cambio, `datos` conserva la pagina anterior (la tabla no parpadea).
export function useCatalogoStock (filtros, pagina) {
    const pedir = useCallback(() => obtenerCatalogoStock({ ...filtros, pagina }), [filtros, pagina]);
    return useConsulta(pedir);
}

// Opciones del filtro Categoria. Devuelve { datos, cargando, error }, con datos = ['Todas', 'Novela', ...].
export function useCategoriasStock () {
    return useConsulta(obtenerCategoriasStock);
}
