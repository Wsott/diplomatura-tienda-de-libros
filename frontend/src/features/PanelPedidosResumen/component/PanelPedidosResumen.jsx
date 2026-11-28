import { Link, useNavigate } from "react-router"
import Heading from "../../../shared/components/atoms/heading/Heading"
import Card from "../../../shared/components/atoms/card/Card"
import Badge from "../../../shared/components/atoms/badge/Badge"
import Tabla from "../../../shared/components/molecules/tabla/Tabla"
import { RUTAS } from "../../../app/router/rutas"
import { usePanelPedidosResumen } from "../hooks/usePanelPedidosResumen"
import EstadoCarga from "../../../shared/components/molecules/estadoCarga/EstadoCarga"

// Texto que se muestra para cada estado del pedido
const ESTADOS = {
    pendiente: 'Pendiente',
    recibido: 'Recibido',
    en_preparacion: 'En preparación',
}

// Tabla "Pedidos para atender" del inicio del panel.
// Los datos ya llegan filtrados desde la api; aca solo se arma como se ve cada columna.
export default function PanelPedidosResumen() {
    const { datos, cargando, error } = usePanelPedidosResumen();
    const navigate = useNavigate(); // va antes de los return: los hooks no pueden llamarse despues de uno condicional

    if (cargando || error) return <EstadoCarga cargando={cargando} error={error} textoError="Ocurrió un error al cargar los pedidos" />

    const columnas = [
        { titulo: 'N°',      render: p => <span className="fw-bold">#{p.id}</span> },
        { titulo: 'Cliente', render: p => `${p.contacto.nombre} ${p.contacto.apellido}` },
        { titulo: 'Estado',  render: p => <Badge tipo="no-important" clase="rounded-pill">{ESTADOS[p.estado]}</Badge> },
        { titulo: 'Total',   render: p => `$ ${p.resumen.total.toLocaleString('es-AR')}` },
    ]

    const acciones = [
        // todavia no existe el detalle de pedido, por ahora lleva a la lista
        { texto: 'Ver', onClick: () => navigate(RUTAS.panelPedidos) },
    ]

    return (
        <Card padding="p-4">
            <Heading grado={2} tamanho={5} clase="mb-3">Pedidos para atender</Heading>
            <Tabla columnas={columnas} filas={datos} acciones={acciones} vacio="No hay pedidos para atender" />
            <Link to={RUTAS.panelPedidos} className="fw-bold link-dark mt-3 align-self-start">Ver todos los pedidos</Link>
        </Card>
    )
}
