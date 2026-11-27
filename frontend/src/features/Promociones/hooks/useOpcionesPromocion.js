import { useAsync } from '../../../shared/hooks/useAsync';
import { obtenerOpcionesPromocion } from '../api/promocionesApi';

// Libros y categorias para armar el formulario de nueva promocion.
// Devuelve { datos, cargando, error }, con datos = { libros, categorias }.
export function useOpcionesPromocion () {
    return useAsync(obtenerOpcionesPromocion);
}
