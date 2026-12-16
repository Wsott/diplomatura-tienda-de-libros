import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from '../hooks/useAuth'
export default function RequireAuth() {
  const { usuario } = useAuth()
  const location = useLocation()
  return usuario ? <Outlet /> : <Navigate to="/ingresar" replace state={{ desde: location.pathname }} />
}
