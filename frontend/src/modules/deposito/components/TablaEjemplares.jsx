import Badge from "../../../shared/components/atoms/badge/Badge"
import MiniLibro from "../../../shared/components/molecules/miniLibro/MiniLibro"
import PanelCard from "../../../shared/components/molecules/panelCard/PanelCard"
import TablaPaginada from "../../../shared/components/molecules/tablaPaginada/TablaPaginada"
import { ESTADOS_STOCK } from "../../../shared/utils/estadoStock"
import { TODAS_ZONAS } from "../services/depositoService"
import { useEjemplares } from "../hooks/useDeposito"

// Tarjeta «<zona> · ejemplares»: tabla paginada de los libros de la zona elegida (o de todo el deposito).
// No guarda nada: el estado de la consulta lo maneja quien la usa.
// - filtros: { busqueda, zona, estado } ya aplicados.
// - pagina / onCambiarPagina(pagina): pagina actual y como cambiarla.
// Con zona 'Todas' se agrega la columna Zona, para saber donde esta cada libro.
export default function TablaEjemplares ({ filtros, pagina, onCambiarPagina }) {
    const { datos, cargando, error } = useEjemplares(filtros, pagina);
    const todas = filtros.zona === TODAS_ZONAS;

    const columnas = [
        { titulo: 'Libro',   render: l => <MiniLibro titulo={l.titulo} autor={l.autor} portada={l.portadaUrl} /> },
        ...(todas ? [{ titulo: 'Zona', clave: 'zona' }] : []),
        { titulo: 'Estante', render: l => l.estante ?? '—' },
        { titulo: 'Stock',   render: l => <span className="fw-bold">{l.stock}</span> },
        { titulo: 'Mínimo',  clave: 'minimo' },
        { titulo: 'Estado',  render: l => <Badge tipo={ESTADOS_STOCK[l.estado].tipoBadge} clase="rounded-pill">{ESTADOS_STOCK[l.estado].texto}</Badge> },
    ];

    return (
        <PanelCard titulo={`${todas ? 'Depósito' : filtros.zona} · ejemplares`}>
            <TablaPaginada datos={datos} cargando={cargando} error={error} textoError="Ocurrió un error al cargar los ejemplares"
                columnas={columnas} onCambiarPagina={onCambiarPagina}
                vacio="No hay ejemplares que coincidan con la búsqueda" />
        </PanelCard>
    )
}
