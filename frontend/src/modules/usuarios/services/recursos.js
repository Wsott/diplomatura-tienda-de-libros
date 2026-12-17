import { BASE_URL } from '../../../config/api';
import { construirRol } from '../models/rol';
import { construirUsuario } from '../models/usuario';

// Pedidos de datos (GET) que necesita el modulo de usuarios. Cada modulo hace su propio fetch.
// La URL se arma como BASE_URL + recurso (ver src/config/api.js): con una API real solo cambia BASE_URL.

// Todos los usuarios vigentes (internos y clientes, con su contrasena). Devuelve [Usuario] (ver models/usuario.js).
export async function pedirUsuarios () {
    const respuesta = await fetch(`${BASE_URL}/usuarios`);
    if (!respuesta.ok) throw new Error('No se pudieron cargar los usuarios');
    const crudos = await respuesta.json();
    return crudos.map(construirUsuario).filter(u => !u.eliminado);
}

// Roles con sus permisos. Devuelve [Rol] (ver models/rol.js).
export async function pedirRoles () {
    const respuesta = await fetch(`${BASE_URL}/roles`);
    if (!respuesta.ok) throw new Error('No se pudieron cargar los roles');
    const crudos = await respuesta.json();
    return crudos.map(construirRol).filter(r => !r.eliminado);
}
