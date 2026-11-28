import { useCallback } from 'react';
import { useAsync } from '../../../shared/hooks/useAsync';
import { useVersionUsuarios } from '../../../shared/api/usuariosLocal';
import { obtenerRolesPermisos, obtenerUsuario, obtenerUsuarios } from '../api/usuariosApi';

// Una pagina de usuarios internos segun los filtros. Devuelve { datos, cargando, error }.
// Se arma con useCallback: solo se vuelve a pedir cuando cambian los filtros o la pagina, o cuando se crea,
// edita, activa o desactiva un usuario (cambia `version`), asi la tabla se actualiza sola.
export function useUsuarios (filtros, pagina) {
    const version = useVersionUsuarios();
    // `version` no se usa adentro: esta para que la funcion cambie cuando hay un cambio guardado (es a proposito)
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const pedir = useCallback(() => obtenerUsuarios({ ...filtros, pagina }), [filtros, pagina, version]);
    return useAsync(pedir);
}

// Un usuario por su id, para llenar el formulario (editar o ver). Devuelve { datos, cargando, error },
// con datos = el usuario (o undefined si no existe). Si `id` es undefined (usuario nuevo) no pide nada.
export function useUsuario (id) {
    const pedir = useCallback(() => id === undefined ? Promise.resolve(undefined) : obtenerUsuario(id), [id]);
    return useAsync(pedir);
}

// Roles con sus permisos para la tabla "Permisos por rol". Devuelve { datos, cargando, error }.
export function useRolesPermisos () {
    return useAsync(obtenerRolesPermisos);
}
