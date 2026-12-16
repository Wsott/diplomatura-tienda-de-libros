import { useState } from 'react'
import { AuthContext } from './AuthContext'
export default function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(() => { try { return JSON.parse(sessionStorage.getItem('sesionDemo')) } catch { return null } })
  const ingresar = async (email, password) => {
    const respuesta = await fetch('/json/acceso-demo.json')
    if (!respuesta.ok) throw new Error('No se pudo cargar el acceso de prueba')
    const usuarios = await respuesta.json()
    const encontrado = usuarios.find(u => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password && u.activo)
    if (!encontrado) throw new Error('Correo o contraseña incorrectos')
    const sesion = { id: encontrado.id, nombre: encontrado.nombre, email: encontrado.email }
    sessionStorage.setItem('sesionDemo', JSON.stringify(sesion)); setUsuario(sesion)
  }
  const salir = () => { sessionStorage.removeItem('sesionDemo'); setUsuario(null) }
  return <AuthContext.Provider value={{ usuario, ingresar, salir }}>{children}</AuthContext.Provider>
}
