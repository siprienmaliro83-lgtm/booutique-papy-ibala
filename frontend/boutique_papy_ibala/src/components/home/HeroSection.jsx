import { Link } from 'react-router-dom'

function HeroSection() {
  return (
    <section className="px-4 pb-16 pt-8 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-8">
          <div className="inline-flex rounded-full border border-[#c8a96b]/30 bg-[#c8a96b]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-[#a17c38]">
            Collection moderne et elegante
          </div>
          <div className="space-y-6">
            <h1 className="font-display text-5xl leading-none text-[#050505] sm:text-6xl lg:text-7xl">
              Le style premium qui sublime chaque presence.
            </h1>
            <p className="max-w-2xl text-base leading-8 text-black/65 sm:text-lg">
              Boutique Papy Ibala met en scene des tenues soigneusement selectionnees pour les clients qui recherchent distinction, qualite et modernite.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              to="/produits"
              className="rounded-full bg-[#050505] px-7 py-4 text-center text-sm font-semibold text-white transition hover:bg-[#c8a96b] hover:text-[#050505]"
            >
              Voir les produits
            </Link>
            <Link
              to="/contact"
              className="rounded-full border border-black/12 px-7 py-4 text-center text-sm font-semibold text-[#050505] transition hover:border-[#c8a96b] hover:text-[#c8a96b]"
            >
              Nous contacter
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            {[
              ['+120', 'Pieces mode exposees avec soin'],
              ['4', 'Univers: costumes, vestes, chemises, accessoires'],
              ['100%', 'Focus sur la qualite et la presentation'],
            ].map(([value, label]) => (
              <div key={value} className="rounded-[24px] border border-black/8 bg-white p-5">
                <p className="font-display text-3xl text-[#050505]">{value}</p>
                <p className="mt-2 text-sm text-black/60">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -left-4 top-8 h-40 w-40 rounded-full bg-[#c8a96b]/25 blur-3xl" />
          <div className="absolute -right-6 bottom-12 h-56 w-56 rounded-full bg-black/10 blur-3xl" />
          <div className="relative overflow-hidden rounded-[36px] bg-[#050505] p-4 shadow-[0_35px_100px_rgba(0,0,0,0.18)]">
            <img
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=80"
              alt="Mode elegante Boutique Papy Ibala"
              className="h-[520px] w-full rounded-[28px] object-cover"
            />
            <div className="absolute bottom-10 left-10 max-w-xs rounded-[24px] border border-white/15 bg-white/10 p-6 text-white backdrop-blur-md">
              <p className="text-xs uppercase tracking-[0.35em] text-[#ead6b0]">Signature</p>
              <p className="mt-3 font-display text-3xl">Luxe discret, impact immediat.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
