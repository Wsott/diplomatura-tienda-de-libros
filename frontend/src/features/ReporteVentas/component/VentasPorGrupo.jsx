import Heading from "../../../shared/components/atoms/heading/Heading"
import Card from "../../../shared/components/atoms/card/Card"
import Grafico from "../../../shared/components/molecules/grafico/Grafico"
import { formatoPesos } from "../../../shared/utils/formato"

// Tarjeta con un grafico de barras horizontales de las ventas agrupadas (por categoria, por autor...).
// - titulo: titulo de la tarjeta.
// - datos: lista de objetos [{ [ejeX]: nombre, total }] ya ordenada de mayor a menor.
// - ejeX: campo de cada objeto con el nombre del grupo ('categoria' o 'autor').
export default function VentasPorGrupo ({ titulo, datos = [], ejeX }) {
    return (
        <Card padding="p-3" clase="h-100">
            <Heading grado={2} tamanho={5} clase="mb-3">{titulo}</Heading>
            <Grafico tipo="barras" horizontal datos={datos} ejeX={ejeX} series={[{ clave: 'total', nombre: 'Ventas' }]}
                formatoValor={formatoPesos} alto={Math.max(120, datos.length * 44 + 40)} etiqueta={titulo} />
        </Card>
    )
}
