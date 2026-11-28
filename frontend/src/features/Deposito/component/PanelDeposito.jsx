import { useState } from "react"
import FilterBar from "../../../shared/components/organisms/filterBar/FilterBar"
import { ESTADOS_STOCK } from "../../CatalogoStock/utils/estadoStock"
import { TODAS_ZONAS, TODOS_ESTADOS_DEPOSITO } from "../api/depositoApi"
import { useMapaDeposito } from "../hooks/useDeposito"
import MapaDeposito from "./MapaDeposito"
import TablaEjemplares from "./TablaEjemplares"

// Filtros con los que arranca la pantalla: sin filtrar nada
const FILTROS_INICIALES = { busqueda: '', zona: TODAS_ZONAS, estado: TODOS_ESTADOS_DEPOSITO };

// Opciones del filtro Estado: 'Todos' y despues el texto de cada estado
const OPCIONES_ESTADO = [TODOS_ESTADOS_DEPOSITO, ...Object.values(ESTADOS_STOCK).map(e => e.texto)];

// Consulta de deposito: filtros arriba; a la izquierda la lista de zonas; a la derecha los ejemplares de la zona
// elegida. La zona se elige en el mapa o en el filtro Zona (los dos se mantienen iguales).
// Guarda los filtros aplicados y la pagina.
export default function PanelDeposito () {
    const [filtros, setFiltros] = useState(FILTROS_INICIALES);
    const [pagina, setPagina] = useState(1);
    const { datos: zonas } = useMapaDeposito();

    // Mientras llegan las zonas el select solo tiene 'Todas'. El valor elegido va como valor inicial del campo.
    const campos = [
        { id: 'dep-busqueda', nombre: 'busqueda', label: 'Buscar', placeholder: 'Título, ISBN o ubicación', valor: filtros.busqueda },
        { id: 'dep-zona',     nombre: 'zona',     label: 'Zona',   tipo: 'select', opciones: [TODAS_ZONAS, ...(zonas ?? []).map(z => z.zona)], valor: filtros.zona },
        { id: 'dep-estado',   nombre: 'estado',   label: 'Estado de stock', tipo: 'select', opciones: OPCIONES_ESTADO, valor: filtros.estado },
    ];

    // Al aplicar filtros se vuelve a la primera pagina
    const buscar = (valores) => {
        setFiltros(valores);
        setPagina(1);
    };

    // Elegir una zona en el mapa (o null para volver a ver todo el deposito)
    const elegirZona = (zona) => {
        setFiltros(anteriores => ({ ...anteriores, zona: zona ?? TODAS_ZONAS }));
        setPagina(1);
    };

    return (
        <>
            {/* La key hace que el filtro se arme de nuevo (con la zona nueva) cuando la zona cambia desde el mapa */}
            <FilterBar key={filtros.zona} campos={campos} etiquetaEnvio="Buscar" onBuscar={buscar} />

            <div className="row g-4">
                <div className="col-lg-5 col-xl-4">
                    <MapaDeposito zonaElegida={filtros.zona} onElegir={elegirZona} />
                </div>
                <div className="col-lg-7 col-xl-8">
                    <TablaEjemplares filtros={filtros} pagina={pagina} onCambiarPagina={setPagina} />
                </div>
            </div>
        </>
    )
}
