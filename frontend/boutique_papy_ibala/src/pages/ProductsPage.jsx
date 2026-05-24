import { useMemo, useState } from 'react'
import ProductCard from '../components/shared/ProductCard'
import SearchAndFilter from '../components/shared/SearchAndFilter'
import SectionHeading from '../components/shared/SectionHeading'
import LoadingSpinner from '../components/shared/LoadingSpinner'
import { useCatalog } from '../hooks/useCatalog'

function ProductsPage() {
  const { products, categories, loading, error } = useCatalog()
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')

  const filteredProducts = useMemo(
    () =>
      products.filter((product) => {
        const matchesSearch = `${product.nom} ${product.description} ${product.categorie}`
          .toLowerCase()
          .includes(search.toLowerCase())

        const matchesCategory =
          !selectedCategory || product.categorie.toLowerCase() === selectedCategory.toLowerCase()

        return matchesSearch && matchesCategory
      }),
    [products, search, selectedCategory],
  )

  if (loading) {
    return <LoadingSpinner label="Chargement des produits..." />
  }

  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Catalogue"
          title="Des collections modernes pour chaque moment fort."
          description="Explorez nos vetements presentes dans une vitrine claire, immersive et inspiree des codes premium des grandes marques."
          align="center"
        />

        <div className="mt-12">
          <SearchAndFilter
            search={search}
            selectedCategory={selectedCategory}
            categories={categories}
            onSearchChange={setSearch}
            onCategoryChange={setSelectedCategory}
          />
        </div>

        {error && <p className="mt-6 text-center text-sm text-red-500">{error}</p>}

        <div className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {!filteredProducts.length && !error && (
          <div className="mt-12 rounded-[28px] border border-dashed border-black/15 bg-white p-10 text-center text-sm text-black/60">
            Aucun produit ne correspond a votre recherche actuelle.
          </div>
        )}
      </div>
    </section>
  )
}

export default ProductsPage
