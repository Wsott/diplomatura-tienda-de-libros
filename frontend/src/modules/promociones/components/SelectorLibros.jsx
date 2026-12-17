import { useState } from "react"
import Checkbox from "../../../shared/components/atoms/checkbox/Checkbox"
import Chip from "../../../shared/components/atoms/chip/Chip"
import Text from "../../../shared/components/atoms/text/Text"
import FormField from "../../../shared/components/molecules/formField/FormField"
import { normalizar } from "../../../shared/utils/texto"

// Elegir varios libros: un buscador, una lista con casillas y los elegidos como chips.
// - libros: [{ id, titulo, autor }] entre los que se puede elegir.
// - seleccionados: lista de ids elegidos.
// - onChange(ids): se llama con la lista nueva de ids cada vez que se tilda o se quita un libro.
// - error: mensaje a mostrar si no se eligio ninguno.
// El texto del buscador se guarda aca porque solo sirve para filtrar la lista.
export default function SelectorLibros ({ libros = [], seleccionados = [], onChange, error }) {
    const [busqueda, setBusqueda] = useState('');

    const texto = normalizar(busqueda);
    const visibles = libros.filter(l => !texto || normalizar(l.titulo).includes(texto) || normalizar(l.autor ?? '').includes(texto));

    // Agrega el libro si no estaba elegido, o lo quita si estaba
    const alternar = (id) => onChange(seleccionados.includes(id) ? seleccionados.filter(s => s !== id) : [...seleccionados, id]);

    return (
        <div>
            <FormField
                id="promo-buscar-libros" label="Buscar libros" placeholder="Escribí título o autor para buscar"
                valor={busqueda} onChange={(evento) => setBusqueda(evento.target.value)} clase="mb-2"
            />

            {/* Lista con scroll propio para que el formulario no se alargue con 36 libros */}
            <div className="border rounded p-2 overflow-auto" style={{ maxHeight: '11rem' }}>
                {visibles.length === 0 && <Text secundario pequenho>No hay libros que coincidan</Text>}
                {visibles.map(l => (
                    <Checkbox key={l.id} id={`promo-libro-${l.id}`} texto={`${l.titulo} · ${l.autor}`}
                        marcado={seleccionados.includes(l.id)} onChange={() => alternar(l.id)} />
                ))}
            </div>

            {seleccionados.length > 0 && (
                <div className="d-flex flex-wrap gap-2 mt-2">
                    {seleccionados.map(id => {
                        const libro = libros.find(l => l.id === id);
                        return <Chip key={id} texto={libro?.titulo ?? `Libro ${id}`} onRemove={() => alternar(id)} />;
                    })}
                </div>
            )}

            {error && <div className="invalid-feedback d-block">{error}</div>}
        </div>
    )
}
