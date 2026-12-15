import Button from "../../../shared/components/atoms/button/Button"
import Text from "../../../shared/components/atoms/text/Text"
import PageHeader from "../../../shared/components/molecules/pageHeader/PageHeader"
import { useAviso } from "../../../shared/hooks/useAviso"
import { RUTAS } from "../../../app/router/rutas"
import { usePedido } from "../hooks/usePedidos"
import DatosPedido from "./DatosPedido"
import EtapaPedido from "./EtapaPedido"
import HistorialPedido from "./HistorialPedido"

// Pantalla de un pedido: arriba el titulo y el boton Volver; a la izquierda la etapa a completar y el historial;
// a la derecha los datos del cliente, la entrega y los productos.
// - id: numero del pedido (viene de la url).
// Guarda el aviso (Toast) que se muestra al completar una etapa o dejar un mensaje.
export default function FormPedido ({ id }) {
    const { datos: pedido, cargando, error } = usePedido(id);
    const { mostrarAviso, avisoToast } = useAviso();

    const volver = <Button variante="outline" url={RUTAS.panelPedidos}>Volver a pedidos</Button>;

    if (error) return <><PageHeader titulo="Pedido" acciones={volver} /><Text>Ocurrió un error al cargar el pedido</Text></>;
    if (!pedido) {
        return (
            <>
                <PageHeader titulo="Pedido" acciones={volver} />
                <Text>{cargando ? 'Cargando...' : 'El pedido no existe.'}</Text>
            </>
        )
    }

    return (
        <>
            <PageHeader titulo={`Pedido #${pedido.id}`} acciones={volver} />
            <div className="row g-4">
                <div className="col-lg-7">
                    <EtapaPedido key={`${pedido.id}-${pedido.estado}-${pedido.mensajes.length}`} pedido={pedido} onAviso={mostrarAviso} />
                    <HistorialPedido pedido={pedido} />
                </div>
                <div className="col-lg-5">
                    <DatosPedido pedido={pedido} />
                </div>
            </div>

            {avisoToast}
        </>
    )
}
