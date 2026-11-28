import { useParams } from "react-router";
import FormPedido from "../../features/Pedidos/component/FormPedido";

// Pagina del pedido (ruta /panel/pedidos/continuar/:id): solo toma el id de la url y compone el formulario.
export default function PrivateContinuarPedido () {
    const { id } = useParams();
    return <FormPedido id={Number(id)} />
}
