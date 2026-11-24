import { useCallback } from "react";
import { useAsync } from "../../../shared/hooks/useAsync";
import { useVersionMovimientos } from "../../../shared/api/movimientosLocal";
import { stockBajoApi } from "../api/stockBajoApi";

// Hook de la feature: le dice a useAsync que funcion usar para pedir los datos.
// Devuelve { datos, cargando, error }.
// Se vuelve a pedir cuando se registra un movimiento de stock (cambia `version`).
export function useStockBajo() {
    const version = useVersionMovimientos();
    // `version` no se usa adentro: esta para que la funcion cambie cuando hay un movimiento nuevo.
    // Por eso el aviso de dependencia innecesaria se apaga en la linea siguiente (es a proposito).
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const pedir = useCallback(() => stockBajoApi(), [version]);
    return useAsync(pedir);
}
