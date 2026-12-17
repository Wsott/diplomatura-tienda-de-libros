import { useCallback } from 'react';
import { useConsulta } from './useConsulta';
import { obtenerRolesPermisos, obtenerUsuario, obtenerUsuarios } from '../services/usuariosService';

// Una pagina de usuarios internos segun los filtros. Devuelve { datos, cargando, error }.
// Se arma con useCallback: solo se vuelve a pedir cuando cambian los filtros o la pagina.
export function useUsuarios (filtros, pagina) {
    const pedir = useCallback(() => obtenerUsuarios({ ...filtros, pagina }), [filtros, pagina]);
    return useConsulta(pedir);
}

// Un usuario por su id, para llenar el formulario (editar o ver). Devuelve { datos, cargando, error },
// con datos = el usuario (o undefined si no existe). Si `id` es undefined (usuario nuevo) no pide nada.
export function useUsuario (id) {
    const pedir = useCallback(() => id === undefined ? Promise.resolve(undefined) : obtenerUsuario(id), [id]);
    return useConsulta(pedir);
}

// Roles con sus permisos para la tabla "Permisos por rol". Devuelve { datos, cargando, error }.
export function useRolesPermisos () {
    return useConsulta(obtenerRolesPermisos);
}
