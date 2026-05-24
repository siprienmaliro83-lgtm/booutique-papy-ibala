import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'

function AdminLoginPage() {
  const navigate = useNavigate()
  const { isAuthenticated, login } = useAuth()
  const [credentials, setCredentials] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (isAuthenticated) {
    return <Navigate to="/admin/dashboard" replace />
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)
    setError('')

    try {
      await login(credentials)
      navigate('/admin/dashboard')
    } catch (requestError) {
      setError(requestError.response?.data?.message ?? 'Connexion impossible.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-xl rounded-[36px] border border-white/50 bg-white/90 p-8 shadow-[0_35px_100px_rgba(0,0,0,0.12)] backdrop-blur-xl sm:p-10">
        <p className="text-xs uppercase tracking-[0.4em] text-[#c8a96b]">Dashboard admin</p>
        <h1 className="mt-4 font-display text-4xl text-[#050505]">Connexion securisee</h1>
        <p className="mt-4 text-sm leading-7 text-black/65">
          Connectez-vous pour gerer les produits, les categories et la vitrine Boutique Papy Ibala.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <label className="block space-y-2">
            <span className="text-sm font-medium text-black/70">Email</span>
            <input
              type="email"
              value={credentials.email}
              onChange={(event) => setCredentials({ ...credentials, email: event.target.value })}
              className="w-full rounded-2xl border border-black/10 px-4 py-3 outline-none focus:border-[#c8a96b]"
              placeholder="admin@papyibala.com"
              required
            />
          </label>

          <label className="block space-y-2">
            <span className="text-sm font-medium text-black/70">Mot de passe</span>
            <input
              type="password"
              value={credentials.password}
              onChange={(event) => setCredentials({ ...credentials, password: event.target.value })}
              className="w-full rounded-2xl border border-black/10 px-4 py-3 outline-none focus:border-[#c8a96b]"
              placeholder="password123"
              required
            />
          </label>

          {error && <p className="text-sm text-red-500">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-full bg-[#050505] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#c8a96b] hover:text-[#050505] disabled:opacity-60"
          >
            {submitting ? 'Connexion...' : 'Se connecter'}
          </button>
        </form>
      </div>
    </main>
  )
}

export default AdminLoginPage
