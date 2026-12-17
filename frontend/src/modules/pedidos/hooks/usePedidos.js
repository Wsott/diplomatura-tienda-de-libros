import { useCallback } from 'react';
import { useConsulta } from './useConsulta';
import { obtenerPedido, obtenerPedidos, obtenerSucursal } from '../services/pedidosService';

// Hooks del modulo. Se arman con useCallback: solo se vuelve a pedir cuando cambian los filtros, la pagina o el id.

// Una pagina de pedidos segun los filtros. Devuelve { datos, cargando, error }.
export function usePedidos (filtros, pagina) {
    const pedir = useCallback(() => obtenerPedidos({ ...filtros, pagina }), [filtros, pagina]);
    return useConsulta(pedir);
}

// Un pedido con el estado de su stock.
// Devuelve { datos, cargando, error }; `datos` es undefined si el pedido no existe.
export function usePedido (id) {
    const pedir = useCallback(() => obtenerPedido(id), [id]);
    return useConsulta(pedir);
}

// Datos de la sucursal (direccion y horarios). Devuelve { datos, cargando, error }.
export function useSucursal () {
    return useConsulta(obtenerSucursal);
}
