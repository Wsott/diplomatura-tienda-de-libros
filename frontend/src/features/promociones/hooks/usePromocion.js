import { useCallback } from 'react';
import { useAsync } from '../../../shared/hooks/useAsync';
import { obtenerPromocion } from '../api/promocionesApi';

// Una promocion por su id, para llenar el formulario de edicion.
// Devuelve { datos, cargando, error }, con datos = la promocion (o undefined si no existe).
// Si `id` es undefined (formulario de promocion nueva) no pide nada.
export function usePromocion (id) {
    const pedir = useCallback(() => id === undefined ? Promise.resolve(undefined) : obtenerPromocion(id), [id]);
    return useAsync(pedir);
}
