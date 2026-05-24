function SearchAndFilter({ search, selectedCategory, categories, onSearchChange, onCategoryChange }) {
  return (
    <div className="glass-panel gold-ring rounded-[28px] border border-white/50 p-4 shadow-[0_30px_60px_rgba(0,0,0,0.06)]">
      <div className="grid gap-4 md:grid-cols-[1.5fr_1fr]">
        <label className="space-y-2">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-black/60">Rechercher</span>
          <input
            type="text"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Nom, categorie ou style..."
            className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 outline-none transition focus:border-[#c8a96b]"
          />
        </label>

        <label className="space-y-2">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-black/60">
            Filtrer par categorie
          </span>
          <select
            value={selectedCategory}
            onChange={(event) => onCategoryChange(event.target.value)}
            className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 outline-none transition focus:border-[#c8a96b]"
          >
            <option value="">Toutes les categories</option>
            {categories.map((category) => (
              <option key={category.id} value={category.nom}>
                {category.nom}
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  )
}

export default SearchAndFilter
