import PageHeader from "../../shared/components/molecules/pageHeader/PageHeader";
import FormPromocion from "../../features/Promociones/component/FormPromocion";

// Pagina "Nueva promocion": solo compone. El formulario y la vista previa viven en la feature.
export default function PrivateNuevaPromocion () {
    return (
        <div>
            <PageHeader titulo="Nueva promoción" />
            <FormPromocion />
        </div>
    )
}
