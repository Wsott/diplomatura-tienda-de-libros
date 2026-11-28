import Badge from "../../../shared/components/atoms/badge/Badge"
import Text from "../../../shared/components/atoms/text/Text"
import MiniLibro from "../../../shared/components/molecules/miniLibro/MiniLibro"
import PanelCard from "../../../shared/components/molecules/panelCard/PanelCard"
import Paginacion from "../../../shared/components/molecules/paginacion/Paginacion"
import Tabla from "../../../shared/components/molecules/tabla/Tabla"
import { ESTADOS_STOCK } from "../../CatalogoStock/utils/estadoStock"
import { TODAS_ZONAS } from "../api/depositoApi"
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
            {/* Solo la primera carga reemplaza a la tabla; despues se conserva la pagina anterior hasta que llega la nueva */}
            {error && <Text>Ocurrió un error al cargar los ejemplares</Text>}
            {!error && !datos && cargando && <Text>Cargando...</Text>}
            {!error && datos && (
                <>
                    <Tabla columnas={columnas} filas={datos.filas} vacio="No hay ejemplares que coincidan con la búsqueda" />
                    <div className="mt-3">
                        <Paginacion pagina={datos.pagina} totalPaginas={datos.totalPaginas} onCambiar={onCambiarPagina} />
                    </div>
                </>
            )}
        </PanelCard>
    )
}
