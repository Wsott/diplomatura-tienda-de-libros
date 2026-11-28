import PanelCard from "../../../shared/components/molecules/panelCard/PanelCard"
import Badge from "../../../shared/components/atoms/badge/Badge"
import { formatoFecha, formatoPesos } from "../../../shared/utils/formato"
import { formatoDireccion } from "../utils/formato"

// Fila "titulo: valor" de una lista de datos
function Dato ({ titulo, children }) {
    return (
        <>
            <dt className="small text-secondary">{titulo}</dt>
            <dd>{children}</dd>
        </>
    )
}

// Informacion del pedido: cliente, entrega (retiro o domicilio con su direccion y datos de envio) y productos con el total.
// - pedido: el pedido completo (ver obtenerPedido). Solo muestra, no cambia nada.
export default function DatosPedido ({ pedido }) {
    const { cliente, entrega, envio, pago, resumen } = pedido;
    const esDomicilio = entrega.tipo === 'domicilio';

    return (
        <>
            <PanelCard titulo="Cliente">
                <dl className="mb-0">
                    <Dato titulo="Nombre">{cliente.nombreCompleto}</Dato>
                    <Dato titulo="Email">{cliente.email}</Dato>
                    <Dato titulo="Teléfono">{cliente.telefono}</Dato>
                    <Dato titulo="Pago">
                        {pago.metodo} · <Badge tipo={pago.estado === 'pagado' ? 'okay' : 'warning'}>{pago.estado === 'pagado' ? 'Pagado' : 'Pendiente de pago'}</Badge>
                    </Dato>
                </dl>
            </PanelCard>

            <PanelCard titulo="Entrega">
                <dl className="mb-0">
                    <Dato titulo="Modalidad">{esDomicilio ? 'Envío a domicilio' : 'Retiro en sucursal'}</Dato>
                    {esDomicilio && <Dato titulo="Dirección de envío">{formatoDireccion(entrega.direccion)}</Dato>}
                    {esDomicilio && envio && (
                        <>
                            <Dato titulo="Empresa repartidora">{envio.empresa}</Dato>
                            <Dato titulo="Código de seguimiento">{envio.codigoSeguimiento}</Dato>
                            {envio.fechaEstimada && <Dato titulo="Entrega estimada">{formatoFecha(envio.fechaEstimada)}</Dato>}
                        </>
                    )}
                </dl>
            </PanelCard>

            <PanelCard titulo="Productos">
                <ul className="list-unstyled mb-3">
                    {pedido.items.map(item => (
                        <li key={item.libroId} className="d-flex justify-content-between gap-3 mb-2">
                            <span>{item.cantidad} × {item.titulo}</span>
                            <span className="text-nowrap">{formatoPesos(item.cantidad * item.precioUnitario)}</span>
                        </li>
                    ))}
                </ul>
                <div className="border-top pt-2 small">
                    <div className="d-flex justify-content-between"><span>Subtotal</span><span>{formatoPesos(resumen.subtotal)}</span></div>
                    {resumen.descuento > 0 && <div className="d-flex justify-content-between"><span>Descuento</span><span>- {formatoPesos(resumen.descuento)}</span></div>}
                    {resumen.envio > 0 && <div className="d-flex justify-content-between"><span>Envío</span><span>{formatoPesos(resumen.envio)}</span></div>}
                    <div className="d-flex justify-content-between fw-bold fs-6 mt-1"><span>Total</span><span>{formatoPesos(resumen.total)}</span></div>
                </div>
            </PanelCard>
        </>
    )
}
