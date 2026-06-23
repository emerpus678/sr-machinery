import { Link, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { ADMIN_LOGIN_PATH } from '../../lib/adminConfig'
import AdminNav from './AdminNav'
import Logo from '../Logo'

export default function AdminLayout() {
  const { signOut, user } = useAuth()
  const navigate = useNavigate()

  async function handleSignOut() {
    await signOut()
    navigate(ADMIN_LOGIN_PATH)
  }

  return (
    <div className="min-h-screen bg-surface text-gray-300">
      <header className="bg-primary border-b border-accent/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Logo className="h-12 w-12" />
            <span className="text-accent font-semibold text-sm hidden sm:inline">Admin Panel</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/" className="text-sm text-gray-400 hover:text-accent transition">
              View Site
            </Link>
            <span className="text-sm text-gray-500 hidden md:inline">{user?.email}</span>
            <button
              type="button"
              onClick={handleSignOut}
              className="text-sm text-gray-400 hover:text-red-400 transition"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AdminNav />
        <Outlet />
      </main>
    </div>
  )
}
