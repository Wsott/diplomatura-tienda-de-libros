import { Link } from "react-router";
import Button from "../../../shared/components/atoms/button/Button";
import Text from "../../../shared/components/atoms/text/Text";
import MiniLibro from "../../../shared/components/molecules/miniLibro/MiniLibro";
import PanelCard from "../../../shared/components/molecules/panelCard/PanelCard";
import { RUTAS } from "../../../app/router/rutas";
import { useStockBajo } from "../hooks/useStockBajo";
import EstadoCarga from "../../../shared/components/molecules/estadoCarga/EstadoCarga"

export default function PanelAlertasStock ({label = 'Reponer'}) {
    const { datos, cargando, error } = useStockBajo();

    if (cargando || error) return <EstadoCarga cargando={cargando} error={error} textoError="Ocurrió un error al cargar las alertas de stock" />

    return (
        <PanelCard titulo={'Alertas de stock'}>
            {datos.map((x) => (
                <div key={x.id} className="d-flex justify-content-between align-items-center gap-2 border-bottom py-2">
                    <MiniLibro titulo={x.titulo} autor={`Quedan ${x.stock.actual}`} portada={x.portadaUrl} />
                    {/* todavia no existe "registrar movimiento de stock", por ahora lleva a la pantalla de stock */}
                    <Button url={RUTAS.panelStock} variante="outline">{label}</Button>
                </div>
            ))}
            {datos.length === 0 && <Text secundario>No hay libros con stock bajo</Text>}
            <Link to={RUTAS.panelStock} className="fw-bold link-dark mt-3 align-self-start">Ver stock</Link>
        </PanelCard>
    )
}
