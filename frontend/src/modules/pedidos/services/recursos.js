import { BASE_URL } from '../../../config/api';
import { construirPedido } from '../models/pedido';
import { construirSolicitud } from '../models/solicitud';

// Pedidos de datos (GET) que necesita el modulo de pedidos y solicitudes. Cada modulo hace su propio fetch.
// La URL se arma como BASE_URL + recurso (ver src/config/api.js): con una API real solo cambia BASE_URL.

// GET del recurso indicado ('pedidos', 'usuarios'...). Lanza un Error con `mensaje` si falla.
async function pedirJson (recurso, mensaje) {
    const respuesta = await fetch(`${BASE_URL}/${recurso}`);
    if (!respuesta.ok) throw new Error(mensaje);
    return respuesta.json();
}

// Pedidos vigentes (los eliminados no estan). Devuelve [Pedido] (ver models/pedido.js).
export async function pedirPedidos () {
    const crudos = await pedirJson('pedidos', 'No se pudieron cargar los pedidos');
    return crudos.map(construirPedido).filter(p => !p.eliminado);
}

// Solicitudes vigentes (reclamos, devoluciones y consultas). Devuelve [Solicitud] (ver models/solicitud.js).
export async function pedirSolicitudes () {
    const crudas = await pedirJson('solicitudes', 'No se pudieron cargar las solicitudes');
    return crudas.map(construirSolicitud).filter(s => !s.eliminado);
}

// Usuarios vigentes, tal como vienen del recurso (aca solo se usa el nombre y apellido para el seguimiento).
export async function pedirUsuarios () {
    const usuarios = await pedirJson('usuarios', 'No se pudieron cargar los usuarios');
    return usuarios.filter(u => !u.eliminado);
}

// Libros vigentes, tal como vienen del recurso, con su stock real (el stock de cada libro ya incluye los
// movimientos historicos: hoy no se registran movimientos nuevos porque la app es de solo lectura).
export async function pedirLibros () {
    const libros = await pedirJson('libros', 'No se pudieron cargar los libros');
    return libros.filter(l => !l.eliminado);
}

// Datos de la sucursal (direccion, telefono y horarios): un dato fijo que no se edita.
export const pedirSucursal = () => pedirJson('local', 'No se pudo cargar la sucursal');
