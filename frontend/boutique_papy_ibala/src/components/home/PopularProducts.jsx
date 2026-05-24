import { Link } from 'react-router-dom'
import ProductCard from '../shared/ProductCard'
import SectionHeading from '../shared/SectionHeading'

function PopularProducts({ products }) {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Produits populaires"
            title="Des pieces selectionnees pour faire forte impression."
            description="Une vitrine moderne de nos pieces les plus appreciees, avec des coupes nettes, des textures premium et un style inspire des grandes enseignes."
          />
          <Link
            to="/produits"
            className="w-fit rounded-full border border-black/10 px-6 py-3 text-sm font-semibold text-[#050505] transition hover:border-[#c8a96b] hover:text-[#c8a96b]"
          >
            Explorer tout le catalogue
          </Link>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {products.slice(0, 3).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default PopularProducts
