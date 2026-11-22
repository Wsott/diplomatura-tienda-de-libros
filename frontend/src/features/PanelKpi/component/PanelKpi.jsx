import KpiCard from "../../../shared/components/molecules/kpicard/KpiCard";
import { usePanelKpi } from "../hooks/usePanelKpi";

// Fila de KpiCard del inicio del panel.
// Pide los datos con el hook y se los pasa a cada KpiCard; KpiCard solo los dibuja.
export default function PanelKpi({}) {
    const { datos, cargando, error } = usePanelKpi();

    if (cargando) return (
        <p>Cargando...</p>
    )
    if (error) return (
        <p>Ocurrio un error</p>
    )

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
