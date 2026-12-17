import { useConsulta } from './useConsulta';
import { obtenerVentasSemana } from "../services/panelVentasService";

// Hook de la feature: le dice a useConsulta que funcion usar para pedir los datos.
// Devuelve { datos, cargando, error }.
export function usePanelVentas() {
    return useConsulta(obtenerVentasSemana);
}
