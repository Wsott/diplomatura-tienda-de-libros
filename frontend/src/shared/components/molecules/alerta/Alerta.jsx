import Badge from "../../atoms/badge/Badge";
import Text from "../../atoms/text/Text";

export default function Alerta({ variante = 'warning', etiqueta, children, accion }) {
    return (
        <div className={`alert alert-light border border-dark d-flex flex-column flex-md-row align-items-md-center gap-2 ${variante == 'error'? 'border-2' : ''}`} role="alert">
            <Badge>{etiqueta}</Badge>
            <Text clase="flex-grow-1">{children}</Text>
            {accion}
        </div>
    );
}