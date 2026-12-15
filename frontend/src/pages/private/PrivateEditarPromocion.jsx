import { useParams } from "react-router";
import PageHeader from "../../shared/components/molecules/pageHeader/PageHeader";
import FormPromocion from "../../features/Promociones/component/FormPromocion";

// Pagina "Editar promocion": toma el id de la url (/panel/admin/promociones/editar/:id) y se lo pasa al formulario.
export default function PrivateEditarPromocion () {
    const { id } = useParams();
    return (
        <div>
            <PageHeader titulo="Editar promoción" />
            <FormPromocion id={Number(id)} />
        </div>
    )
}
