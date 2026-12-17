import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'

/**
 * Portada del libro con espacio reservado.
 *
 * El contenedor (`.public-book-cover`) tiene proporción fija por CSS, así que ocupa
 * su lugar desde el primer render y la card no "salta" cuando llega la imagen.
 * Mientras carga se ve un spinner; si falla, un recuadro "Sin portada".
 *
 * @param {Object} props
 * @param {string} props.src - URL de la portada.
 * @param {string} props.alt - Texto alternativo de la imagen.
 * @param {boolean} [props.enPreventa] - Si es true, muestra la insignia "Preventa".
 * @returns {JSX.Element}
 */
function Portada({ src, alt, enPreventa }) {
  const [cargada, setCargada] = useState(false)
  const [fallo, setFallo] = useState(false)
  const imgRef = useRef(null)

  // Si la imagen ya estaba en caché, puede estar completa antes de que React
  // enganche `onLoad`; sin este chequeo el spinner quedaría girando para siempre.
  useEffect(() => {
    const img = imgRef.current
    if (img?.complete && img.naturalWidth > 0) setCargada(true)
  }, [])

  return (
    <div className="public-book-cover">
      {!cargada && !fallo && <span className="public-spinner" role="status" aria-label="Cargando portada" />}
      {fallo
        ? <span className="public-book-cover-vacia">Sin portada</span>
        : <img
            ref={imgRef}
            src={src}
            alt={alt}
            className={cargada ? 'public-book-img public-book-img-lista' : 'public-book-img'}
            onLoad={() => setCargada(true)}
            onError={() => setFallo(true)}
          />}
      {enPreventa && <span className="public-badge">Preventa</span>}
    </div>
  )
}

/**
 * Card de un libro para las grillas públicas (catálogo, inicio, cuenta).
 *
 * @param {Object} props
 * @param {Object} props.libro - Libro a mostrar.
 * @param {Function} props.onAgregar - Se llama con el libro al presionar "Agregar al carrito".
 * @returns {JSX.Element}
 */
export default function BookCard({ libro, onAgregar }) {
  return <article className="public-book">
    {/* key por URL: si cambia la portada, el estado de carga se reinicia */}
    <Portada key={libro.portadaUrl} src={libro.portadaUrl} alt={`Portada de ${libro.titulo}`} enPreventa={libro.enPreventa} />
    <Link to={`/libro/${libro.id}`}><strong>{libro.titulo}</strong></Link>
    <span className="public-muted">{libro.autor}</span>
    <div className="public-price">$ {libro.precioActual.toLocaleString('es-AR')}</div>
    <button className="public-button" disabled={libro.stock.actual < 1 || libro.enPreventa} onClick={() => onAgregar(libro)}>{libro.enPreventa ? 'Preventa no disponible' : libro.stock.actual < 1 ? 'Sin stock' : 'Agregar al carrito'}</button>
  </article>
}
