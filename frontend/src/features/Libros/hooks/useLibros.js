import { useCallback } from 'react';
import { useAsync } from '../../../shared/hooks/useAsync';
import { useVersionLibros } from '../../../shared/api/librosLocal';
import { useVersionMovimientos } from '../../../shared/api/movimientosLocal';
import { obtenerCatalogosLibro, obtenerLibro } from '../api/librosApi';

// Hooks de la feature. Se arman con useCallback: solo se vuelve a pedir cuando cambia algo guardado (`version`).

// Autores, editoriales y categorias para los selects. Devuelve { datos: { autores, editoriales, categorias }, cargando, error }.
// Se actualiza solo cuando se da de alta un registro nuevo.
export function useCatalogosLibro () {
    const version = useVersionLibros();
    // `version` no se usa adentro: esta para que la funcion cambie cuando hay un cambio guardado (es a proposito)
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const pedir = useCallback(() => obtenerCatalogosLibro(), [version]);
    return useAsync(pedir);
}

// Un libro por id, con su stock real. Sin id no pide nada. Devuelve { datos, cargando, error };
// `datos` es undefined si no hay id o el libro no existe.
export function useLibro (id) {
    const version = useVersionLibros();
    const versionStock = useVersionMovimientos();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const pedir = useCallback(() => (id ? obtenerLibro(id) : Promise.resolve(undefined)), [id, version, versionStock]);
    return useAsync(pedir);
}
