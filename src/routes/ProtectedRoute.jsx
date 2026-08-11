import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

// Blocks unauthenticated users from any nested route.
export default function ProtectedRoute() {
  const { isAuthenticated, loading } = useAuth()

  if (loading) return null // could render a full-page spinner here
  if (!isAuthenticated) return <Navigate to="/login" replace />

  return <Outlet />
}
