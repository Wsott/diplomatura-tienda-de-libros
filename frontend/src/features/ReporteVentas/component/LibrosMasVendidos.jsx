import Heading from "../../../shared/components/atoms/heading/Heading"
import Card from "../../../shared/components/atoms/card/Card"
import Tabla from "../../../shared/components/molecules/tabla/Tabla"
import { formatoPesos } from "../../../shared/utils/formato"

// Tabla "Libros mas vendidos": posicion, libro, autor, unidades e ingresos.
// - libros: [{ libroId, titulo, autor, unidades, ingresos }] ya ordenados de mas a menos vendido (viene del reporte).
export default function LibrosMasVendidos ({ libros = [] }) {
    // La posicion se calcula con el lugar en la lista
    const filas = libros.map((l, i) => ({ ...l, posicion: i + 1 }));

    const columnas = [
        { titulo: '#',        clave: 'posicion' },
        { titulo: 'Libro',    render: l => <span className="fw-bold">{l.titulo}</span> },
        { titulo: 'Autor',    clave: 'autor' },
        { titulo: 'Unidades', clave: 'unidades' },
        { titulo: 'Ingresos', render: l => <span className="text-nowrap">{formatoPesos(l.ingresos)}</span> },
    ];

    return (
        <Card padding="p-3" clase="h-100">
            <Heading grado={2} tamanho={5} clase="mb-3">Libros más vendidos</Heading>
            <Tabla columnas={columnas} filas={filas} claveFila="libroId" vacio="No hay ventas en el período" />
        </Card>
    )
}
