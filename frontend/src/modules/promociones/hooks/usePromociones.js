import { useCallback } from 'react';
import { useConsulta } from './useConsulta';
import { obtenerPromociones } from '../services/promocionesService';

// Una pagina de promociones segun los filtros. Devuelve { datos, cargando, error }.
// Se arma con useCallback: solo se vuelve a pedir cuando cambian los filtros o la pagina.
export function usePromociones (filtros, pagina) {
    const pedir = useCallback(() => obtenerPromociones({ ...filtros, pagina }), [filtros, pagina]);
    return useConsulta(pedir);
}
