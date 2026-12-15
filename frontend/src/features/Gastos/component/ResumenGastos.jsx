import KpiCard from "../../../shared/components/molecules/kpicard/KpiCard"
import { formatoPesos } from "../../../shared/utils/formato"

// Tarjeta con el resumen de los gastos filtrados: total del periodo.
// - resumen: { total }, o null mientras carga (ver useResumenGastos).
export default function ResumenGastos ({ resumen }) {
    return (
        <div className="row g-3 mt-1">
            <div className="col-12 col-sm-6">
                <KpiCard titulo="Total del período" valor={resumen ? formatoPesos(resumen.total) : '—'} />
            </div>
        </div>
    )
}
