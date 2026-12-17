import { useCallback } from 'react';
import { useConsulta } from './useConsulta';
import { obtenerCatalogosLibro, obtenerLibro } from '../services/librosService';

// Hooks del modulo. Se arman con useCallback: solo se vuelve a pedir cuando cambian sus parametros.

// Autores, editoriales y categorias para los selects. Devuelve { datos: { autores, editoriales, categorias }, cargando, error }.
export function useCatalogosLibro () {
    return useConsulta(obtenerCatalogosLibro);
}

// Un libro por id, con su stock real. Sin id no pide nada. Devuelve { datos, cargando, error };
// `datos` es undefined si no hay id o el libro no existe.
export function useLibro (id) {
    const pedir = useCallback(() => (id ? obtenerLibro(id) : Promise.resolve(undefined)), [id]);
    return useConsulta(pedir);
}
