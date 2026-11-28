import Badge from "../../../shared/components/atoms/badge/Badge"
import Text from "../../../shared/components/atoms/text/Text"
import Paginacion from "../../../shared/components/molecules/paginacion/Paginacion"
import Tabla from "../../../shared/components/molecules/tabla/Tabla"
import { usePedidos } from "../hooks/usePedidos"
import { textoEstado, tipoBadgeEstado } from "../utils/estadoPedido"
import { formatoFecha, formatoPesos } from "../utils/formato"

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

    // Solo la primera carga reemplaza a la tabla; despues se conserva la pagina anterior hasta que llega la nueva
    if (error) return <Text clase="mb-3">Ocurrió un error al cargar los pedidos</Text>;
    if (!datos) return cargando ? <Text clase="mb-3">Cargando...</Text> : null;

    return (
        <>
            <Tabla columnas={columnas} filas={datos.filas} onClickFila={onSeleccionar}
                claseFila={p => (p.id === seleccionadoId ? 'table-active' : '')}
                vacio="No hay pedidos que coincidan con la búsqueda" />
            <div className="mt-3">
                <Paginacion pagina={datos.pagina} totalPaginas={datos.totalPaginas} onCambiar={onCambiarPagina} />
            </div>
        </>
    )
}
