import { useCallback } from 'react';
import { useConsulta } from './useConsulta';
import { obtenerEjemplares, obtenerMapaDeposito } from '../services/depositoService';

// Hooks del modulo. Se arman con useCallback: solo se vuelve a pedir cuando cambian los filtros o la pagina.

// Zonas del mapa con su cantidad de titulos. Devuelve { datos, cargando, error }.
export function useMapaDeposito () {
    return useConsulta(obtenerMapaDeposito);
}

// Una pagina de ejemplares segun los filtros ({ busqueda, zona, estado }). Devuelve { datos, cargando, error }.
export function useEjemplares (filtros, pagina) {
    const pedir = useCallback(() => obtenerEjemplares({ ...filtros, pagina }), [filtros, pagina]);
    return useConsulta(pedir);
}
