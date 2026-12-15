import { useState } from "react"
import Button from "../../../shared/components/atoms/button/Button"
import Heading from "../../../shared/components/atoms/heading/Heading"
import Card from "../../../shared/components/atoms/card/Card"
import Grafico from "../../../shared/components/molecules/grafico/Grafico"
import { formatoPesos } from "../../../shared/utils/formato"
import { AGRUPACIONES, agruparPorPeriodo } from "../utils/periodos"

// Grafico de barras "Ventas por periodo" con botones para ver las ventas por dia, semana o mes.
// - dias: [{ fecha, total }] ventas de cada dia con ventas (viene del reporte). La agrupacion se hace aca,
//   asi cambiar de Dia a Semana o Mes no vuelve a pedir nada.
// Guarda solo la agrupacion elegida (arranca en semana).
export default function VentasPorPeriodo ({ dias = [] }) {
    const [agrupacion, setAgrupacion] = useState('semana');
    const datos = agruparPorPeriodo(dias, agrupacion);

    return (
        <Card padding="p-3" clase="h-100">
            <Heading grado={2} tamanho={5} clase="mb-3">Ventas por período</Heading>

            <div className="d-flex gap-2 mb-3" role="group" aria-label="Agrupar ventas por">
                {Object.entries(AGRUPACIONES).map(([clave, { texto }]) => (
                    <Button key={clave} variante={clave === agrupacion ? 'solid' : 'light'} aria-pressed={clave === agrupacion}
                        onClick={() => setAgrupacion(clave)}>{texto}</Button>
                ))}
            </div>

            <Grafico tipo="barras" datos={datos} ejeX="etiqueta" series={[{ clave: 'total', nombre: 'Ventas' }]}
                formatoValor={formatoPesos} formatoEtiqueta={(fila) => fila.nombre} alto={280}
                etiqueta={`Ventas por ${AGRUPACIONES[agrupacion].texto.toLowerCase()}`} />
        </Card>
    )
}
