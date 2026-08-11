import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

// Restricts a route subtree to specific roles, e.g. <RoleRoute allow={['admin']} />
export default function RoleRoute({ allow = [] }) {
  const { role, loading } = useAuth()

  if (loading) return null
  if (!allow.includes(role)) return <Navigate to="/unauthorized" replace />

  return <Outlet />
}
