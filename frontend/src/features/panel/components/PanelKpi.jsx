import KpiCard from "../../../shared/components/molecules/kpicard/KpiCard";
import { usePanelKpi } from "../hooks/usePanelKpi";
import EstadoCarga from "../../../shared/components/molecules/estadoCarga/EstadoCarga"

// Fila de KpiCard del inicio del panel.
// Pide los datos con el hook y se los pasa a cada KpiCard; KpiCard solo los dibuja.
export default function PanelKpi({}) {
    const { datos, cargando, error } = usePanelKpi();

    if (cargando || error) return <EstadoCarga cargando={cargando} error={error} textoError="Ocurrió un error al cargar los indicadores" />

    return (
        // row-cols: 2 cards por fila en pantallas chicas, 4 desde lg. g-4 es el espacio entre cards.
        <div className='row row-cols-2 row-cols-lg-4 g-4 mb-3'>
            {datos.map(kpi => (
                // Cada card va dentro de un .col: el espacio entre cards lo da el padding de la columna.
                <div className="col" key={kpi.titulo}>
                    <KpiCard {...kpi} />
                </div>
            ))}
        </div>
    )
}
