import { RUTAS } from "../../app/router/rutas";
import Button from "../../shared/components/atoms/button/Button";
import Alerta from "../../shared/components/molecules/alerta/Alerta";
import PageHeader from "../../shared/components/molecules/pageHeader/PageHeader";
import CatalogoStock from "../../features/CatalogoStock/component/CatalogoStock";
import FormMovimientoStock from "../../features/MovimientosStock/component/FormMovimientoStock";
import UltimosMovimientos from "../../features/MovimientosStock/component/UltimosMovimientos";

export default function PrivateCatalogoStock () {
    return (
        <div>
            <PageHeader titulo={'Catálogo y stock'} acciones={<Button url={RUTAS.panelStockNuevo}>+ Alta de libro</Button>} />
            <Alerta etiqueta={'Atención'}>Hay libros por debajo del stock minimo</Alerta>
            <div className="row g-4">
                {/* Izquierda: filtros + tabla de stock + paginado (FilterBar ya trae su propia tarjeta) */}
                <div className="col-lg-8">
                    <CatalogoStock />
                </div>
                {/* Derecha: formulario para registrar un movimiento y los ultimos registrados */}
                <div className="col-lg-4">
                    <FormMovimientoStock />
                    <UltimosMovimientos />
                </div>
            </div>
        </div>
    )
}
