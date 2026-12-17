import { useConsulta } from './useConsulta';
import { obtenerPedidosPanel } from "../services/panelPedidosResumenService";

// Hook de la feature: le dice a useConsulta que funcion usar para pedir los datos.
// Devuelve { datos, cargando, error }.
export function usePanelPedidosResumen() {
    return useConsulta(obtenerPedidosPanel);
}
