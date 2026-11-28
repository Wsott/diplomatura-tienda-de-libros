import { useCallback } from 'react';
import { useAsync } from '../../../shared/hooks/useAsync';
import { useVersionSolicitudes } from '../../../shared/api/solicitudesLocal';
import { obtenerPedidoParaSolicitud, obtenerSolicitud, obtenerSolicitudes } from '../api/solicitudesApi';

// Hooks de la feature. Se arman con useCallback: solo se vuelve a pedir cuando cambian los filtros o la pagina,
// o cuando se crea o modifica una solicitud (cambia `version`), asi todo se actualiza solo.

// Una pagina de solicitudes segun los filtros ({ tipo, busqueda, estado, desde }). Devuelve { datos, cargando, error }.
export function useSolicitudes (filtros, pagina) {
    const version = useVersionSolicitudes();
    // `version` no se usa adentro: esta para que la funcion cambie cuando hay un cambio guardado (es a proposito)
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const pedir = useCallback(() => obtenerSolicitudes({ ...filtros, pagina }), [filtros, pagina, version]);
    return useAsync(pedir);
}

// Una solicitud por id. Devuelve { datos, cargando, error }; `datos` es undefined si no existe o si no hay id.
export function useSolicitud (id) {
    const version = useVersionSolicitudes();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const pedir = useCallback(() => (id ? obtenerSolicitud(id) : Promise.resolve(undefined)), [id, version]);
    return useAsync(pedir);
}

// Un pedido (con stock, cliente, productos...) para precargar el formulario. Sin id no pide nada.
// Devuelve { datos, cargando, error }; `datos` es undefined si el pedido no existe.
export function usePedidoParaSolicitud (id) {
    const pedir = useCallback(() => (id ? obtenerPedidoParaSolicitud(id) : Promise.resolve(undefined)), [id]);
    return useAsync(pedir);
}
