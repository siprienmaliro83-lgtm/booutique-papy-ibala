import SectionHeading from '../components/shared/SectionHeading'

function AboutPage() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="space-y-8">
          <SectionHeading
            eyebrow="A propos"
            title="Une boutique d'habillement guidee par l'elegance."
            description="Boutique Papy Ibala a ete pensee comme un espace de reference pour les clients qui souhaitent s'habiller avec assurance, sobriete et modernite."
          />
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=80"
            alt="Interieur d'une boutique moderne"
            className="h-[420px] w-full rounded-[32px] object-cover shadow-[0_30px_80px_rgba(0,0,0,0.12)]"
          />
        </div>

        <div className="grid gap-6">
          {[
            ['Presentation', 'Notre boutique valorise des tenues structurees, des finitions propres et une experience client raffinee inspiree des vitrines internationales.'],
            ['Mission', 'Aider chaque client a trouver des vetements qui renforcent sa presence et traduisent une image confiante, actuelle et professionnelle.'],
            ['Vision', 'Devenir une adresse incontournable pour une mode chic, accessible et soigneusement presentee, au croisement du minimalisme et du prestige.'],
            ['Qualite', 'Nous privilegions la tenue des coupes, la coherence des collections et des pieces capables de traverser plusieurs occasions avec elegance.'],
          ].map(([title, text]) => (
            <article key={title} className="rounded-[30px] border border-black/8 bg-white p-8 shadow-[0_25px_80px_rgba(0,0,0,0.05)]">
              <p className="text-xs uppercase tracking-[0.35em] text-[#c8a96b]">{title}</p>
              <p className="mt-4 text-sm leading-8 text-black/70">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AboutPage
