import Badge from "../../../shared/components/atoms/badge/Badge"
import Button from "../../../shared/components/atoms/button/Button"
import Text from "../../../shared/components/atoms/text/Text"
import PanelCard from "../../../shared/components/molecules/panelCard/PanelCard"
import { RUTAS } from "../../../app/router/rutas"
import { textoEstado, tipoBadgeEstado } from "../utils/estadoPedido"
import { formatoPesos } from "../../../shared/utils/formato"

// Panel con la informacion basica del pedido elegido en la tabla.
// - pedido: el pedido seleccionado (una fila de obtenerPedidos), o null si todavia no se eligio ninguno.
// Muestra numero, estado, cliente, productos y total, y el boton que lleva al formulario del pedido.
export default function PanelLateralPedido ({ pedido }) {
    if (!pedido) {
        return (
            <PanelCard titulo="Pedido seleccionado">
                <Text secundario>Seleccioná un pedido de la tabla para ver su información.</Text>
            </PanelCard>
        )
    }

    const terminado = pedido.estado === 'entregado';

    return (
        <PanelCard titulo={`Pedido #${pedido.id}`}>
            <dl className="mb-3">
                <dt className="small text-secondary">Estado</dt>
                <dd><Badge tipo={tipoBadgeEstado(pedido.estado)}>{textoEstado(pedido.estado, pedido.entrega.tipo)}</Badge></dd>

                <dt className="small text-secondary">Cliente</dt>
                <dd>{pedido.cliente.nombreCompleto}</dd>

                <dt className="small text-secondary">Productos</dt>
                <dd>
                    <ul className="list-unstyled mb-0">
                        {pedido.items.map(item => <li key={item.libroId}>{item.cantidad} × {item.titulo}</li>)}
                    </ul>
                </dd>

                <dt className="small text-secondary">Total</dt>
                <dd className="mb-0 fw-bold">{formatoPesos(pedido.resumen.total)}</dd>
            </dl>

            <Button url={`${RUTAS.panelPedidosContinuar}/${pedido.id}`} anchoCompleto>
                {terminado ? 'Ver pedido' : 'Continuar con pedido'}
            </Button>

            {/* Solo se puede reclamar o devolver un pedido que ya se entrego */}
            {terminado && (
                <div className="d-flex flex-column gap-2 mt-2">
                    <Button variante="outline" anchoCompleto url={`${RUTAS.panelSolicitudNueva}?tipo=reclamo&pedido=${pedido.id}`}>Registrar reclamo</Button>
                    <Button variante="outline" anchoCompleto url={`${RUTAS.panelSolicitudNueva}?tipo=devolucion&pedido=${pedido.id}`}>Iniciar devolución</Button>
                </div>
            )}
        </PanelCard>
    )
}
