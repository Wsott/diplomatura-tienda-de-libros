import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { useCarrito } from '../hooks/useCarrito'
import { useCatalogo } from '../../catalogo/hooks/useCatalogo'
import { RUTAS } from '../../../app/router/rutas'

const pesos = n => `$ ${n.toLocaleString('es-AR')}`
export function Cart() {
  const { items, actualizar, quitar, vaciar } = useCarrito()
  const { datos, cargando, error } = useCatalogo()
  const [checkout, setCheckout] = useState(false)
  const navigate = useNavigate()
  if (cargando) return <p>Cargando carrito...</p>
  if (error) return <p>No se pudo cargar el carrito.</p>
  const lineas = items.map(item => ({ ...item, libro: datos.find(l => l.id === item.id) }))
  const invalido = lineas.some(x => !x.libro || x.libro.enPreventa || x.cantidad > x.libro.stock.actual)
  const total = lineas.reduce((n, x) => n + (x.libro?.precioActual || 0) * x.cantidad, 0)
  return <div className="public-container pv-page"><h1>Carrito</h1>{!items.length ? <p>Tu carrito está vacío. <Link to={RUTAS.catalogo}>Explorar catálogo</Link></p> : <>
    {lineas.map(({ id, cantidad, libro }) => <div className="pv-box pv-cart-item" key={id}>
      {libro?.portadaUrl && <img src={libro.portadaUrl} alt="" width="70" />}
      <div><strong>{libro?.titulo || 'Libro no disponible'}</strong><p>{libro ? `${libro.autor} · ${pesos(libro.precioActual)} por unidad` : 'Este libro ya no está disponible.'}</p>{libro && cantidad > libro.stock.actual && <p>Stock disponible: {libro.stock.actual}</p>}</div>
      {libro && libro.stock.actual > 0 && <label>Cantidad <input type="number" min="1" max={libro.stock.actual} value={cantidad} onChange={e => actualizar(id, Number(e.target.value) || 1, libro.stock.actual)} /></label>}
      <button onClick={() => quitar(id)}>Quitar</button></div>)}
    <p>Subtotal: <strong>{pesos(total)}</strong></p><p>Envío y descuentos no incluidos.</p>
    {invalido && <p>Revisá la disponibilidad y las cantidades antes de continuar.</p>}
    {!checkout ? <button className="public-button" disabled={invalido} onClick={() => setCheckout(true)}>Continuar</button> : <form onSubmit={e => { e.preventDefault(); navigate(RUTAS.confirmacion, { state: { lineas: lineas.map(x => ({ titulo: x.libro.titulo, cantidad: x.cantidad, precio: x.libro.precioActual })), total } }); vaciar() }}>
      <p>Demostración: no se registrará un pedido ni se realizará un pago.</p><label>Nombre <input required /></label> <label>Email <input type="email" required /></label> <button className="public-button" disabled={invalido}>Ver confirmación de ejemplo</button></form>}
    </>}</div>
}
export function Confirmacion() {
  const { state } = useLocation()
  return <div className="public-container pv-page"><h1>Confirmación de ejemplo</h1><p>No se registró ningún pedido ni se realizó un pago.</p>{state?.lineas?.map((x,i) => <p key={i}>{x.titulo} × {x.cantidad}: {pesos(x.precio * x.cantidad)}</p>)}{state && <strong>Subtotal: {pesos(state.total)}</strong>}<p><Link to={RUTAS.catalogo}>Seguir comprando</Link></p></div>
}
