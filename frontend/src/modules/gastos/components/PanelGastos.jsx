import { useState } from "react"
import FilterBar from "../../../shared/components/organisms/filterBar/FilterBar"
import { useAviso } from "../../../shared/hooks/useAviso"
import { useFiltrosPaginados } from "../../../shared/hooks/useFiltrosPaginados"
import { TODAS_CATEGORIAS_GASTO } from "../services/gastosService"
import { useResumenGastos } from "../hooks/useGastos"
import { CATEGORIAS_GASTO } from "../utils/categorias"
import FormGasto from "./FormGasto"
import GastosPorCategoria from "./GastosPorCategoria"
import ResumenGastos from "./ResumenGastos"
import TablaGastos from "./TablaGastos"

// Filtros con los que arranca la pantalla: sin filtrar nada
const FILTROS_INICIALES = { desde: '', hasta: '', categoria: TODAS_CATEGORIAS_GASTO };

// Campos de la barra de filtros: 'Todas' y despues el texto de cada categoria
const CAMPOS = [
    { id: 'fil-desde',     nombre: 'desde',     label: 'Desde',     tipo: 'date' },
    { id: 'fil-hasta',     nombre: 'hasta',     label: 'Hasta',     tipo: 'date' },
    { id: 'fil-categoria', nombre: 'categoria', label: 'Categoría', tipo: 'select', opciones: [TODAS_CATEGORIAS_GASTO, ...Object.values(CATEGORIAS_GASTO).map(c => c.texto)] },
];

// Pantalla de gastos: filtros arriba; a la izquierda el formulario para registrar o editar un gasto;
// a la derecha la tabla con su paginado y debajo las tarjetas de resumen y el grafico por categoria.
// Guarda lo que comparten las partes: los filtros aplicados, la pagina, el gasto que se esta editando y el aviso (Toast).
export default function PanelGastos () {
    const { filtros, pagina, buscar, setPagina } = useFiltrosPaginados(FILTROS_INICIALES);
    const [gastoEnEdicion, setGastoEnEdicion] = useState(null); // el gasto que carga el formulario, o null si es uno nuevo
    const [reinicios, setReinicios] = useState(0); // sube al guardar: cambia la key del formulario para que arranque limpio
    const { mostrarAviso, avisoToast } = useAviso();
    const { datos: resumen } = useResumenGastos(filtros);

    // Despues de guardar: el formulario vuelve a "nuevo" y se avisa
    const alGuardar = (mensaje) => {
        setGastoEnEdicion(null);
        setReinicios(n => n + 1);
        mostrarAviso('success', mensaje);
    };

    return (
        <>
            <FilterBar campos={CAMPOS} etiquetaEnvio="Aplicar" onBuscar={buscar} />

            <div className="row g-4">
                {/* En pantallas muy anchas el formulario se angosta para que la tabla entre sin scroll horizontal */}
                <div className="col-lg-4 col-xl-3">
                    <FormGasto key={`${gastoEnEdicion?.id ?? 'nuevo'}-${reinicios}`} gasto={gastoEnEdicion}
                        onGuardado={alGuardar} onCancelar={() => setGastoEnEdicion(null)} onError={(mensaje) => mostrarAviso('error', mensaje)} />
                </div>
                <div className="col-lg-8 col-xl-9">
                    <TablaGastos filtros={filtros} pagina={pagina} onCambiarPagina={setPagina} onEditar={setGastoEnEdicion} onAviso={mostrarAviso} />
                    <ResumenGastos resumen={resumen} />
                    <GastosPorCategoria resumen={resumen} />
                </div>
            </div>

            {avisoToast}
        </>
    )
}
