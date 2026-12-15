import PanelCard from "../../../shared/components/molecules/panelCard/PanelCard";
import Grafico from "../../../shared/components/molecules/grafico/Grafico";
import Text from "../../../shared/components/atoms/text/Text";
import { formatoPesos } from "../../../shared/utils/formato";
import { usePanelVentas } from "../hooks/usePanelVentas";
import EstadoCarga from "../../../shared/components/molecules/estadoCarga/EstadoCarga"

// '2026-11-18' -> '18/11' (se arma con el texto para evitar problemas de zona horaria)
const diaMes = (fecha) => {
    const [, mes, dia] = fecha.split('-');
    return `${dia}/${mes}`;
};

// Grafico de barras "Ventas de la semana" del inicio del panel.
// Pide los datos con el hook y se los pasa al Grafico generico, que solo se ocupa de dibujarlos.
export default function PanelVentas () {
    const { datos, cargando, error } = usePanelVentas();

    if (cargando || error) return <EstadoCarga cargando={cargando} error={error} textoError="Ocurrió un error al cargar las ventas" />

    // La semana va de lunes (primer dia) a domingo (ultimo)
    const desde = datos[0]?.fecha;
    const hasta = datos[datos.length - 1]?.fecha;

    return (
        <PanelCard titulo={'Ventas de la semana'}>
            {/* Indica que semana se esta viendo, para no depender de que el usuario lo deduzca */}
            {desde && <Text secundario pequenho clase="mb-2">Semana del {diaMes(desde)} al {diaMes(hasta)}</Text>}
            <Grafico
                tipo="barras"
                datos={datos}
                ejeX="dia"
                series={[{ clave: 'total', nombre: 'Ventas' }]}
                formatoValor={formatoPesos}
                // Titulo del tooltip: "Miércoles 18/11" en lugar de la abreviatura "X"
                formatoEtiqueta={(fila) => `${fila.nombre} ${diaMes(fila.fecha)}`}
                etiqueta="Ventas de cada dia de la semana"
            />
        </PanelCard>
    )
}
