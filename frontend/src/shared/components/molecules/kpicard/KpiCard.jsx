import { Link } from "react-router";
import Text from "../../atoms/text/Text";
import Card from "../../atoms/card/Card";

export default function KpiCard({titulo, valor, redireccion = null, clase = ''}) {

    return (
        <Card padding="p-3" clase="h-100">
            <Text secundario={true}>{titulo}</Text>
            <Text negrita={true} clase="fs-3">{redireccion? <Link to={redireccion}>{valor}</Link> : valor}</Text>
        </Card>
    )
}