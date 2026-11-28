import { useState } from "react"
import Badge from "../../../shared/components/atoms/badge/Badge"
import Button from "../../../shared/components/atoms/button/Button"
import FormField from "../../../shared/components/molecules/formField/FormField"
import PanelCard from "../../../shared/components/molecules/panelCard/PanelCard"
import { formatoFecha } from "../../../shared/utils/formato"
import { textoEstado, tipoBadgeEstado } from "../../Pedidos/utils/estadoPedido"
import { buscarPedidosEntregados } from "../api/solicitudesApi"

// Tarjeta "Pedido y cliente": buscar un pedido por numero o cliente, elegirlo y ver sus datos basicos.
// - pedido: el pedido elegido ({ id, cliente, fecha, estado, entrega }), o null si todavia no hay.
// - onElegir(pedido): se llama al elegir uno de los resultados.
// - bloqueado: true al editar una solicitud existente (el pedido no se puede cambiar).
// - error: texto de error del campo.
// Solo se encuentran pedidos entregados.
export default function SelectorPedido ({ pedido, onElegir, bloqueado = false, error }) {
    const [texto, setTexto] = useState('');
    const [resultados, setResultados] = useState(null); // null = todavia no se busco
    const [buscando, setBuscando] = useState(false);

    // Busca pedidos entregados que coincidan con el texto escrito
    const buscar = async () => {
        setBuscando(true);
        try {
            setResultados(await buscarPedidosEntregados(texto));
        } catch {
            setResultados([]);
        }
        setBuscando(false);
    };

    // Al apretar Enter en el campo se busca (sin enviar el formulario completo)
    const alTeclear = (evento) => {
        if (evento.key === 'Enter') {
            evento.preventDefault();
            buscar();
        }
    };

    const elegir = (p) => {
        onElegir(p);
        setResultados(null);
        setTexto('');
    };

    return (
        <PanelCard titulo="Pedido y cliente">
            {!bloqueado && (
                <>
                    <div className="row g-2 align-items-end mb-2">
                        <div className="col">
                            <FormField id="sol-buscar-pedido" name="buscarPedido" label="Buscar pedido" tipo="text" placeholder="N° de pedido o cliente" clase="mb-0"
                                valor={texto} onChange={(e) => setTexto(e.target.value)} onKeyDown={alTeclear} error={error} />
                        </div>
                        <div className="col-auto">
                            <Button variante="outline" disabled={buscando} onClick={buscar}>Buscar</Button>
                        </div>
                    </div>

                    {resultados && (
                        <ul className="list-group mb-2">
                            {resultados.length === 0 && <li className="list-group-item text-secondary">No hay pedidos entregados que coincidan.</li>}
                            {resultados.map(p => (
                                <li key={p.id} className="list-group-item list-group-item-action" role="button" onClick={() => elegir(p)}>
                                    <strong>#{p.id}</strong> · {p.cliente.nombreCompleto} · {formatoFecha(p.fecha)}
                                </li>
                            ))}
                        </ul>
                    )}
                </>
            )}

            {pedido ? (
                <div className="d-flex flex-wrap align-items-center gap-3">
                    <span className="fw-bold">Pedido #{pedido.id}</span>
                    <span>Cliente: {pedido.cliente.nombreCompleto}</span>
                    <span>Fecha: {formatoFecha(pedido.fecha)}</span>
                    <Badge tipo={tipoBadgeEstado(pedido.estado)}>{textoEstado(pedido.estado, pedido.entrega.tipo)}</Badge>
                </div>
            ) : (
                <p className="mb-0 text-secondary">Todavía no elegiste ningún pedido.</p>
            )}
        </PanelCard>
    )
}
