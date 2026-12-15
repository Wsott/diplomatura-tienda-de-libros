import PanelCard from "../../../shared/components/molecules/panelCard/PanelCard"
import { textoEstado } from "../utils/estadoPedido"
import { formatoFechaHora } from "../../../shared/utils/formato"
import { TEXTO_TIPO_MENSAJE } from "../utils/mensajes"

// Historial de cambios de estado de un pedido (el ultimo arriba) y, si los hay, los mensajes dejados al cliente.
// - pedido: el pedido completo (ver obtenerPedido).
export default function HistorialPedido ({ pedido }) {
    const cambios = [...pedido.historialEstados].reverse();

    return (
        <>
            <PanelCard titulo="Historial de estados">
                {cambios.length === 0 && <p className="mb-0 text-secondary">Todavía no hay cambios de estado.</p>}
                <ol className="list-unstyled mb-0">
                    {cambios.map((cambio, i) => (
                        <li key={`${cambio.estado}-${cambio.fecha}`} className={`pb-2 ${i < cambios.length - 1 ? 'mb-2 border-bottom' : ''}`}>
                            <div className="fw-bold">{textoEstado(cambio.estado, pedido.entrega.tipo)}</div>
                            <div className="small text-secondary">{formatoFechaHora(cambio.fecha)}</div>
                            {cambio.nota && <div className="small">{cambio.nota}</div>}
                        </li>
                    ))}
                </ol>
            </PanelCard>

            {pedido.mensajes.length > 0 && (
                <PanelCard titulo="Mensajes al cliente">
                    <ul className="list-unstyled mb-0">
                        {[...pedido.mensajes].reverse().map(m => (
                            <li key={m.id} className="mb-3">
                                <div className="small text-secondary">{TEXTO_TIPO_MENSAJE[m.tipo] ?? 'Mensaje'} · {formatoFechaHora(m.fecha)}</div>
                                <div>{m.texto}</div>
                            </li>
                        ))}
                    </ul>
                </PanelCard>
            )}
        </>
    )
}
