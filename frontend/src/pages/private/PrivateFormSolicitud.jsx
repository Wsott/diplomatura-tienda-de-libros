import { useParams, useSearchParams } from "react-router";
import PageHeader from "../../shared/components/molecules/pageHeader/PageHeader";
import FormSolicitud from "../../features/Solicitudes/component/FormSolicitud";

// Pagina para registrar (sin :id) o gestionar (con :id) un reclamo o devolucion. Solo compone.
// Al registrar acepta en la url ?tipo=reclamo|devolucion y ?pedido=<id> para arrancar con esos datos.
export default function PrivateFormSolicitud () {
    const { id } = useParams();
    const [params] = useSearchParams();
    const pedidoId = Number(params.get('pedido')) || undefined;

    return (
        <div>
            <PageHeader titulo={id ? 'Gestionar reclamo o devolución' : 'Registrar reclamo o devolución'} />
            <FormSolicitud key={id ?? `nueva-${pedidoId}`} id={id ? Number(id) : undefined} pedidoId={pedidoId} tipoInicial={params.get('tipo')} />
        </div>
    )
}
