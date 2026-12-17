import { useState } from 'react'
import { useLocation } from 'react-router'
import { useCatalogo } from '../hooks/useCatalogo'
import BookCard from '../components/BookCard'
import { useCarrito } from '../../carrito/hooks/useCarrito'

const normalizar = valor => String(valor || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
export default function Catalogo({ tipo }) {
  const { datos, cargando, error } = useCatalogo()
  const { agregar } = useCarrito()
  const parametros = new URLSearchParams(useLocation().search)
  const [categoria, setCategoria] = useState('')
  const [autor, setAutor] = useState('')
  const [editorial, setEditorial] = useState('')
  const [minimo, setMinimo] = useState('')
  const [maximo, setMaximo] = useState('')
  const [stock, setStock] = useState(false)
  const [orden, setOrden] = useState('vendidos')
  const q = normalizar(parametros.get('q'))
  if (cargando) return <p>Cargando catálogo...</p>
  if (error) return <p>No se pudo cargar el catálogo.</p>
  const opciones = clave => [...new Set(datos.map(l => l[clave]).filter(Boolean))].sort()
  const seleccion = categoria || parametros.get('categoria') || ''
  const libros = datos.filter(l => (!q || [l.titulo,l.autor,l.isbn].some(v => normalizar(v).includes(q))) && (!seleccion || seleccion === 'todas' || l.categoria === seleccion) && (!autor || l.autor === autor) && (!editorial || l.editorial === editorial) && (!minimo || l.precioActual >= Number(minimo)) && (!maximo || l.precioActual <= Number(maximo)) && (!stock || l.stock.actual > 0) && (tipo !== 'Novedades' || l.esNovedad) && (tipo !== 'Preventa' || l.enPreventa) && (tipo !== 'Ofertas' || l.precioActual < l.precio))
  libros.sort((a,b) => orden === 'precio' ? a.precioActual - b.precioActual : orden === 'recientes' ? b.fechaCreacion.localeCompare(a.fechaCreacion) : Number(b.masVendido) - Number(a.masVendido))
  return <div className="public-container pv-page"><h1>{tipo}</h1><p>{libros.length} libros encontrados</p><div className="pv-catalog"><aside className="pv-filter">
    <label>Categoría <select value={seleccion || 'todas'} onChange={e => setCategoria(e.target.value || 'todas')}><option value="todas">Todas</option>{opciones('categoria').map(x => <option key={x}>{x}</option>)}</select></label>
    <label>Autor <select value={autor} onChange={e => setAutor(e.target.value)}><option value="">Todos</option>{opciones('autor').map(x => <option key={x}>{x}</option>)}</select></label>
    <label>Editorial <select value={editorial} onChange={e => setEditorial(e.target.value)}><option value="">Todas</option>{opciones('editorial').map(x => <option key={x}>{x}</option>)}</select></label>
    <label>Precio mínimo <input type="number" min="0" value={minimo} onChange={e => setMinimo(e.target.value)} /></label><label>Precio máximo <input type="number" min="0" value={maximo} onChange={e => setMaximo(e.target.value)} /></label><label><input type="checkbox" checked={stock} onChange={e => setStock(e.target.checked)} /> Solo con stock</label>
    </aside><div>{/* pv-sort: estilo compartido del selector de orden (alineado a la derecha en el catálogo) */}<div className="pv-sort"><label>Ordenar <select value={orden} onChange={e => setOrden(e.target.value)}><option value="vendidos">Más vendidos</option><option value="recientes">Más recientes</option><option value="precio">Menor precio</option></select></label></div>{libros.length ? <div className="public-books">{libros.map(libro => <BookCard key={libro.id} libro={libro} onAgregar={agregar} />)}</div> : <p>No encontramos libros que coincidan.</p>}</div></div></div>
}
