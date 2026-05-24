import { useEffect, useState } from 'react'
import { AuthContext } from './auth-context'
import api from '../lib/api'

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const bootstrap = async () => {
      const token = localStorage.getItem('boutique_papy_ibala_token')

      if (!token) {
        setLoading(false)
        return
      }

      try {
        const { data } = await api.get('/admin/me')
        setAdmin(data.admin)
      } catch {
        localStorage.removeItem('boutique_papy_ibala_token')
        setAdmin(null)
      } finally {
        setLoading(false)
      }
    }

    bootstrap()
  }, [])

  const login = async (payload) => {
    const { data } = await api.post('/login', payload)
    localStorage.setItem('boutique_papy_ibala_token', data.token)
    setAdmin(data.admin)
    return data
  }

  const logout = async () => {
    try {
      await api.post('/logout')
    } catch {
      // Cleanup is still enforced locally if the token has already expired.
    } finally {
      localStorage.removeItem('boutique_papy_ibala_token')
      setAdmin(null)
    }
  }

  return (
    <AuthContext.Provider value={{ admin, loading, isAuthenticated: Boolean(admin), login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
