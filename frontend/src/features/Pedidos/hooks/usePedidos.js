import { useCallback } from 'react';
import { useAsync } from '../../../shared/hooks/useAsync';
import { useVersionPedidos } from '../../../shared/api/pedidosLocal';
import { useVersionMovimientos } from '../../../shared/api/movimientosLocal';
import { obtenerPedido, obtenerPedidos, obtenerSucursal } from '../api/pedidosApi';

// Hooks de la feature. Se arman con useCallback: solo se vuelve a pedir cuando cambian los filtros o la pagina,
// o cuando se completa una etapa o se guarda un mensaje (cambia `version`), asi todo se actualiza solo.

// Una pagina de pedidos segun los filtros. Devuelve { datos, cargando, error }.
export function usePedidos (filtros, pagina) {
    const version = useVersionPedidos();
    // `version` no se usa adentro: esta para que la funcion cambie cuando hay un cambio guardado (es a proposito)
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const pedir = useCallback(() => obtenerPedidos({ ...filtros, pagina }), [filtros, pagina, version]);
    return useAsync(pedir);
}

// Un pedido con el estado de su stock. Tambien se actualiza si cambia el stock (movimientos).
// Devuelve { datos, cargando, error }; `datos` es undefined si el pedido no existe.
export function usePedido (id) {
    const version = useVersionPedidos();
    const versionStock = useVersionMovimientos();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const pedir = useCallback(() => obtenerPedido(id), [id, version, versionStock]);
    return useAsync(pedir);
}

// Datos de la sucursal (direccion y horarios). Devuelve { datos, cargando, error }.
export function useSucursal () {
    return useAsync(obtenerSucursal);
}
