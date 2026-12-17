import Button from "../../../shared/components/atoms/button/Button"
import FilterBar from "../../../shared/components/organisms/filterBar/FilterBar"
import { useFiltrosPaginados } from "../../../shared/hooks/useFiltrosPaginados"
import { RUTAS } from "../../../app/router/rutas"
import { TODOS_LOS_ESTADOS } from "../services/solicitudesService"
import { ESTADOS, opcionesDe, TIPOS } from "../utils/catalogos"
import TablaSolicitudes from "./TablaSolicitudes"

// Opciones del filtro Estado: Todos y despues cada estado
const OPCIONES_ESTADO = opcionesDe(ESTADOS, 'Todos');

// Campos de la barra de filtros
const CAMPOS = [
    { id: 'sol-busqueda', nombre: 'busqueda', label: 'Buscar N° de solicitud, pedido o cliente', tipo: 'text', placeholder: 'Ej. S-0002, 1003 o Ana' },
    { id: 'sol-estado',   nombre: 'estado',   label: 'Estado', tipo: 'select', opciones: OPCIONES_ESTADO },
    { id: 'sol-desde',    nombre: 'desde',    label: 'Desde',  tipo: 'date' },
];

// Listado de reclamos o de devoluciones: filtros, boton para registrar una nueva y tabla.
// - tipo: 'reclamo' o 'devolucion'. Solo muestra las de ese tipo.
// Guarda los filtros aplicados y la pagina. Quien lo usa le cambia la `key` al cambiar de tipo.
export default function PanelSolicitudes ({ tipo }) {
    // El tipo va dentro de los filtros guardados: un objeto nuevo en cada render haria pedir los datos sin parar
    const { filtros, pagina, buscar: aplicarFiltros, setPagina } = useFiltrosPaginados({ busqueda: '', estado: TODOS_LOS_ESTADOS, desde: '', tipo });

    // Al aplicar filtros se agrega el tipo y se vuelve a la primera pagina
    const buscar = (valores) => aplicarFiltros({ ...valores, tipo });

    return (
        <>
            <div className="d-flex justify-content-end mb-3">
                <Button url={`${RUTAS.panelSolicitudNueva}?tipo=${tipo}`}>+ Registrar {TIPOS[tipo].toLowerCase()}</Button>
            </div>
            <FilterBar campos={CAMPOS} onBuscar={buscar} />
            <TablaSolicitudes filtros={filtros} pagina={pagina} onCambiarPagina={setPagina} />
        </>
    )
}
