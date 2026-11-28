import { useCallback } from 'react';
import { useAsync } from '../../../shared/hooks/useAsync';
import { obtenerOpcionesReporte, obtenerReporteVentas } from '../api/reporteVentasApi';

// El reporte completo segun los filtros ({ desde, hasta, categoria, autor }). Devuelve { datos, cargando, error }.
// Se arma con useCallback: solo se vuelve a pedir cuando cambian los filtros.
// Mientras llega la respuesta de un cambio, `datos` conserva el reporte anterior (la pantalla no parpadea).
export function useReporteVentas (filtros) {
    const pedir = useCallback(() => obtenerReporteVentas(filtros), [filtros]);
    return useAsync(pedir);
}

// Opciones de los filtros Categoria y Autor. Devuelve { datos, cargando, error }, con datos = { categorias, autores }.
export function useOpcionesReporte () {
    return useAsync(obtenerOpcionesReporte);
}
