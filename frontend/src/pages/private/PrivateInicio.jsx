import PanelKpi from '../../features/PanelKpi/component/PanelKpi';
import AccesosRapidos from '../../features/AccesosRapidos/component/AccesosRapidos';
import PanelPedidosResumen from '../../features/PanelPedidosResumen/component/PanelPedidosResumen';
import PanelAlertasStock from '../../features/PanelAlertasStock/component/PanelAlertasStock';
import PanelVentas from '../../features/PanelVentas/component/PanelVentas';

// Pagina de inicio del panel: solo compone. Los KPIs, los accesos y los paneles viven en sus features.
export default function PrivateInicio ({}) {

    return (
        <div className="container-fluid">
            <PanelKpi />
            <AccesosRapidos />
            {/* Pedidos ocupa 8 de 12 columnas y las alertas de stock las 4 restantes */}
            <div className="row g-4">
                <div className="col-lg-8">
                    <PanelPedidosResumen/>
                </div>
                <div className="col-lg-4">
                    <PanelAlertasStock />
                </div>
                <div className="col-12">
                    <PanelVentas />
                </div>
            </div>
        </div>
    )
}
