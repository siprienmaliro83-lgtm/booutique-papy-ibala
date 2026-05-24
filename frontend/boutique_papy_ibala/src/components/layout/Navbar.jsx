import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const navigation = [
  { label: 'Accueil', to: '/' },
  { label: 'Produits', to: '/produits' },
  { label: 'A propos', to: '/a-propos' },
  { label: 'Contact', to: '/contact' },
]

function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 px-4 py-4 sm:px-6 lg:px-8">
      <div className="glass-panel mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/60 px-6 py-4 shadow-[0_20px_50px_rgba(0,0,0,0.08)]">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#050505] text-sm font-semibold tracking-[0.25em] text-[#c8a96b]">
            BI
          </div>
          <div>
            <p className="font-display text-lg text-[#050505]">Boutique Papy Ibala</p>
            <p className="text-[11px] uppercase tracking-[0.3em] text-black/45">Elegance premium</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm font-medium transition ${isActive ? 'text-[#c8a96b]' : 'text-black/65 hover:text-black'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/admin/login"
            className="rounded-full border border-[#c8a96b]/35 px-5 py-3 text-sm font-semibold text-[#050505] transition hover:border-[#c8a96b] hover:text-[#c8a96b]"
          >
            Admin
          </Link>
          <a
            href="https://wa.me/243972251991"
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-[#050505] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#c8a96b] hover:text-[#050505]"
          >
            WhatsApp
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 text-[#050505] lg:hidden"
        >
          <span className="text-lg">{open ? '×' : '≡'}</span>
        </button>
      </div>

      {open && (
        <div className="mx-auto mt-3 max-w-7xl rounded-[30px] border border-white/60 bg-white/95 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.1)] lg:hidden">
          <nav className="flex flex-col gap-4">
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-2xl px-4 py-3 text-sm font-medium ${isActive ? 'bg-[#050505] text-white' : 'bg-[#f7f4ee] text-black/75'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/admin/login"
              onClick={() => setOpen(false)}
              className="rounded-2xl border border-[#c8a96b]/35 px-4 py-3 text-center text-sm font-semibold text-[#050505]"
            >
              Espace admin
            </Link>
            <a
              href="https://wa.me/243972251991"
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl bg-[#c8a96b] px-4 py-3 text-center text-sm font-semibold text-[#050505]"
            >
              Discuter sur WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}

export default Navbar
