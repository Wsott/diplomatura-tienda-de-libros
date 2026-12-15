import Badge from "../../../shared/components/atoms/badge/Badge"
import Text from "../../../shared/components/atoms/text/Text"
import EstadoCarga from "../../../shared/components/molecules/estadoCarga/EstadoCarga"
import PanelCard from "../../../shared/components/molecules/panelCard/PanelCard"
import { useUltimosMovimientos } from "../hooks/useMovimientosStock"
import { TIPOS } from "../utils/motivos"

// Tipo de Badge de cada tipo de movimiento (ver Badge.module.css)
const BADGE_POR_TIPO = { ingreso: 'okay', egreso: 'no-important' };

// Panel "Últimos movimientos": los 5 movimientos de stock mas recientes (los de ejemplo y los registrados en la app).
// Se actualiza solo cuando se registra uno nuevo.
export default function UltimosMovimientos () {
    const { datos, cargando, error } = useUltimosMovimientos(5);

    return (
        <PanelCard titulo="Últimos movimientos">
            <EstadoCarga datos={datos} cargando={cargando} error={error} textoError="Ocurrió un error al cargar los movimientos" clase="" />
            {datos && datos.length === 0 && <Text secundario>Todavía no hay movimientos</Text>}
            {datos && datos.map(m => (
                <div key={m.id} className="d-flex align-items-center gap-2 py-2">
                    <Badge tipo={BADGE_POR_TIPO[m.tipo]} clase="rounded-pill">{TIPOS[m.tipo]}</Badge>
                    <Text pequenho clase="flex-grow-1">{m.titulo} · {m.cantidad} u.</Text>
                    {/* fecha corta (dd/mm), en hora local */}
                    <Text pequenho secundario>{new Date(m.fecha).toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit' })}</Text>
                </div>
            ))}
        </PanelCard>
    )
}
