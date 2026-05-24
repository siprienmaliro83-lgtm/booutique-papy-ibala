import { useEffect, useState } from 'react'
import api from '../lib/api'

export function useCatalog() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchCatalog = async () => {
      try {
        const [productsResponse, categoriesResponse] = await Promise.all([
          api.get('/products'),
          api.get('/categories'),
        ])

        setProducts(productsResponse.data)
        setCategories(categoriesResponse.data)
      } catch {
        setError("Impossible de charger le catalogue pour l'instant.")
      } finally {
        setLoading(false)
      }
    }

    fetchCatalog()
  }, [])

  return { products, categories, loading, error, setProducts, setCategories }
}
