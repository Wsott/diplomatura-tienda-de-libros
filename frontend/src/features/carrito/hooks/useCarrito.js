import { useContext } from 'react'
import { CarritoContext } from '../CarritoContext'

export function useCarrito() {
  const carrito = useContext(CarritoContext)
  if (!carrito) throw new Error('useCarrito requiere CarritoProvider')
  return carrito
}
