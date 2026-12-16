import { useNavigate } from "react-router"
import Badge from "../../../shared/components/atoms/badge/Badge"
import TablaPaginada from "../../../shared/components/molecules/tablaPaginada/TablaPaginada"
import { RUTAS } from "../../../app/router/rutas"
import { formatoFecha } from "../../../shared/utils/formato"
import { useSolicitudes } from "../hooks/useSolicitudes"
import { ESTADOS, MOTIVOS, tipoBadgeSolicitud } from "../utils/catalogos"

// Tabla de reclamos o devoluciones con su paginado. No guarda nada: el estado de la consulta lo maneja quien la usa.
// - filtros: { tipo, busqueda, estado, desde } ya aplicados.
// - pagina / onCambiarPagina(pagina): pagina actual y como cambiarla.
// El boton Gestionar (o un click en la fila) abre el formulario de la solicitud.
export default function TablaSolicitudes ({ filtros, pagina, onCambiarPagina }) {
    const { datos, cargando, error } = useSolicitudes(filtros, pagina);
    const navigate = useNavigate();

    const gestionar = (solicitud) => navigate(`${RUTAS.panelSolicitudEditar}/${solicitud.id}`);

    const columnas = [
        { titulo: 'N°',       render: s => <span className="fw-bold text-nowrap">{s.numero}</span> },
        { titulo: 'Pedido',   render: s => `#${s.pedidoId}` },
        { titulo: 'Cliente',  clave: 'cliente' },
        { titulo: 'Fecha',    render: s => formatoFecha(s.fecha) },
        { titulo: 'Motivo',   render: s => MOTIVOS[s.motivo] ?? s.motivo },
        { titulo: 'Estado',   render: s => <Badge tipo={tipoBadgeSolicitud(s.estado)}>{ESTADOS[s.estado]}</Badge> },
    ];

    return (
        <TablaPaginada datos={datos} cargando={cargando} error={error} textoError="Ocurrió un error al cargar las solicitudes"
            columnas={columnas} acciones={[{ texto: 'Gestionar', onClick: gestionar }]} onCambiarPagina={onCambiarPagina}
            vacio="No hay solicitudes que coincidan con la búsqueda" />
    )
}
