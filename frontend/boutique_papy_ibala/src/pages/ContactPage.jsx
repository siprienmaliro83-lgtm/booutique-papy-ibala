import SectionHeading from '../components/shared/SectionHeading'

function ContactPage() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Contact"
          title="Restons proches de vos envies mode."
          description="Prenez contact pour une visite en boutique, une demande d'information ou un accompagnement personnalise."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-5 rounded-[32px] bg-[#050505] p-8 text-white shadow-[0_35px_90px_rgba(0,0,0,0.18)]">
            {[
              ['WhatsApp', '+243972251991'],
              ['Telephone', '+243972251991'],
              ['Email', 'contact@papyibala.com'],
              ['Adresse', 'Ville de Butembo, Galerie de la Paix numero 25/B'],
            ].map(([label, value]) => (
              <div key={label} className="rounded-[24px] border border-white/10 bg-white/5 p-5">
                <p className="text-xs uppercase tracking-[0.35em] text-[#ead6b0]">{label}</p>
                <p className="mt-3 text-lg">{value}</p>
              </div>
            ))}
          </div>

          <div className="overflow-hidden rounded-[32px] border border-black/8 bg-white p-4 shadow-[0_25px_80px_rgba(0,0,0,0.06)]">
            <iframe
              title="Google Maps Boutique Papy Ibala"
              src="https://www.google.com/maps?q=Galerie%20de%20la%20Paix%2025%2FB%20Butembo&z=16&output=embed"
              className="h-[520px] w-full rounded-[24px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactPage
