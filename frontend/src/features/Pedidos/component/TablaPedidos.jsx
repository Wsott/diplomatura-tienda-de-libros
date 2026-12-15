import Badge from "../../../shared/components/atoms/badge/Badge"
import TablaPaginada from "../../../shared/components/molecules/tablaPaginada/TablaPaginada"
import { formatoFecha, formatoPesos } from "../../../shared/utils/formato"
import { usePedidos } from "../hooks/usePedidos"
import { textoEstado, tipoBadgeEstado } from "../utils/estadoPedido"

// Tabla de pedidos con su paginado. No guarda nada: el estado de la consulta lo maneja quien la usa.
// - filtros: { busqueda, estado, desde } ya aplicados.
// - pagina / onCambiarPagina(pagina): pagina actual y como cambiarla.
// - seleccionadoId: id del pedido elegido (su fila se resalta), o null.
// - onSeleccionar(pedido): se llama al hacer click en una fila, con el pedido de esa fila.
export default function TablaPedidos ({ filtros, pagina, onCambiarPagina, seleccionadoId, onSeleccionar }) {
    const { datos, cargando, error } = usePedidos(filtros, pagina);

    const columnas = [
        { titulo: 'N° pedido', render: p => <span className="fw-bold">#{p.id}</span> },
        { titulo: 'Cliente',   render: p => p.cliente.nombreCompleto },
        { titulo: 'Fecha',     render: p => formatoFecha(p.fecha) },
        { titulo: 'Estado',    render: p => <Badge tipo={tipoBadgeEstado(p.estado)}>{textoEstado(p.estado, p.entrega.tipo)}</Badge> },
        { titulo: 'Total',     render: p => <span className="text-nowrap">{formatoPesos(p.resumen.total)}</span> },
    ];

    return (
        <TablaPaginada datos={datos} cargando={cargando} error={error} textoError="Ocurrió un error al cargar los pedidos"
            columnas={columnas} onClickFila={onSeleccionar} onCambiarPagina={onCambiarPagina}
            claseFila={p => (p.id === seleccionadoId ? 'table-active' : '')}
            vacio="No hay pedidos que coincidan con la búsqueda" />
    )
}
