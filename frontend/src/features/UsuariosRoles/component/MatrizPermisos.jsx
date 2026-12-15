import Text from "../../../shared/components/atoms/text/Text"
import EstadoCarga from "../../../shared/components/molecules/estadoCarga/EstadoCarga"
import PanelCard from "../../../shared/components/molecules/panelCard/PanelCard"
import Tabla from "../../../shared/components/molecules/tabla/Tabla"
import { useRolesPermisos } from "../hooks/useUsuarios"
import { ETIQUETAS_PERMISOS, ROLES } from "../utils/roles"

// Tabla "Permisos por rol": una fila por permiso y una columna por rol, con "Sí" o "—".
// Los datos salen de roles.json (ver useRolesPermisos); los textos, de ETIQUETAS_PERMISOS y ROLES.
// Es solo de lectura.
export default function MatrizPermisos () {
    const { datos: roles, cargando, error } = useRolesPermisos();

    // Una fila por permiso conocido: { clave, texto }
    const filas = Object.entries(ETIQUETAS_PERMISOS).map(([clave, texto]) => ({ clave, texto }));

    const columnas = [
        { titulo: 'Permiso', clave: 'texto' },
        ...(roles ?? []).map(r => ({
            titulo: ROLES[r.rol]?.corto ?? r.rol,
            render: fila => r.permisos[fila.clave] ? <strong>Sí</strong> : '—',
        })),
    ];

    return (
        <PanelCard titulo="Permisos por rol">
            <EstadoCarga datos={roles} cargando={cargando} error={error} textoError="Ocurrió un error al cargar los permisos" clase="" />
            {!error && roles && <Tabla columnas={columnas} filas={filas} claveFila="clave" />}
            <Text secundario pequenho clase="mt-3">Matriz de ejemplo: a confirmar con el equipo y validar siempre en el backend.</Text>
        </PanelCard>
    )
}
