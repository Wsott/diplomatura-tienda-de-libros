import { useCallback } from 'react';
import { useAsync } from '../../../shared/hooks/useAsync';
import { useVersionLibros } from '../../../shared/api/librosLocal';
import { useVersionMovimientos } from '../../../shared/api/movimientosLocal';
import { obtenerCatalogoStock, obtenerCategoriasStock } from '../api/catalogoStockApi';

// Hooks de la feature: le dicen a useAsync que funcion usar para pedir los datos.

// Una pagina del catalogo segun los filtros. Devuelve { datos, cargando, error }.
// useAsync vuelve a pedir los datos cuando cambia la funcion que recibe; por eso se arma con
// useCallback: solo es "una funcion nueva" cuando cambian los filtros o la pagina.
// Mientras llega la respuesta de un cambio, `datos` conserva la pagina anterior (la tabla no parpadea).
// Tambien se vuelve a pedir cuando se registra un movimiento de stock (cambia `version`): la tabla se actualiza sola.
export function useCatalogoStock (filtros, pagina) {
    const version = useVersionMovimientos();
    const versionLibros = useVersionLibros(); // sube cuando se da de alta o se edita un libro
    // `version` y `versionLibros` no se usan adentro: estan para que la funcion cambie cuando hay un movimiento o un libro nuevo.
    // Por eso el aviso de dependencia innecesaria se apaga en la linea siguiente (es a proposito).
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const pedir = useCallback(() => obtenerCatalogoStock({ ...filtros, pagina }), [filtros, pagina, version, versionLibros]);
    return useAsync(pedir);
}

// Opciones del filtro Categoria. Devuelve { datos, cargando, error }, con datos = ['Todas', 'Novela', ...].
export function useCategoriasStock () {
    return useAsync(obtenerCategoriasStock);
}
