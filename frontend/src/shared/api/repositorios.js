import { crearRepositorio } from './repositorio';
import { construirGasto } from '../models/gasto';
import { construirLibro } from '../models/libro';
import { construirMovimiento } from '../models/movimientoStock';
import { construirPedido } from '../models/pedido';
import { construirPromocion } from '../models/promocion';
import { construirCategoria, construirRegistro } from '../models/registroCatalogo';
import { construirRol } from '../models/rol';
import { construirSolicitud } from '../models/solicitud';
import { construirUsuario } from '../models/usuario';

// Un repositorio por entidad. Cada uno guarda UNA lista en localStorage (clave = nombre de la entidad),
// sembrada la primera vez desde su json de public/json. Borrar es logico (`eliminado: true`).
// Cuando exista el backend, solo cambia crearRepositorio (o el repositorio que se necesite).

// Claves del formato anterior (una lista de "creados", otra de "editados", etc). Ya no se usan: se borran del navegador.
const CLAVES_VIEJAS = [
    'gastosCreados', 'gastosEditados', 'gastosEliminados', 'usuariosCreados', 'usuariosEditados', 'pedidosCambios',
    'promocionesEstado', 'promocionesCreadas', 'promocionesEditadas', 'solicitudesCreadas', 'solicitudesEditadas',
    'librosCreados', 'librosEditados', 'autoresCreados', 'editorialesCreadas', 'categoriasCreadas', 'movimientosStock',
];
try {
    CLAVES_VIEJAS.forEach(clave => localStorage.removeItem(clave));
} catch { /* localStorage bloqueado: no hay nada que limpiar */ }

export const repoLibros = crearRepositorio({ clave: 'libros', urlJson: '/json/libros.json', fabrica: construirLibro });
export const repoAutores = crearRepositorio({ clave: 'autores', urlJson: '/json/autores.json', fabrica: construirRegistro });
export const repoEditoriales = crearRepositorio({ clave: 'editoriales', urlJson: '/json/editoriales.json', fabrica: construirRegistro });
export const repoCategorias = crearRepositorio({ clave: 'categorias', urlJson: '/json/categorias.json', fabrica: construirCategoria });

// Los movimientos del json son historicos: su efecto ya esta sumado en el stock de libros.json.
export const repoMovimientos = crearRepositorio({
    clave: 'movimientos',
    urlJson: '/json/movimientosStock.json',
    fabrica: construirMovimiento,
    siembra: (m) => ({ ...m, historico: true }),
});

export const repoGastos = crearRepositorio({ clave: 'gastos', urlJson: '/json/gastos.json', fabrica: construirGasto });
export const repoUsuarios = crearRepositorio({ clave: 'usuarios', urlJson: '/json/usuarios.json', fabrica: construirUsuario });
export const repoRoles = crearRepositorio({ clave: 'roles', urlJson: '/json/roles.json', fabrica: construirRol });
export const repoPromociones = crearRepositorio({ clave: 'promociones', urlJson: '/json/promociones.json', fabrica: construirPromocion });
export const repoSolicitudes = crearRepositorio({ clave: 'solicitudes', urlJson: '/json/solicitudes.json', fabrica: construirSolicitud });
export const repoPedidos = crearRepositorio({ clave: 'pedidos', urlJson: '/json/pedidos.json', fabrica: construirPedido });

// Hooks de version: un numero que cambia cuando cambia la lista. Se usan como dependencia al armar la
// funcion que pide los datos, para que useAsync vuelva a pedirlos.
export const useVersionGastos = () => repoGastos.useVersion();
export const useVersionUsuarios = () => repoUsuarios.useVersion();
export const useVersionPromociones = () => repoPromociones.useVersion();
export const useVersionSolicitudes = () => repoSolicitudes.useVersion();
export const useVersionPedidos = () => repoPedidos.useVersion();
export const useVersionMovimientos = () => repoMovimientos.useVersion();

// Libros y catalogos (autores, editoriales, categorias) cambian juntos para las pantallas: una sola version.
export const useVersionLibros = () => repoLibros.useVersion() + repoAutores.useVersion() + repoEditoriales.useVersion() + repoCategorias.useVersion();
