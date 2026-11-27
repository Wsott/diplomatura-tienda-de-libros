import { useCallback } from 'react';
import { useAsync } from '../../../shared/hooks/useAsync';
import { useVersionPromociones } from '../../../shared/api/promocionesLocal';
import { obtenerPromociones } from '../api/promocionesApi';

// Una pagina de promociones segun los filtros. Devuelve { datos, cargando, error }.
// Se arma con useCallback: solo es "una funcion nueva" (y se vuelve a pedir) cuando cambian los filtros o la pagina,
// o cuando se para / cancela una promocion (cambia `version`), asi la tabla se actualiza sola.
export function usePromociones (filtros, pagina) {
    const version = useVersionPromociones();
    // `version` no se usa adentro: esta para que la funcion cambie cuando hay un cambio guardado (es a proposito)
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const pedir = useCallback(() => obtenerPromociones({ ...filtros, pagina }), [filtros, pagina, version]);
    return useAsync(pedir);
}
