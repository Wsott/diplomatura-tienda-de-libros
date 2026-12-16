import { useEffect, useState } from 'react'
import { CarritoContext } from './CarritoContext'

export default function CarritoProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { const datos = JSON.parse(localStorage.getItem('carritoItems')); return Array.isArray(datos) ? datos.filter(x => Number.isInteger(x.id) && Number.isInteger(x.cantidad) && x.cantidad > 0).map(({id, cantidad}) => ({id, cantidad})) : [] } catch { return [] }
  })
  useEffect(() => { try { localStorage.setItem('carritoItems', JSON.stringify(items)) } catch { /* el carrito permanece en memoria */ } }, [items])
  const agregar = (libro, unidades = 1) => {
    if (!libro || !Number.isInteger(unidades) || unidades < 1 || libro.stock.actual < 1 || libro.enPreventa) return
    setItems(actual => {
      const previo = actual.find(x => x.id === libro.id)
      const cantidad = Math.min(libro.stock.actual, (previo?.cantidad || 0) + unidades)
      return previo ? actual.map(x => x.id === libro.id ? { id: libro.id, cantidad } : x) : [...actual, { id: libro.id, cantidad }]
    })
  }
  const actualizar = (id, cantidad, maximo) => setItems(actual => actual.map(x => x.id === id ? { ...x, cantidad: Math.max(1, Math.min(maximo, Math.floor(cantidad))) } : x))
  const quitar = id => setItems(actual => actual.filter(x => x.id !== id))
  const vaciar = () => setItems([])
  const cantidad = items.reduce((total, item) => total + item.cantidad, 0)
  return <CarritoContext.Provider value={{ items, cantidad, actualizar, quitar, vaciar, agregar }}>{children}</CarritoContext.Provider>
}
