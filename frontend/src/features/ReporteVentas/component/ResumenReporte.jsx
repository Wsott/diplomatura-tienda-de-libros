import KpiCard from "../../../shared/components/molecules/kpicard/KpiCard"
import { formatoPesos } from "../../../shared/utils/formato"

// Cuatro tarjetas con los numeros principales del reporte.
// - kpis: { ventas, pedidos, ticketPromedio, librosVendidos }, o undefined mientras carga (ver useReporteVentas).
export default function ResumenReporte ({ kpis }) {
    const tarjetas = [
        { titulo: 'Ventas del período',  valor: kpis && formatoPesos(kpis.ventas) },
        { titulo: 'Cantidad de pedidos', valor: kpis?.pedidos },
        { titulo: 'Ticket promedio',     valor: kpis && formatoPesos(kpis.ticketPromedio) },
        { titulo: 'Libros vendidos',     valor: kpis?.librosVendidos },
    ];
    return (
        <div className="row g-3 mb-3">
            {tarjetas.map(t => (
                <div key={t.titulo} className="col-12 col-sm-6 col-lg-3">
                    <KpiCard titulo={t.titulo} valor={t.valor ?? '—'} />
                </div>
            ))}
        </div>
    )
}
