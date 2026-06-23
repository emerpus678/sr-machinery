import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { ADMIN_BASE_PATH, ADMIN_LOGIN_PATH } from '../../lib/adminConfig'
import Logo from '../../components/Logo'
import LoadingSpinner from '../../components/LoadingSpinner'

export default function AdminLogin() {
  const { signIn, isSupabaseConfigured, user, isAdmin, loading } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const from = location.state?.from?.pathname || ADMIN_BASE_PATH
  const unauthorized = location.state?.error === 'unauthorized'

  if (loading) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <LoadingSpinner />
      </div>
    )
  }

  if (user && isAdmin) {
    return <Navigate to={ADMIN_BASE_PATH} replace />
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSubmitting(true)

    try {
      const normalizedEmail = email.trim().toLowerCase()
      await signIn(normalizedEmail, password)
      navigate(from, { replace: true })
    } catch (err) {
      const message = err?.message || ''
      if (message.toLowerCase().includes('email not confirmed')) {
        setError('Email not confirmed. In Supabase → Authentication → Users, confirm the user or recreate with "Auto Confirm" checked.')
      } else if (message.toLowerCase().includes('invalid login credentials')) {
        setError('Invalid email or password. Use admin@srmachinery.com.np and the password from Supabase → Authentication → Users.')
      } else if (message) {
        setError(message)
      } else {
        setError('Sign in failed. Check your email, password, and Supabase user setup.')
      }
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <Logo className="h-20 w-20" />
          </div>
          <h1 className="text-2xl font-bold text-white">Admin Login</h1>
          <p className="text-gray-500 mt-2 text-sm">Manage products for SR Machinary Suppliers</p>
        </div>

        {!isSupabaseConfigured ? (
          <div className="card p-6 space-y-4">
            <p className="text-amber-400 font-medium">Supabase not configured</p>
            <ol className="text-sm text-gray-400 space-y-2 list-decimal list-inside">
              <li>Create a project at <a href="https://supabase.com" className="text-accent hover:underline" target="_blank" rel="noreferrer">supabase.com</a></li>
              <li>Run <code className="text-accent">supabase/schema.sql</code> in the SQL Editor</li>
              <li>Copy URL and anon key to <code className="text-accent">.env</code></li>
              <li>Create an admin user in Authentication → Users</li>
              <li>Restart the dev server</li>
            </ol>
            <Link to="/" className="inline-block text-sm text-accent hover:underline">
              ← Back to website
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="card p-6 space-y-5">
            {unauthorized && (
              <p className="text-red-400 text-sm bg-red-900/20 border border-red-800 rounded-lg px-4 py-3">
                You are not authorized to access the admin panel.
              </p>
            )}
            {error && (
              <p className="text-red-400 text-sm bg-red-900/20 border border-red-800 rounded-lg px-4 py-3">
                {error}
              </p>
            )}

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-1">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field"
                placeholder="admin@example.com"
                required
                autoComplete="email"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-400 mb-1">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field"
                placeholder="••••••••"
                required
                autoComplete="current-password"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full btn-accent py-3 rounded-lg disabled:opacity-50"
            >
              {submitting ? 'Signing in...' : 'Sign In'}
            </button>

            <Link to="/" className="block text-center text-sm text-gray-500 hover:text-accent">
              ← Back to website
            </Link>
          </form>
        )}
      </div>
    </div>
  )
}
