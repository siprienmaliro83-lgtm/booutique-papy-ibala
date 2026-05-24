import { useState } from 'react'

const createInitialValues = (editingProduct) => ({
  nom: editingProduct?.nom ?? '',
  description: editingProduct?.description ?? '',
  prix: editingProduct?.prix ?? '',
  category_id: editingProduct?.category_id ?? '',
  image_url: editingProduct?.image?.startsWith('http') ? editingProduct.image : '',
})

function ProductForm({ categories, editingProduct, onSubmit, submitting, onCancel }) {
  const [form, setForm] = useState(() => createInitialValues(editingProduct))
  const [imageFile, setImageFile] = useState(null)

  const handleSubmit = async (event) => {
    event.preventDefault()

    const payload = new FormData()
    payload.append('nom', form.nom)
    payload.append('description', form.description)
    payload.append('prix', form.prix)
    payload.append('category_id', form.category_id)
    payload.append('image_url', form.image_url)

    if (imageFile) {
      payload.append('image', imageFile)
    }

    await onSubmit(payload)
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-[32px] border border-black/8 bg-white p-8 shadow-[0_25px_80px_rgba(0,0,0,0.05)]">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-[#c8a96b]">Gestion produit</p>
          <h2 className="mt-3 font-display text-3xl text-[#050505]">{editingProduct ? 'Modifier le produit' : 'Ajouter un produit'}</h2>
        </div>
        {editingProduct && (
          <button type="button" onClick={onCancel} className="rounded-full border border-black/10 px-5 py-3 text-sm font-semibold text-black/70">
            Annuler
          </button>
        )}
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <label className="space-y-2 md:col-span-2">
          <span className="text-sm font-medium text-black/70">Nom du produit</span>
          <input
            type="text"
            value={form.nom}
            onChange={(event) => setForm({ ...form, nom: event.target.value })}
            className="w-full rounded-2xl border border-black/10 px-4 py-3 outline-none focus:border-[#c8a96b]"
            required
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-black/70">Prix</span>
          <input
            type="number"
            min="0"
            step="0.01"
            value={form.prix}
            onChange={(event) => setForm({ ...form, prix: event.target.value })}
            className="w-full rounded-2xl border border-black/10 px-4 py-3 outline-none focus:border-[#c8a96b]"
            required
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-black/70">Categorie</span>
          <select
            value={form.category_id}
            onChange={(event) => setForm({ ...form, category_id: event.target.value })}
            className="w-full rounded-2xl border border-black/10 px-4 py-3 outline-none focus:border-[#c8a96b]"
            required
          >
            <option value="">Choisir une categorie</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.nom}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-2 md:col-span-2">
          <span className="text-sm font-medium text-black/70">Description</span>
          <textarea
            rows="5"
            value={form.description}
            onChange={(event) => setForm({ ...form, description: event.target.value })}
            className="w-full rounded-2xl border border-black/10 px-4 py-3 outline-none focus:border-[#c8a96b]"
            required
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-black/70">Image par URL</span>
          <input
            type="url"
            value={form.image_url}
            onChange={(event) => setForm({ ...form, image_url: event.target.value })}
            className="w-full rounded-2xl border border-black/10 px-4 py-3 outline-none focus:border-[#c8a96b]"
            placeholder="https://..."
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-black/70">Ou televerser une image</span>
          <input
            type="file"
            accept="image/*"
            onChange={(event) => setImageFile(event.target.files?.[0] ?? null)}
            className="w-full rounded-2xl border border-black/10 px-4 py-3 outline-none focus:border-[#c8a96b]"
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-8 rounded-full bg-[#050505] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#c8a96b] hover:text-[#050505] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? 'Enregistrement...' : editingProduct ? 'Mettre a jour' : 'Ajouter'}
      </button>
    </form>
  )
}

export default ProductForm
