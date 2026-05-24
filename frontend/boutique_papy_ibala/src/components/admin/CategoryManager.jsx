import { useState } from 'react'

function CategoryManager({ categories, onCreateCategory, onUpdateCategory, onDeleteCategory, submitting }) {
  const [name, setName] = useState('')
  const [editingId, setEditingId] = useState(null)

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (editingId) {
      await onUpdateCategory(editingId, { nom: name })
      setEditingId(null)
    } else {
      await onCreateCategory({ nom: name })
    }

    setName('')
  }

  return (
    <section className="rounded-[32px] border border-black/8 bg-white p-8 shadow-[0_25px_80px_rgba(0,0,0,0.05)]">
      <div>
        <p className="text-xs uppercase tracking-[0.35em] text-[#c8a96b]">Categories</p>
        <h2 className="mt-3 font-display text-3xl text-[#050505]">Gestion des categories</h2>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4 md:flex-row">
        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Nom de la categorie"
          className="flex-1 rounded-2xl border border-black/10 px-4 py-3 outline-none focus:border-[#c8a96b]"
          required
        />
        <button
          type="submit"
          disabled={submitting}
          className="rounded-full bg-[#050505] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#c8a96b] hover:text-[#050505] disabled:opacity-60"
        >
          {editingId ? 'Mettre a jour' : 'Ajouter'}
        </button>
      </form>

      <div className="mt-8 grid gap-4">
        {categories.map((category) => (
          <div key={category.id} className="flex flex-col gap-4 rounded-[24px] border border-black/8 bg-[#f7f4ee] p-5 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-semibold text-[#050505]">{category.nom}</p>
              <p className="text-sm text-black/60">{category.products_count} produit(s)</p>
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => {
                  setEditingId(category.id)
                  setName(category.nom)
                }}
                className="rounded-full border border-black/10 px-4 py-2 text-sm font-medium text-black/70"
              >
                Modifier
              </button>
              <button
                type="button"
                onClick={() => onDeleteCategory(category.id)}
                className="rounded-full bg-red-500 px-4 py-2 text-sm font-medium text-white"
              >
                Supprimer
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default CategoryManager
