import Heading from "../../../shared/components/atoms/heading/Heading"
import Image from "../../../shared/components/atoms/image/Image"
import Text from "../../../shared/components/atoms/text/Text"
import PanelCard from "../../../shared/components/molecules/panelCard/PanelCard"
import { calcularPrecioFinal, textoDescuento } from "../utils/precioPromocion"

const pesos = (numero) => `$ ${numero.toLocaleString('es-AR')}`;

// Vista previa de como se veria un libro con la promocion en la tienda.
// Es solo para mostrar: no guarda nada, se redibuja con lo que llegue por props.
// - libro: { titulo, autor, portadaUrl, precio } del libro de muestra, o undefined si todavia no hay ninguno.
// - tipo: 'porcentaje' | 'monto_fijo'.
// - valor: valor del descuento (texto o numero; vacio o invalido muestra [X]).
// - nota: texto chico bajo el titulo que explica de que libro es la muestra.
export default function VistaPreviaPromocion ({ libro, tipo, valor, nota }) {
    const precioFinal = libro && calcularPrecioFinal(libro.precio, tipo, valor);
    const hayDescuento = libro && precioFinal !== libro.precio;

    return (
        <PanelCard titulo="Vista previa en la tienda">
            {nota && <Text secundario pequenho clase="mb-3">{nota}</Text>}
            <div className="card border-secondary-subtle" style={{ maxWidth: '15rem' }} aria-live="polite">
                <div className="p-2 position-relative">
                    <span className="badge text-bg-dark rounded-pill position-absolute top-0 start-0 m-3 z-1">
                        {textoDescuento(tipo, valor)}
                    </span>
                    <Image src={libro?.portadaUrl} alt={libro ? `Portada de ${libro.titulo}` : ''} etiqueta="Portada" sinPuntas />
                    <Heading grado={3} tamanho={6} clase="mt-2 mb-0">{libro?.titulo ?? 'Título del libro'}</Heading>
                    <Text secundario pequenho>{libro?.autor ?? 'Autor/a'}</Text>
                    {libro && (
                        <div className="d-flex align-items-baseline gap-2">
                            <span className="fw-bold fs-5">{pesos(precioFinal)}</span>
                            {hayDescuento && <Text as="span" secundario pequenho tachado>{pesos(libro.precio)}</Text>}
                        </div>
                    )}
                </div>
            </div>
        </PanelCard>
    )
}
