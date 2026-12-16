import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { useCatalogo } from '../hooks/useCatalogo'
import { useCarrito } from '../../carrito/hooks/useCarrito'

export default function Detalle() {
  const { id } = useParams()
  const { datos, cargando, error } = useCatalogo()
  const { agregar } = useCarrito()
  const [cantidad, setCantidad] = useState(1)
  if (cargando) return <p>Cargando libro...</p>
  if (error) return <p>No se pudo cargar el libro.</p>
  const libro = datos.find(l => String(l.id) === id)
  if (!libro) return <div className="public-container pv-page"><h1>Libro no encontrado</h1><Link to="/catalogo">Volver al catálogo</Link></div>
  return <div className="public-container pv-page"><div className="pv-detail">
    <img src={libro.portadaUrl} alt={`Portada de ${libro.titulo}`} style={{maxWidth:'100%'}} />
    <div><h1>{libro.titulo}</h1><p>{libro.autor} · {libro.editorial} · ISBN {libro.isbn}</p>
    <h2>$ {libro.precioActual.toLocaleString('es-AR')}</h2><p>{libro.enPreventa ? 'Preventa no disponible' : `Disponibles: ${libro.stock.actual}`}</p>
    <label>Cantidad <input type="number" min="1" max={Math.max(1, libro.stock.actual)} value={cantidad} onChange={e => setCantidad(Math.max(1, Math.min(libro.stock.actual || 1, Number(e.target.value) || 1)))} /></label>
    <button className="public-button" disabled={!libro.stock.actual || libro.enPreventa} onClick={() => agregar(libro, cantidad)}>Agregar al carrito</button></div></div>
    <h2>Sinopsis</h2><p>{libro.sinopsis}</p><p>Idioma: {libro.idioma} · Páginas: {libro.paginas}</p></div>
}
