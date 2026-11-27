import Button from "../../atoms/button/Button";
import Card from "../../atoms/card/Card";
import FormField from "../../molecules/formField/FormField";

// Barra de filtros generica. No sabe que se filtra: cada uso le dice que campos mostrar.
// Se queda en shared porque no depende de ninguna feature.
// - campos: lista de campos. Cada uno lleva las props de FormField (id, label, tipo, placeholder,
//   opciones para los select y radio, minimo/maximo para fechas...) y ademas:
//     nombre: clave con la que el valor sale en onBuscar (si no se pasa, se usa el id).
// - etiquetaEnvio: texto del boton.
// - onBuscar(valores): se llama al apretar el boton (o Enter) con un objeto { nombre: valor }.
//   Ej. { busqueda: 'borges', categoria: 'Todas', estado: 'Stock bajo' }.
// Los campos no son controlados: el navegador guarda lo escrito y se lee recien al enviar.
export default function FilterBar ({ campos = [], etiquetaEnvio = 'Filtrar', onBuscar }) {
    const manejarEnvio = (evento) => {
        evento.preventDefault(); // sin esto el formulario recargaria la pagina
        onBuscar?.(Object.fromEntries(new FormData(evento.currentTarget)));
    };

    return (
        <Card padding="p-3" clase="mb-3">
            <form className="row g-3 align-items-end" onSubmit={manejarEnvio}>
                {campos.map(({ nombre, ...campo }) => <div key={campo.id} className="col-12 col-md-6 col-lg">
                    <FormField {...campo} name={nombre ?? campo.id} clase='mb-0'/>
                </div>)}
                <div className="col-12 col-lg-auto">
                    <Button type="submit" anchoCompleto>{etiquetaEnvio}</Button>
                </div>
            </form>
        </Card>
    )
}
