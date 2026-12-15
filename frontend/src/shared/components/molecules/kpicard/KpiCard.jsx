import { Link } from "react-router";
import Text from "../../atoms/text/Text";
import Card from "../../atoms/card/Card";

// Tarjeta con un dato destacado.
// - titulo: nombre del dato (texto gris arriba).
// - valor: el dato (texto grande). Con `redireccion` es un link a esa ruta.
// - detalle: texto chico opcional bajo el valor (ej. el monto de una categoria).
export default function KpiCard({titulo, valor, detalle, redireccion = null, clase = ''}) {

    return (
        <Card padding="p-3" clase={`h-100 ${clase}`}>
            <Text secundario={true}>{titulo}</Text>
            <Text negrita={true} clase="fs-3">{redireccion? <Link to={redireccion}>{valor}</Link> : valor}</Text>
            {detalle && <Text secundario={true} pequenho={true}>{detalle}</Text>}
        </Card>
    )
}
