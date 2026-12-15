import Button from "../../shared/components/atoms/button/Button";
import PageHeader from "../../shared/components/molecules/pageHeader/PageHeader";
import ListaUsuarios from "../../features/UsuariosRoles/component/ListaUsuarios";
import MatrizPermisos from "../../features/UsuariosRoles/component/MatrizPermisos";
import { RUTAS } from "../../app/router/rutas";

// Pagina "Usuarios internos y roles": solo compone. Arriba el listado de usuarios y abajo la tabla de permisos por rol.
export default function PrivateUsuarios () {
    return (
        <div>
            <PageHeader titulo="Usuarios internos y roles" acciones={<Button url={RUTAS.panelAdminRolesNuevo}>+ Nuevo usuario</Button>} />
            <ListaUsuarios />
            <MatrizPermisos />
        </div>
    )
}
