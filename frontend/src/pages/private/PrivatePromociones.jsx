import Button from "../../shared/components/atoms/button/Button";
import PageHeader from "../../shared/components/molecules/pageHeader/PageHeader";
import ListaPromociones from "../../features/Promociones/component/ListaPromociones";
import { RUTAS } from "../../app/router/rutas";

// Pagina "Promociones y descuentos": solo compone. El boton de nueva promocion lleva al formulario de alta.
export default function PrivatePromociones () {
    return (
        <div>
            <PageHeader titulo="Promociones y descuentos" acciones={<Button url={RUTAS.panelAdminPromocionesNueva}>+ Nueva promoción</Button>} />
            <ListaPromociones />
        </div>
    )
}
