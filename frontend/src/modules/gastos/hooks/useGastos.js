import { useCallback } from 'react';
import { useConsulta } from './useConsulta';
import { obtenerGastos, obtenerResumenGastos } from '../services/gastosService';

// Hooks del modulo. Se arman con useCallback: solo se vuelve a pedir cuando cambian los filtros o la pagina.

// Una pagina de gastos segun los filtros. Devuelve { datos, cargando, error }.
export function useGastos (filtros, pagina) {
    const pedir = useCallback(() => obtenerGastos({ ...filtros, pagina }), [filtros, pagina]);
    return useConsulta(pedir);
}

// Total, categoria mayor y total por categoria segun los filtros. Devuelve { datos, cargando, error }.
export function useResumenGastos (filtros) {
    const pedir = useCallback(() => obtenerResumenGastos(filtros), [filtros]);
    return useConsulta(pedir);
}
