import { guardarUsuarioCreado, guardarUsuarioEditado, leerUsuariosCreados, leerUsuariosEditados } from '../../../shared/api/usuariosLocal';
import { ROLES, claveDeEstadoUsuario, claveDeRol } from '../utils/roles';
import { normalizar } from '../utils/texto';
import { validarUsuario } from '../utils/validarUsuario';

// Opciones "sin filtro" de los selects. El componente y la api comparten estos valores.
export const TODOS_ROLES = 'Todos';
export const TODOS_ESTADOS_USUARIO = 'Todos';

// Cantidad de usuarios por pagina
export const POR_PAGINA = 5;

// Pide un json de public/json y lo devuelve ya convertido.
// Cuando exista el backend, solo hay que cambiar esta funcion (y los filtros pasarian a ser parametros de la url).
async function pedirJson (nombre) {
    const respuesta = await fetch(`/json/${nombre}.json`);
    if (!respuesta.ok) throw new Error(`No se pudo cargar ${nombre}`);
    return respuesta.json();
}

// Pasa un usuario de usuarios.json a la forma que usa esta feature.
// El json solo tiene un `rol` y no tiene usuario ni DNI: se arma la lista `roles`, el usuario sale del email y el DNI queda vacio.
const normalizarUsuario = (u) => ({
    ...u,
    username: u.username ?? u.email.split('@')[0],
    dni: u.dni ?? '',
    roles: u.roles ?? [u.rol],
});

// Todos los usuarios (internos y clientes), con las ediciones aplicadas y con su contrasena. Solo se usa adentro de este archivo.
async function pedirTodosLosUsuarios () {
    const editados = leerUsuariosEditados();
    const base = (await pedirJson('usuarios')).map(normalizarUsuario);
    return [...base, ...leerUsuariosCreados()].map(u => editados[u.id] ?? u);
}

// Un usuario es interno si tiene al menos uno de los roles de ROLES (los clientes tienen el rol 'cliente').
const esInterno = (u) => u.roles.some(r => r in ROLES);

// Saca la contrasena: nada que salga de esta api la lleva.
// eslint-disable-next-line no-unused-vars
const sinPassword = ({ password, ...resto }) => resto;

// Una pagina de usuarios internos.
// Recibe { busqueda, rol, estado, pagina, porPagina }:
// - busqueda: texto que debe aparecer en el nombre, apellido, usuario, email o DNI (sin importar mayusculas ni acentos).
// - rol: texto del rol ('Ventas', 'Depósito'...), o TODOS_ROLES. Basta con que el usuario tenga ese rol.
// - estado: 'Activo', 'Inactivo' o TODOS_ESTADOS_USUARIO.
// - pagina: numero de pagina (empieza en 1). Si se pasa del final, se devuelve la ultima.
// Devuelve { filas, total, pagina, totalPaginas }, donde cada fila es { id, nombre, apellido, username, roles, activo }
// y `roles` es la lista de claves de ROLES.
export async function obtenerUsuarios ({ busqueda = '', rol = TODOS_ROLES, estado = TODOS_ESTADOS_USUARIO, pagina = 1, porPagina = POR_PAGINA } = {}) {
    const texto = normalizar(busqueda);
    const claveRol = claveDeRol(rol);
    const claveEstado = claveDeEstadoUsuario(estado);

    const filtrados = (await pedirTodosLosUsuarios())
        .filter(esInterno)
        .filter(u => !texto || normalizar(`${u.nombre} ${u.apellido} ${u.username} ${u.email} ${u.dni}`).includes(texto))
        .filter(u => !claveRol || u.roles.includes(claveRol))
        .filter(u => !claveEstado || u.activo === (claveEstado === 'activo'))
        .map(u => ({ id: u.id, nombre: u.nombre, apellido: u.apellido, username: u.username, roles: u.roles.filter(r => r in ROLES), activo: u.activo }));

    const total = filtrados.length;
    const totalPaginas = Math.max(1, Math.ceil(total / porPagina));
    const paginaActual = Math.min(Math.max(1, pagina), totalPaginas);
    const desde = (paginaActual - 1) * porPagina;

    return { filas: filtrados.slice(desde, desde + porPagina), total, pagina: paginaActual, totalPaginas };
}

// Un usuario interno completo (sin contrasena) para llenar el formulario, o undefined si no existe o no es interno.
// Devuelve { id, username, nombre, apellido, dni, email, telefono, roles, activo }.
export async function obtenerUsuario (id) {
    const usuario = (await pedirTodosLosUsuarios()).find(u => u.id === id);
    if (!usuario || !esInterno(usuario)) return undefined;
    const { id: _id, username, nombre, apellido, dni, email, telefono, roles, activo } = sinPassword(usuario);
    return { id: _id, username, nombre, apellido, dni, email, telefono: telefono ?? '', roles, activo };
}

// Roles con sus permisos, tal como estan en roles.json: [{ id, rol, permisos: { 'clave.permiso': true | false } }].
export async function obtenerRolesPermisos () {
    return pedirJson('roles');
}

// Revisa los datos contra los demas usuarios. Si hay problemas lanza un Error con `errores` ({ campo: mensaje });
// el mensaje del Error es el primero.
function validarODetener (datos, otros, esNuevo) {
    const errores = validarUsuario(datos, otros, esNuevo);
    if (Object.keys(errores).length > 0) {
        throw Object.assign(new Error(Object.values(errores)[0]), { errores });
    }
}

// Pasa los datos del formulario a la forma de un usuario guardado (sin id ni contrasena).
function armarUsuario (datos) {
    return {
        username: datos.username.trim(),
        nombre: datos.nombre.trim(),
        apellido: datos.apellido.trim(),
        dni: datos.dni.trim(),
        email: datos.email.trim(),
        telefono: datos.telefono.trim(),
        roles: datos.roles,
        activo: datos.activo,
    };
}

// Crea un usuario. Recibe { username, password, passwordRepetir, roles, email, telefono, nombre, apellido, dni, activo }.
// - Si los datos no son validos lanza un Error con `errores` ({ campo: mensaje }) y no guarda nada.
// - Si todo esta bien lo guarda (con id y fecha de alta) y lo devuelve sin contrasena.
export async function crearUsuario (datos) {
    const existentes = await pedirTodosLosUsuarios();
    validarODetener(datos, existentes, true);

    const usuario = {
        id: Math.max(0, ...existentes.map(u => u.id)) + 1,
        ...armarUsuario(datos),
        password: datos.password,
        aceptoTerminos: true,
        fechaAlta: new Date().toISOString(),
    };
    guardarUsuarioCreado(usuario);
    return sinPassword(usuario);
}

// Guarda los cambios de un usuario interno. Recibe su `id` y los datos del formulario (los mismos que crearUsuario).
// - Si `password` viene vacia, la contrasena no cambia.
// - Si los datos no son validos lanza un Error con `errores` y no guarda nada.
// Devuelve el usuario guardado sin contrasena.
export async function actualizarUsuario (id, datos) {
    const existentes = await pedirTodosLosUsuarios();
    const actual = existentes.find(u => u.id === id);
    if (!actual || !esInterno(actual)) throw new Error('El usuario no existe');
    validarODetener(datos, existentes.filter(u => u.id !== id), false); // sus propios datos no cuentan como repetidos

    const usuario = { ...actual, ...armarUsuario(datos), password: datos.password || actual.password };
    guardarUsuarioEditado(usuario);
    return sinPassword(usuario);
}

// Activa o desactiva un usuario interno (`activo` = true / false). Lanza un Error si no existe.
export async function cambiarEstadoUsuario (id, activo) {
    const actual = (await pedirTodosLosUsuarios()).find(u => u.id === id);
    if (!actual || !esInterno(actual)) throw new Error('El usuario no existe');
    guardarUsuarioEditado({ ...actual, activo });
}
