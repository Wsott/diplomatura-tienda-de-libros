import Heading from '../../shared/components/atoms/heading/Heading';
import Card from '../../shared/components/atoms/card/Card';
import Button from '../../shared/components/atoms/button/Button';
import PanelKpi from '../../features/PanelKpi/component/PanelKpi';
import { RUTAS } from "../../app/router/rutas"
import PanelPedidosResumen from '../../features/PanelPedidosResumen/component/PanelPedidosResumen';
import PanelAlertasStock from '../../features/PanelAlertasStock/component/PanelAlertasStock';
import PanelVentas from '../../features/PanelVentas/component/PanelVentas';

export default function PrivateInicio ({}) {

    return (
        <div className="container-fluid">
            <PanelKpi />
            <Card padding="p-4" clase="mb-4">
                {/* Botones de ancho natural: flex-wrap los baja de fila si no entran, gap-3 es el espacio entre ellos */}
                <Heading grado={2} tamanho={5} clase="mb-3">Accesos rápidos</Heading>
                <div className="d-flex flex-wrap gap-3">
                    <Button url={RUTAS.panelStock}>+ Alta de libro</Button>
                    <Button url={RUTAS.panelStock} variante="outline">Registrar movimiento de stock</Button>
                    <Button url={RUTAS.panelDeposito} variante="outline">Consultar depósito</Button>
                    <Button url={RUTAS.panelPedidos} variante="outline">Ver pedidos</Button>
                </div>
            </Card>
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
