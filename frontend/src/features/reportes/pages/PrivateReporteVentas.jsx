import Button from "../../../shared/components/atoms/button/Button";
import PageHeader from "../../../shared/components/molecules/pageHeader/PageHeader";
import PanelReporteVentas from "../components/PanelReporteVentas";

// Pagina "Reporte de ventas": solo compone. El boton Exportar todavia no hace nada.
export default function PrivateReporteVentas () {
    return (
        <div>
            <PageHeader titulo="Reporte de ventas" acciones={<Button variante="outline">Exportar</Button>} />
            <PanelReporteVentas />
        </div>
    )
}
