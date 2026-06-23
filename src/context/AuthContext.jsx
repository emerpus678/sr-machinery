import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { db, isSupabaseConfigured } from '../lib/supabase'

const AuthContext = createContext(null)

const adminEmails = (import.meta.env.VITE_ADMIN_EMAILS || '')
  .split(',')
  .map((e) => e.trim().toLowerCase())
  .filter(Boolean)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!db) {
      setLoading(false)
      return
    }

    let settled = false
    const finish = () => {
      if (settled) return
      settled = true
      setLoading(false)
    }

    const timeout = window.setTimeout(finish, 8000)

    db.auth
      .getSession()
      .then(({ data: { session } }) => {
        setUser(session?.user ?? null)
      })
      .catch(() => {
        setUser(null)
      })
      .finally(() => {
        window.clearTimeout(timeout)
        finish()
      })

    const { data: { subscription } } = db.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [])

  const isAdmin = useMemo(() => {
    if (!user?.email) return false
    if (adminEmails.length === 0) return true
    return adminEmails.includes(user.email.toLowerCase())
  }, [user])

  async function signIn(email, password) {
    if (!db) throw new Error('Supabase is not configured')
    const { data, error } = await db.auth.signInWithPassword({ email, password })
    if (error) throw error
    setUser(data.session?.user ?? data.user ?? null)
    return data
  }

  async function signOut() {
    if (!db) return
    await db.auth.signOut()
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAdmin,
        isSupabaseConfigured,
        signIn,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
