import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import CategoryManager from '../../components/admin/CategoryManager'
import DashboardStats from '../../components/admin/DashboardStats'
import ProductForm from '../../components/admin/ProductForm'
import LoadingSpinner from '../../components/shared/LoadingSpinner'
import { useAuth } from '../../hooks/useAuth'
import api from '../../lib/api'

function AdminDashboardPage() {
  const navigate = useNavigate()
  const { admin, logout } = useAuth()
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [editingProduct, setEditingProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [feedback, setFeedback] = useState('')
  const [error, setError] = useState('')

  const fetchData = async () => {
    const [productsResponse, categoriesResponse] = await Promise.all([
      api.get('/admin/products'),
      api.get('/admin/categories'),
    ])

    setProducts(productsResponse.data)
    setCategories(categoriesResponse.data)
  }

  useEffect(() => {
    const bootstrap = async () => {
      try {
        await fetchData()
      } catch {
        setError("Impossible de charger l'espace d'administration.")
      } finally {
        setLoading(false)
      }
    }

    bootstrap()
  }, [])

  const handleProductSubmit = async (payload) => {
    setSubmitting(true)
    setFeedback('')
    setError('')

    try {
      if (editingProduct) {
        payload.append('_method', 'PUT')
        await api.post(`/admin/products/${editingProduct.id}`, payload, {
          headers: { 'Content-Type': 'multipart/form-data' },
        })
        setFeedback('Produit mis a jour avec succes.')
      } else {
        await api.post('/admin/products', payload, {
          headers: { 'Content-Type': 'multipart/form-data' },
        })
        setFeedback('Produit ajoute avec succes.')
      }

      setEditingProduct(null)
      await fetchData()
    } catch (requestError) {
      setError(requestError.response?.data?.message ?? 'Operation produit impossible.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDeleteProduct = async (productId) => {
    setError('')
    setFeedback('')

    try {
      await api.delete(`/admin/products/${productId}`)
      setFeedback('Produit supprime avec succes.')
      await fetchData()
    } catch {
      setError('Suppression du produit impossible.')
    }
  }

  const handleCreateCategory = async (payload) => {
    setSubmitting(true)
    setError('')
    setFeedback('')

    try {
      await api.post('/admin/categories', payload)
      setFeedback('Categorie ajoutee avec succes.')
      await fetchData()
    } catch (requestError) {
      setError(requestError.response?.data?.message ?? 'Ajout categorie impossible.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleUpdateCategory = async (categoryId, payload) => {
    setSubmitting(true)
    setError('')
    setFeedback('')

    try {
      await api.put(`/admin/categories/${categoryId}`, payload)
      setFeedback('Categorie mise a jour avec succes.')
      await fetchData()
    } catch (requestError) {
      setError(requestError.response?.data?.message ?? 'Mise a jour categorie impossible.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDeleteCategory = async (categoryId) => {
    setError('')
    setFeedback('')

    try {
      await api.delete(`/admin/categories/${categoryId}`)
      setFeedback('Categorie supprimee avec succes.')
      await fetchData()
    } catch {
      setError('Suppression de la categorie impossible.')
    }
  }

  const handleLogout = async () => {
    await logout()
    navigate('/admin/login')
  }

  if (loading) {
    return <LoadingSpinner label="Chargement du dashboard..." />
  }

  return (
    <main className="min-h-screen px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <section className="rounded-[36px] bg-[#050505] p-8 text-white shadow-[0_35px_90px_rgba(0,0,0,0.18)]">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-[#ead6b0]">Administration</p>
              <h1 className="mt-4 font-display text-4xl">Bienvenue, {admin?.nom}</h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-white/75">
                Gere la vitrine, les categories et la presentation des collections depuis
                une interface claire et moderne.
              </p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#050505] transition hover:bg-[#c8a96b]"
            >
              Se deconnecter
            </button>
          </div>
        </section>

        <DashboardStats products={products} categories={categories} />

        {(feedback || error) && (
          <div
            className={`rounded-[24px] p-5 text-sm ${
              error ? 'bg-red-50 text-red-500' : 'bg-emerald-50 text-emerald-700'
            }`}
          >
            {error || feedback}
          </div>
        )}

        <div className="grid gap-8 xl:grid-cols-[0.95fr_1.05fr]">
          <ProductForm
            key={editingProduct?.id ?? 'new-product'}
            categories={categories}
            editingProduct={editingProduct}
            onSubmit={handleProductSubmit}
            submitting={submitting}
            onCancel={() => setEditingProduct(null)}
          />

          <section className="rounded-[32px] border border-black/8 bg-white p-8 shadow-[0_25px_80px_rgba(0,0,0,0.05)]">
            <p className="text-xs uppercase tracking-[0.35em] text-[#c8a96b]">Catalogue admin</p>
            <h2 className="mt-3 font-display text-3xl text-[#050505]">Produits en vitrine</h2>

            <div className="mt-8 grid gap-4">
              {products.map((product) => (
                <article
                  key={product.id}
                  className="flex flex-col gap-4 rounded-[24px] border border-black/8 bg-[#f7f4ee] p-5 md:flex-row md:items-center md:justify-between"
                >
                  <div className="flex gap-4">
                    <img
                      src={product.image_url ?? product.image}
                      alt={product.nom}
                      className="h-20 w-20 rounded-2xl object-cover"
                    />
                    <div>
                      <h3 className="font-semibold text-[#050505]">{product.nom}</h3>
                      <p className="mt-1 text-sm text-black/60">{product.categorie}</p>
                      <p className="mt-1 text-sm font-medium text-[#c8a96b]">
                        {Number(product.prix).toFixed(2)} EUR
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setEditingProduct(product)}
                      className="rounded-full border border-black/10 px-4 py-2 text-sm font-medium text-black/70"
                    >
                      Modifier
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteProduct(product.id)}
                      className="rounded-full bg-red-500 px-4 py-2 text-sm font-medium text-white"
                    >
                      Supprimer
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>

        <CategoryManager
          categories={categories}
          onCreateCategory={handleCreateCategory}
          onUpdateCategory={handleUpdateCategory}
          onDeleteCategory={handleDeleteCategory}
          submitting={submitting}
        />
      </div>
    </main>
  )
}

export default AdminDashboardPage
