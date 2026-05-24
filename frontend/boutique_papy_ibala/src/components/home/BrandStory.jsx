import SectionHeading from '../shared/SectionHeading'

function BrandStory() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[32px] bg-[#050505] p-8 text-white">
          <p className="text-xs uppercase tracking-[0.35em] text-[#ead6b0]">Pourquoi nous choisir</p>
          <h3 className="mt-4 font-display text-4xl">Une boutique pensee comme une experience.</h3>
          <p className="mt-6 text-sm leading-7 text-white/70">
            Chaque collection est mise en avant avec une attention particuliere portee a la coupe, aux finitions et a la confiance que la tenue inspire.
          </p>
        </div>

        <div className="rounded-[32px] border border-black/8 bg-white p-8 shadow-[0_30px_90px_rgba(0,0,0,0.06)]">
          <SectionHeading
            eyebrow="Notre promesse"
            title="Un vestiaire actuel, soigne et valorisant."
            description="Boutique Papy Ibala associe minimalisme visuel, qualite textile et sens du detail pour proposer des vetements qui elevent l'image personnelle de chaque client."
          />

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              ['Selection premium', 'Des pieces choisies pour leur style et leur tenue.'],
              ['Conseil personnalise', 'Une approche humaine pour guider chaque client.'],
              ['Presentation moderne', 'Une experience boutique inspiree des references internationales.'],
            ].map(([title, text]) => (
              <div key={title} className="rounded-[24px] bg-[#f7f4ee] p-5">
                <h4 className="font-semibold text-[#050505]">{title}</h4>
                <p className="mt-3 text-sm leading-7 text-black/65">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default BrandStory
