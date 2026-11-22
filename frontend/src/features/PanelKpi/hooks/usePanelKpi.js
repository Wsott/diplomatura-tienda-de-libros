import { useAsync } from "../../../shared/hooks/useAsync";
import { obtenerKpisPanel } from "../api/panelKpiApi";

// Hook de la feature: le dice a useAsync que funcion usar para pedir los datos.
// Devuelve { datos, cargando, error }.
export function usePanelKpi() {
    return useAsync(obtenerKpisPanel);
}
