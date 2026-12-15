import PageHeader from "../../shared/components/molecules/pageHeader/PageHeader";
import PanelDeposito from "../../features/Deposito/component/PanelDeposito";

// Pagina «Consulta de deposito»: solo compone.
export default function PrivateDeposito () {
    return (
        <div>
            <PageHeader titulo="Consulta de depósito" />
            <PanelDeposito />
        </div>
    )
}
