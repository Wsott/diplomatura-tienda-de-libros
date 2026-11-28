import { useParams } from "react-router";
import PageHeader from "../../shared/components/molecules/pageHeader/PageHeader";
import FormUsuario from "../../features/UsuariosRoles/component/FormUsuario";

// Titulo de la pagina segun el modo
const TITULOS = { nuevo: 'Nuevo usuario', editar: 'Editar usuario', ver: 'Datos del usuario' };

// Pagina del formulario de usuario. Solo compone: el modo viene de la ruta.
// - modo 'nuevo': sin id (formulario vacio).
// - modo 'editar': toma :id de la url y permite cambiar los datos.
// - modo 'ver': toma :id de la url y los muestra en solo lectura.
export default function PrivateFormUsuario ({ modo = 'nuevo' }) {
    const { id } = useParams();
    return (
        <div>
            <PageHeader titulo={TITULOS[modo]} />
            <FormUsuario id={modo === 'nuevo' ? undefined : Number(id)} soloLectura={modo === 'ver'} />
        </div>
    )
}
