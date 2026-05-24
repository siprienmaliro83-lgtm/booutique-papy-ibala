function DashboardStats({ products, categories }) {
  const stats = [
    ['Produits', products.length],
    ['Categories', categories.length],
    ['Produits visibles', products.filter((product) => product.image_url ?? product.image).length],
  ]

  return (
    <div className="grid gap-5 md:grid-cols-3">
      {stats.map(([label, value]) => (
        <div key={label} className="rounded-[28px] border border-black/8 bg-white p-6 shadow-[0_25px_70px_rgba(0,0,0,0.05)]">
          <p className="text-xs uppercase tracking-[0.35em] text-[#c8a96b]">{label}</p>
          <p className="mt-4 font-display text-4xl text-[#050505]">{value}</p>
        </div>
      ))}
    </div>
  )
}

export default DashboardStats
