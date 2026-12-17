import { useConsulta } from './useConsulta';
import { obtenerKpisPanel } from "../services/panelKpiService";

// Hook de la feature: le dice a useConsulta que funcion usar para pedir los datos.
// Devuelve { datos, cargando, error }.
export function usePanelKpi() {
    return useConsulta(obtenerKpisPanel);
}
