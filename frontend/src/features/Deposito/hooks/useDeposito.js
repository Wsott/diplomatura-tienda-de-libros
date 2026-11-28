import { useCallback } from 'react';
import { useAsync } from '../../../shared/hooks/useAsync';
import { useVersionLibros } from '../../../shared/api/librosLocal';
import { useVersionMovimientos } from '../../../shared/api/movimientosLocal';
import { obtenerEjemplares, obtenerMapaDeposito } from '../api/depositoApi';

// Hooks de la feature. Se arman con useCallback: solo se vuelve a pedir cuando cambian los filtros o la pagina,
// o cuando cambia el stock (un movimiento) o los libros (alta, edicion): asi todo se actualiza solo.

// Suma las dos versiones: sube cuando se registra un movimiento de stock o se da de alta o edita un libro
function useVersionDeposito () {
    return useVersionMovimientos() + useVersionLibros();
}

// Zonas del mapa con su cantidad de titulos. Devuelve { datos, cargando, error }.
export function useMapaDeposito () {
    const version = useVersionDeposito();
    // `version` no se usa adentro: esta para que la funcion cambie cuando hay un cambio guardado (es a proposito)
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const pedir = useCallback(() => obtenerMapaDeposito(), [version]);
    return useAsync(pedir);
}

// Una pagina de ejemplares segun los filtros ({ busqueda, zona, estado }). Devuelve { datos, cargando, error }.
export function useEjemplares (filtros, pagina) {
    const version = useVersionDeposito();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const pedir = useCallback(() => obtenerEjemplares({ ...filtros, pagina }), [filtros, pagina, version]);
    return useAsync(pedir);
}
