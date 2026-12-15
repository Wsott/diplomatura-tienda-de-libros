import Heading from '../../../shared/components/atoms/heading/Heading';
import Card from '../../../shared/components/atoms/card/Card';
import Button from '../../../shared/components/atoms/button/Button';
import { RUTAS } from '../../../app/router/rutas';

// Tarjeta «Accesos rápidos» del inicio del panel: botones que llevan a las tareas mas comunes.
// No recibe nada ni pide datos: los destinos salen de RUTAS.
export default function AccesosRapidos () {
    return (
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
    )
}
