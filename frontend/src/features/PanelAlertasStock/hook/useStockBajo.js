import { useAsync } from "../../../shared/hooks/useAsync";
import { stockBajoApi } from "../api/stockBajoApi";

// Hook de la feature: le dice a useAsync que funcion usar para pedir los datos.
// Devuelve { datos, cargando, error }.
export function useStockBajo() {
    return useAsync(stockBajoApi);
}
