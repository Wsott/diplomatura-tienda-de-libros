import { useCallback } from 'react';
import { useConsulta } from './useConsulta';
import { obtenerOpcionesReporte, obtenerReporteVentas } from '../services/reporteVentasService';

// El reporte completo segun los filtros ({ desde, hasta, categoria, autor }). Devuelve { datos, cargando, error }.
// Se arma con useCallback: solo se vuelve a pedir cuando cambian los filtros.
// Mientras llega la respuesta de un cambio, `datos` conserva el reporte anterior (la pantalla no parpadea).
export function useReporteVentas (filtros) {
    const pedir = useCallback(() => obtenerReporteVentas(filtros), [filtros]);
    return useConsulta(pedir);
}

// Opciones de los filtros Categoria y Autor. Devuelve { datos, cargando, error }, con datos = { categorias, autores }.
export function useOpcionesReporte () {
    return useConsulta(obtenerOpcionesReporte);
}
