function ProductCard({ product }) {
  return (
    <article className="group overflow-hidden rounded-[28px] border border-black/8 bg-white shadow-[0_25px_80px_rgba(0,0,0,0.06)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_35px_90px_rgba(0,0,0,0.12)]">
      <div className="relative overflow-hidden">
        <img
          src={product.image_url ?? product.image}
          alt={product.nom}
          className="h-80 w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/45 to-transparent" />
        <span className="absolute left-5 top-5 rounded-full border border-white/30 bg-black/65 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white">
          {product.categorie}
        </span>
      </div>

      <div className="space-y-4 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-2xl text-[#050505]">{product.nom}</h3>
            <p className="mt-2 text-sm leading-7 text-black/65">{product.description}</p>
          </div>
          <span className="text-sm font-semibold text-[#c8a96b]">
            {Number(product.prix).toFixed(2)} EUR
          </span>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
