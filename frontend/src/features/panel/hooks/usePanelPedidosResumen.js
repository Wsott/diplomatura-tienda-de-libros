import { useAsync } from "../../../shared/hooks/useAsync";
import { obtenerPedidosPanel } from "../api/panelPedidosResumenApi";

// Hook de la feature: le dice a useAsync que funcion usar para pedir los datos.
// Devuelve { datos, cargando, error }.
export function usePanelPedidosResumen() {
    return useAsync(obtenerPedidosPanel);
}
