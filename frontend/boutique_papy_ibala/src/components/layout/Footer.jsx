function Footer() {
  return (
    <footer className="mt-24 border-t border-black/10 bg-[#050505] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-[#c8a96b]">Boutique Papy Ibala</p>
          <h3 className="mt-4 font-display text-3xl">L'allure qui marque les esprits.</h3>
          <p className="mt-4 max-w-md text-sm leading-7 text-white/70">
            Une boutique mode qui valorise l'elegance, la confiance et la qualite pour chaque client.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#c8a96b]">Contact</p>
          <div className="mt-4 space-y-3 text-sm text-white/70">
            <p>WhatsApp: +243972251991</p>
            <p>Telephone: +243972251991</p>
            <p>Email: contact@papyibala.com</p>
            <p>Adresse: Ville de Butembo, Galerie de la Paix numero 25/B</p>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#c8a96b]">Horaires</p>
          <div className="mt-4 space-y-3 text-sm text-white/70">
            <p>Lundi - Samedi: 09h00 - 19h00</p>
            <p>Dimanche: 12h00 - 17h00</p>
            <p>Conseil style sur rendez-vous disponible.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
