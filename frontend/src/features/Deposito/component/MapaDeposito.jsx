import Badge from "../../../shared/components/atoms/badge/Badge"
import Text from "../../../shared/components/atoms/text/Text"
import EstadoCarga from "../../../shared/components/molecules/estadoCarga/EstadoCarga"
import PanelCard from "../../../shared/components/molecules/panelCard/PanelCard"
import { useMapaDeposito } from "../hooks/useDeposito"

// Mapa simplificado del deposito: una fila horizontal por zona con su cantidad de titulos y un aviso si hay stock bajo.
// - zonaElegida: nombre de la zona seleccionada (se resalta) o 'Todas' si no hay ninguna.
// - onElegir(zona): se llama al hacer click en una zona. Si se hace click en la que ya esta elegida, se llama con null
//   para que quien lo usa vuelva a mostrar todo el deposito.
// Siempre cuenta todos los libros: los filtros no cambian el mapa.
export default function MapaDeposito ({ zonaElegida, onElegir }) {
    const { datos, cargando, error } = useMapaDeposito();

    return (
        <PanelCard titulo="Mapa del depósito">
            <EstadoCarga datos={datos} cargando={cargando} error={error} textoError="Ocurrió un error al cargar el mapa" clase="" />
            {datos && (
                // Lista vertical de filas horizontales: nombre a la izquierda; titulos y aviso a la derecha
                <div className="d-flex flex-column gap-2 mb-3">
                    {datos.map(z => {
                        const elegida = z.zona === zonaElegida;
                        return (
                            <button key={z.zona} type="button" aria-pressed={elegida} onClick={() => onElegir(elegida ? null : z.zona)}
                                className={`btn text-start w-100 bg-white rounded px-3 py-2 border d-flex flex-wrap align-items-center justify-content-between gap-2 ${elegida ? 'border-dark border-3' : 'border-secondary-subtle'}`}>
                                <span className="fw-bold">{z.zona}</span>
                                <span className="d-flex align-items-center gap-2">
                                    <span className="small text-secondary">{z.titulos} {z.titulos === 1 ? 'título' : 'títulos'}</span>
                                    {z.stockBajo && <Badge tipo="warning" clase="rounded-pill">Stock bajo</Badge>}
                                </span>
                            </button>
                        )
                    })}
                </div>
            )}
            <Text pequenho secundario>Esquema simplificado de zonas; no es un plano real.</Text>
        </PanelCard>
    )
}
