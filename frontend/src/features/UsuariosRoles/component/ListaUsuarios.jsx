import { useState } from "react"
import { useLocation, useNavigate } from "react-router"
import Badge from "../../../shared/components/atoms/badge/Badge"
import Text from "../../../shared/components/atoms/text/Text"
import FilterBar from "../../../shared/components/organisms/filterBar/FilterBar"
import Paginacion from "../../../shared/components/molecules/paginacion/Paginacion"
import Tabla from "../../../shared/components/molecules/tabla/Tabla"
import Toast from "../../../shared/components/molecules/toast/Toast"
import { RUTAS } from "../../../app/router/rutas"
import { TODOS_ESTADOS_USUARIO, TODOS_ROLES, cambiarEstadoUsuario } from "../api/usuariosApi"
import { useUsuarios } from "../hooks/useUsuarios"
import { ESTADOS_USUARIO, ROLES } from "../utils/roles"
import styles from "./ListaUsuarios.module.css"

// Filtros con los que arranca la pantalla: sin filtrar nada
const FILTROS_INICIALES = { busqueda: '', rol: TODOS_ROLES, estado: TODOS_ESTADOS_USUARIO };

// Campos de la barra de filtros: 'Todos' y despues el texto de cada rol / estado
const CAMPOS = [
    { id: 'fil-busqueda', nombre: 'busqueda', label: 'Buscar', placeholder: 'Nombre, usuario, email o DNI' },
    { id: 'fil-rol',      nombre: 'rol',      label: 'Rol',    tipo: 'select', opciones: [TODOS_ROLES, ...Object.values(ROLES).map(r => r.texto)] },
    { id: 'fil-estado',   nombre: 'estado',   label: 'Estado', tipo: 'select', opciones: [TODOS_ESTADOS_USUARIO, ...Object.values(ESTADOS_USUARIO).map(e => e.texto)] },
];

// Listado de usuarios internos: filtros + tabla + paginado.
// Guarda el estado de la consulta (filtros aplicados y pagina) y se lo pasa a useUsuarios.
// Los usuarios desactivados se ven con la fila en rojo suave. Activar / Desactivar pide confirmacion,
// se guarda en el navegador (ver usuariosLocal.js) y avisa con un Toast.
export default function ListaUsuarios () {
    const [filtros, setFiltros] = useState(FILTROS_INICIALES);
    const [pagina, setPagina] = useState(1);
    const ubicacion = useLocation();
    // Toast que se esta mostrando: { id, tipo, mensaje } o null. Si se llega desde el formulario, arranca con su aviso.
    const [aviso, setAviso] = useState(() => ubicacion.state?.aviso ? { id: 0, tipo: 'success', mensaje: ubicacion.state.aviso } : null);
    const { datos, cargando, error } = useUsuarios(filtros, pagina);
    const navigate = useNavigate();

    // Al buscar se aplican los filtros nuevos y se vuelve a la primera pagina
    const buscar = (valores) => {
        setFiltros(valores);
        setPagina(1);
    };

    const mostrarAviso = (tipo, mensaje) => setAviso({ id: Date.now(), tipo, mensaje }); // el id nuevo reinicia el Toast

    // Pide confirmacion y, si se acepta, activa o desactiva al usuario; avisa el resultado con un Toast
    const cambiarEstado = async (usuario, activo) => {
        const nombre = `${usuario.nombre} ${usuario.apellido}`;
        if (!window.confirm(`¿${activo ? 'Activar' : 'Desactivar'} al usuario ${nombre}?`)) return;
        try {
            await cambiarEstadoUsuario(usuario.id, activo);
            mostrarAviso('success', `Usuario ${nombre} ${activo ? 'activado' : 'desactivado'}`);
        } catch (e) {
            mostrarAviso('error', e.message);
        }
    };

    const columnas = [
        { titulo: 'Nombre',  render: u => <span className="fw-bold">{u.nombre} {u.apellido}</span> },
        { titulo: 'Usuario', clave: 'username' },
        { titulo: 'Rol',     render: u => (
            <div className="d-flex flex-wrap gap-1">
                {u.roles.map(r => <Badge key={r} tipo={ROLES[r].tipoBadge} clase="rounded-pill">{ROLES[r].texto}</Badge>)}
            </div>
        ) },
        { titulo: 'Estado',  render: u => {
            const estado = ESTADOS_USUARIO[u.activo ? 'activo' : 'inactivo'];
            return <Badge tipo={estado.tipoBadge} clase="rounded-pill">{estado.texto}</Badge>;
        } },
    ];

    const acciones = [
        { texto: 'Ver',        onClick: u => navigate(`${RUTAS.panelAdminRolesVer}/${u.id}`) },
        { texto: 'Editar',     onClick: u => navigate(`${RUTAS.panelAdminRolesEditar}/${u.id}`) },
        { texto: 'Desactivar', visible: u => u.activo,  onClick: u => cambiarEstado(u, false) },
        { texto: 'Activar',    visible: u => !u.activo, onClick: u => cambiarEstado(u, true) },
    ];

    return (
        <>
            <FilterBar campos={CAMPOS} etiquetaEnvio="Buscar" onBuscar={buscar} />

            {/* Solo la primera carga reemplaza a la tabla; despues se conserva la pagina anterior hasta que llega la nueva */}
            {error && <Text clase="mb-3">Ocurrió un error al cargar los usuarios</Text>}
            {!error && !datos && cargando && <Text clase="mb-3">Cargando...</Text>}
            {!error && datos && (
                <>
                    <Tabla columnas={columnas} filas={datos.filas} acciones={acciones}
                        claseFila={u => u.activo ? undefined : styles.inactivo}
                        vacio="No hay usuarios que coincidan con la búsqueda" />
                    <div className="mt-3">
                        <Paginacion pagina={datos.pagina} totalPaginas={datos.totalPaginas} onCambiar={setPagina} />
                    </div>
                </>
            )}

            {aviso && <Toast key={aviso.id} tipo={aviso.tipo} mensaje={aviso.mensaje} onCerrar={() => setAviso(null)} />}
        </>
    )
}
