import { useState } from "react"
import { useLocation } from "react-router"
import Toast from "../../../shared/components/molecules/toast/Toast"
import PanelSolicitudes from "../../Solicitudes/component/PanelSolicitudes"
import FilterBar from "../../../shared/components/organisms/filterBar/FilterBar"
import Pestanias from "../../../shared/components/molecules/pestanias/Pestanias"
import { TODOS_LOS_ESTADOS } from "../api/pedidosApi"
import { OPCIONES_ESTADO } from "../utils/estadoPedido"
import PanelLateralPedido from "./PanelLateralPedido"
import TablaPedidos from "./TablaPedidos"

// Filtros con los que arranca la pantalla: sin filtrar nada
const FILTROS_INICIALES = { busqueda: '', estado: TODOS_LOS_ESTADOS, desde: '' };

// Pestanias de la pantalla: Reclamos y Devoluciones muestran el listado de la feature Solicitudes.
const PESTANIAS = [
    { clave: 'pedidos', texto: 'Pedidos' },
    { clave: 'reclamos', texto: 'Reclamos' },
    { clave: 'devoluciones', texto: 'Devoluciones' },
];

// Campos de la barra de filtros
const CAMPOS = [
    { id: 'fil-busqueda', nombre: 'busqueda', label: 'Buscar por N° de pedido o cliente', tipo: 'text', placeholder: 'Ej. 1004 o Ana' },
    { id: 'fil-estado',   nombre: 'estado',   label: 'Estado', tipo: 'select', opciones: OPCIONES_ESTADO },
    { id: 'fil-desde',    nombre: 'desde',    label: 'Desde',  tipo: 'date' },
];

// Pantalla de pedidos y atencion al cliente: pestanias, filtros arriba, la tabla de pedidos a la izquierda y,
// a la derecha, la informacion basica del pedido elegido. Guarda la pestania, los filtros aplicados,
// la pagina y el pedido seleccionado.
export default function PanelPedidos () {
    // Al volver de guardar un reclamo o devolucion, la ruta trae la pestania a abrir y el aviso a mostrar
    const { state } = useLocation();
    const [pestania, setPestania] = useState(state?.pestania ?? 'pedidos');
    const [aviso, setAviso] = useState(state?.aviso ? { id: 'desde-formulario', mensaje: state.aviso } : null);
    const [filtros, setFiltros] = useState(FILTROS_INICIALES);
    const [pagina, setPagina] = useState(1);
    const [seleccionado, setSeleccionado] = useState(null); // el pedido elegido (fila completa), o null

    // Al aplicar filtros se vuelve a la primera pagina y se suelta la seleccion
    const buscar = (valores) => {
        setFiltros(valores);
        setPagina(1);
        setSeleccionado(null);
    };

    return (
        <>
            <Pestanias pestanias={PESTANIAS} activa={pestania} onCambiar={setPestania} />

            {pestania === 'reclamos' && <PanelSolicitudes key="reclamo" tipo="reclamo" />}
            {pestania === 'devoluciones' && <PanelSolicitudes key="devolucion" tipo="devolucion" />}

            {pestania === 'pedidos' && (
                <>
                    <FilterBar campos={CAMPOS} onBuscar={buscar} />
                    <div className="row g-4">
                        <div className="col-lg-8">
                            <TablaPedidos filtros={filtros} pagina={pagina} onCambiarPagina={setPagina}
                                seleccionadoId={seleccionado?.id ?? null} onSeleccionar={setSeleccionado} />
                        </div>
                        <div className="col-lg-4">
                            <PanelLateralPedido pedido={seleccionado} />
                        </div>
                    </div>
                </>
            )}

            {aviso && <Toast key={aviso.id} tipo="success" mensaje={aviso.mensaje} onCerrar={() => setAviso(null)} />}
        </>
    )
}
