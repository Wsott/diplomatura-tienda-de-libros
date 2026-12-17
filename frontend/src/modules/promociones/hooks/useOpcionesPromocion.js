import { useConsulta } from './useConsulta';
import { obtenerOpcionesPromocion } from '../services/promocionesService';

// Libros y categorias para armar el formulario de nueva promocion.
// Devuelve { datos, cargando, error }, con datos = { libros, categorias }.
export function useOpcionesPromocion () {
    return useConsulta(obtenerOpcionesPromocion);
}
