import { Link } from 'react-router'
export default function BookCard({ libro, onAgregar }) {
  return <article className="public-book">
    <div className="public-book-cover"><img src={libro.portadaUrl} alt={`Portada de ${libro.titulo}`} style={{width:'100%',height:'100%',objectFit:'cover'}} />{libro.enPreventa && <span className="public-badge">Preventa</span>}</div>
    <Link to={`/libro/${libro.id}`}><strong>{libro.titulo}</strong></Link>
    <span className="public-muted">{libro.autor}</span>
    <div className="public-price">$ {libro.precioActual.toLocaleString('es-AR')}</div>
    <button className="public-button" disabled={libro.stock.actual < 1 || libro.enPreventa} onClick={() => onAgregar(libro)}>{libro.enPreventa ? 'Preventa no disponible' : libro.stock.actual < 1 ? 'Sin stock' : 'Agregar al carrito'}</button>
  </article>
}
