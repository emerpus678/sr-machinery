import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { ADMIN_LOGIN_PATH } from '../../lib/adminConfig'
import LoadingSpinner from '../LoadingSpinner'

export default function ProtectedRoute({ children }) {
  const { user, loading, isAdmin, isSupabaseConfigured } = useAuth()
  const location = useLocation()

  if (!isSupabaseConfigured) {
    return <Navigate to={ADMIN_LOGIN_PATH} replace />
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <LoadingSpinner />
      </div>
    )
  }

  if (!user) {
    return <Navigate to={ADMIN_LOGIN_PATH} state={{ from: location }} replace />
  }

  if (!isAdmin) {
    return <Navigate to={ADMIN_LOGIN_PATH} state={{ error: 'unauthorized' }} replace />
  }

  return children
}
