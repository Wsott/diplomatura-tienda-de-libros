import { useConsulta } from './useConsulta';
import { obtenerStockBajo } from "../services/stockBajoService";

// Hook del modulo: le dice a useConsulta que funcion usar para pedir los datos.
// Devuelve { datos, cargando, error }.
export function useStockBajo() {
    return useConsulta(obtenerStockBajo);
}
