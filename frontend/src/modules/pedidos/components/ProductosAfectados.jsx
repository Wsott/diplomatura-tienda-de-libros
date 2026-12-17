import Checkbox from "../../../shared/components/atoms/checkbox/Checkbox"
import FormField from "../../../shared/components/molecules/formField/FormField"

// Lista de los libros del pedido para elegir cuales estan afectados y cuantas unidades.
// - items: libros del pedido ([{ libroId, titulo, cantidad }]); `cantidad` es el maximo que se puede elegir.
// - seleccion: { [libroId]: cantidad } de los libros tildados (la cantidad como texto, para poder escribirla).
// - onChange(seleccion): se llama con la seleccion nueva al tildar, destildar o cambiar una cantidad.
// - error: texto de error del campo.
// Si no hay pedido elegido, `items` esta vacio y muestra un aviso.
export default function ProductosAfectados ({ items = [], seleccion, onChange, error }) {
    // Tilda un libro (con 1 unidad) o lo destilda
    const alternar = (libroId, tildado) => {
        const nueva = { ...seleccion };
        if (tildado) nueva[libroId] = '1';
        else delete nueva[libroId];
        onChange(nueva);
    };

    return (
        <div className="mb-3">
            <div className="fw-bold mb-2">Productos afectados</div>
            {items.length === 0 && <p className="text-secondary mb-0">Elegí un pedido para ver sus productos.</p>}
            {items.map(item => {
                const tildado = seleccion[item.libroId] !== undefined;
                return (
                    <div key={item.libroId} className="row g-2 align-items-center mb-2">
                        <div className="col">
                            <Checkbox id={`sol-item-${item.libroId}`} texto={`${item.titulo} (pedidos: ${item.cantidad})`}
                                marcado={tildado} onChange={(e) => alternar(item.libroId, e.target.checked)} />
                        </div>
                        <div className="col-4 col-sm-3">
                            <FormField id={`sol-cant-${item.libroId}`} name={`cantidad-${item.libroId}`} label="Cantidad" tipo="number" clase="mb-0"
                                minimo="1" maximo={String(item.cantidad)} disabled={!tildado}
                                valor={seleccion[item.libroId] ?? ''} onChange={(e) => onChange({ ...seleccion, [item.libroId]: e.target.value })} />
                        </div>
                    </div>
                )
            })}
            {error && <div className="invalid-feedback d-block">{error}</div>}
        </div>
    )
}
