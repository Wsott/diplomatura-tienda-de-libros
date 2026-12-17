import { useCallback } from 'react';
import { useConsulta } from './useConsulta';
import { obtenerPedidoParaSolicitud, obtenerSolicitud, obtenerSolicitudes } from '../services/solicitudesService';

// Hooks del modulo. Se arman con useCallback: solo se vuelve a pedir cuando cambian los filtros, la pagina o el id.

// Una pagina de solicitudes segun los filtros ({ tipo, busqueda, estado, desde }). Devuelve { datos, cargando, error }.
export function useSolicitudes (filtros, pagina) {
    const pedir = useCallback(() => obtenerSolicitudes({ ...filtros, pagina }), [filtros, pagina]);
    return useConsulta(pedir);
}

// Una solicitud por id. Devuelve { datos, cargando, error }; `datos` es undefined si no existe o si no hay id.
export function useSolicitud (id) {
    const pedir = useCallback(() => (id ? obtenerSolicitud(id) : Promise.resolve(undefined)), [id]);
    return useConsulta(pedir);
}

// Un pedido (con stock, cliente, productos...) para precargar el formulario. Sin id no pide nada.
// Devuelve { datos, cargando, error }; `datos` es undefined si el pedido no existe.
export function usePedidoParaSolicitud (id) {
    const pedir = useCallback(() => (id ? obtenerPedidoParaSolicitud(id) : Promise.resolve(undefined)), [id]);
    return useConsulta(pedir);
}
