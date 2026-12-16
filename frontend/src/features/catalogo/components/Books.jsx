import BookCard from './BookCard'
import { useCatalogo } from '../hooks/useCatalogo'
import { useCarrito } from '../../carrito/hooks/useCarrito'
export default function Books({ count = 4, tipo }) {
  const { datos, cargando, error } = useCatalogo()
  const { agregar } = useCarrito()
  if (cargando) return <p>Cargando libros...</p>
  if (error) return <p>No se pudieron cargar los libros.</p>
  const libros = datos.filter(l => tipo === 'Preventa' ? l.enPreventa : tipo === 'Más vendidos' ? l.masVendido : true).slice(0, count)
  if (!libros.length) return <p>No hay libros disponibles.</p>
  return <div className="public-books">{libros.map(libro => <BookCard key={libro.id} libro={libro} onAgregar={agregar} />)}</div>
}
