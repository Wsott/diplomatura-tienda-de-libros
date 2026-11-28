import Button from "../../shared/components/atoms/button/Button";
import PageHeader from "../../shared/components/molecules/pageHeader/PageHeader";
import PanelGastos from "../../features/Gastos/component/PanelGastos";

// Pagina "Gastos": solo compone. El boton Exportar todavia no hace nada.
export default function PrivateGastos () {
    return (
        <div>
            <PageHeader titulo="Gastos" acciones={<Button variante="outline">Exportar</Button>} />
            <PanelGastos />
        </div>
    )
}
