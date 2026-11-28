import PageHeader from "../../shared/components/molecules/pageHeader/PageHeader";
import PanelPedidos from "../../features/Pedidos/component/PanelPedidos";

// Pagina "Pedidos y atencion al cliente": solo compone.
export default function PrivatePedidos () {
    return (
        <div>
            <PageHeader titulo="Pedidos y atención al cliente" />
            <PanelPedidos />
        </div>
    )
}
