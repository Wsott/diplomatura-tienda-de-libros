import { useState } from "react"
import Text from "../../../shared/components/atoms/text/Text"
import FilterBar from "../../../shared/components/organisms/filterBar/FilterBar"
import { TODAS_CATEGORIAS_REPORTE, TODOS_AUTORES_REPORTE } from "../services/reporteVentasService"
import { useOpcionesReporte, useReporteVentas } from "../hooks/useReporteVentas"
import LibrosMasVendidos from "./LibrosMasVendidos"
import ResumenReporte from "./ResumenReporte"
import VentasPorGrupo from "./VentasPorGrupo"
import VentasPorPeriodo from "./VentasPorPeriodo"

// Filtros con los que arranca la pantalla: sin filtrar nada
const FILTROS_INICIALES = { desde: '', hasta: '', categoria: TODAS_CATEGORIAS_REPORTE, autor: TODOS_AUTORES_REPORTE };

// Pantalla del reporte de ventas: filtros arriba, cuatro tarjetas con los numeros principales, ventas por
// periodo y por categoria, y abajo ventas por autor y libros mas vendidos.
// Guarda los filtros aplicados y le pasa a cada parte la porcion del reporte que dibuja.
export default function PanelReporteVentas () {
    const [filtros, setFiltros] = useState(FILTROS_INICIALES);
    const { datos: opciones } = useOpcionesReporte();
    const { datos: reporte, error } = useReporteVentas(filtros);

    // Mientras llegan las opciones los selects solo tienen la opcion "sin filtro"
    const campos = [
        { id: 'fil-desde',     nombre: 'desde',     label: 'Desde',     tipo: 'date' },
        { id: 'fil-hasta',     nombre: 'hasta',     label: 'Hasta',     tipo: 'date' },
        { id: 'fil-categoria', nombre: 'categoria', label: 'Categoría', tipo: 'select', opciones: opciones?.categorias ?? [TODAS_CATEGORIAS_REPORTE] },
        { id: 'fil-autor',     nombre: 'autor',     label: 'Autor',     tipo: 'select', opciones: opciones?.autores ?? [TODOS_AUTORES_REPORTE] },
    ];

    return (
        <>
            <FilterBar campos={campos} etiquetaEnvio="Aplicar" onBuscar={setFiltros} />

            {error && <Text clase="mb-3">Ocurrió un error al cargar el reporte</Text>}
            {!error && (
                <>
                    <ResumenReporte kpis={reporte?.kpis} />

                    <div className="row g-3 mb-3">
                        <div className="col-12 col-lg-7"><VentasPorPeriodo dias={reporte?.ventasPorDia} /></div>
                        <div className="col-12 col-lg-5"><VentasPorGrupo titulo="Ventas por categoría" datos={reporte?.ventasPorCategoria} ejeX="categoria" /></div>
                    </div>

                    <div className="row g-3">
                        <div className="col-12 col-lg-5"><VentasPorGrupo titulo="Ventas por autor" datos={reporte?.ventasPorAutor} ejeX="autor" /></div>
                        <div className="col-12 col-lg-7"><LibrosMasVendidos libros={reporte?.masVendidos} /></div>
                    </div>
                </>
            )}
        </>
    )
}
