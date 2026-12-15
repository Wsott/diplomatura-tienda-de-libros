import Heading from "../../../shared/components/atoms/heading/Heading"
import Card from "../../../shared/components/atoms/card/Card"
import Grafico from "../../../shared/components/molecules/grafico/Grafico"
import { textoDeCategoria } from "../utils/categorias"
import { formatoPesos } from "../../../shared/utils/formato"

// Grafico de barras horizontales con lo gastado en cada categoria (de mayor a menor).
// - resumen: { porCategoria: [{ categoria, total }] }, o null mientras carga (ver useResumenGastos).
export default function GastosPorCategoria ({ resumen }) {
    const datos = (resumen?.porCategoria ?? []).map(c => ({ categoria: textoDeCategoria(c.categoria), total: c.total }));

    return (
        <Card padding="p-3" clase="mt-3">
            <Heading grado={2} tamanho={5} clase="mb-3">Gastos por categoría</Heading>
            <Grafico tipo="barras" horizontal datos={datos} ejeX="categoria" series={[{ clave: 'total', nombre: 'Total' }]}
                formatoValor={formatoPesos} alto={Math.max(120, datos.length * 48 + 40)} etiqueta="Gastos por categoría" />
        </Card>
    )
}
