import { useEffect, useState } from 'react'
import { CarritoContext } from './CarritoContext'

export default function CarritoProvider({ children }) {
  const [cantidad, setCantidad] = useState(() => {
    const guardada = Number(localStorage.getItem('carrito'))
    return Number.isFinite(guardada) && guardada > 0 ? Math.floor(guardada) : 0
  })
  useEffect(() => { localStorage.setItem('carrito', String(cantidad)) }, [cantidad])
  const actualizar = (valor) => setCantidad(Math.max(0, valor))
  const agregar = (unidades = 1) => setCantidad(actual => actual + unidades)
  return <CarritoContext.Provider value={{ cantidad, actualizar, agregar }}>{children}</CarritoContext.Provider>
}
