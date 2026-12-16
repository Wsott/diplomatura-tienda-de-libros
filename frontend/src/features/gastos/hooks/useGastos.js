import { useCallback } from 'react';
import { useAsync } from '../../../shared/hooks/useAsync';
import { useVersionGastos } from '../../../shared/api/repositorios';
import { obtenerGastos, obtenerResumenGastos } from '../api/gastosApi';

// Hooks de la feature. Se arman con useCallback: solo se vuelve a pedir cuando cambian los filtros o la pagina,
// o cuando se crea, edita o elimina un gasto (cambia `version`), asi todo se actualiza solo.

// Una pagina de gastos segun los filtros. Devuelve { datos, cargando, error }.
export function useGastos (filtros, pagina) {
    const version = useVersionGastos();
    // `version` no se usa adentro: esta para que la funcion cambie cuando hay un cambio guardado (es a proposito)
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const pedir = useCallback(() => obtenerGastos({ ...filtros, pagina }), [filtros, pagina, version]);
    return useAsync(pedir);
}

// Total, categoria mayor y total por categoria segun los filtros. Devuelve { datos, cargando, error }.
export function useResumenGastos (filtros) {
    const version = useVersionGastos();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const pedir = useCallback(() => obtenerResumenGastos(filtros), [filtros, version]);
    return useAsync(pedir);
}
