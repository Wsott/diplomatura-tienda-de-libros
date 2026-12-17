import { useCallback } from 'react';
import { useConsulta } from './useConsulta';
import { obtenerLibrosConStock, obtenerUltimosMovimientos } from '../services/movimientosStockService';

// Hooks del modulo: le dicen a useConsulta que funcion usar para pedir los datos.

// Ultimos movimientos. Devuelve { datos, cargando, error }, con datos = [{ id, tipo, cantidad, motivo, fecha, titulo }].
export function useUltimosMovimientos (max = 5) {
    const pedir = useCallback(() => obtenerUltimosMovimientos(max), [max]);
    return useConsulta(pedir);
}

// Libros con su stock actual, para el select del formulario. Devuelve { datos, cargando, error }.
export function useLibrosConStock () {
    return useConsulta(obtenerLibrosConStock);
}
