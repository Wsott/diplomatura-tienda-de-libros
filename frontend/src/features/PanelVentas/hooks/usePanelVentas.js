import { useAsync } from "../../../shared/hooks/useAsync";
import { obtenerVentasSemana } from "../api/panelVentasApi";

// Hook de la feature: le dice a useAsync que funcion usar para pedir los datos.
// Devuelve { datos, cargando, error }.
export function usePanelVentas() {
    return useAsync(obtenerVentasSemana);
}
