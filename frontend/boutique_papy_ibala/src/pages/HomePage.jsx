import BrandStory from '../components/home/BrandStory'
import HeroSection from '../components/home/HeroSection'
import PopularProducts from '../components/home/PopularProducts'
import LoadingSpinner from '../components/shared/LoadingSpinner'
import { useCatalog } from '../hooks/useCatalog'

function HomePage() {
  const { products, loading, error } = useCatalog()

  if (loading) {
    return <LoadingSpinner label="Chargement de la vitrine..." />
  }

  return (
    <>
      <HeroSection />
      {error ? (
        <div className="mx-auto max-w-7xl px-4 py-8 text-sm text-red-500 sm:px-6 lg:px-8">{error}</div>
      ) : (
        <PopularProducts products={products} />
      )}
      <BrandStory />
    </>
  )
}

export default HomePage
