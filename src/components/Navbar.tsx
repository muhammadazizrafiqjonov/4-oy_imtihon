import { useState } from 'react'
import { NAV_LINKS, LANGUAGES } from '../data'
import { Chevron } from './icons'

export default function Navbar() {
  const [lang, setLang] = useState(LANGUAGES[0])
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('Yangiliklar')

  return (
    <header className="sticky top-0 bg-bg px-4 pt-5">
      <div className="mx-auto flex h-[76px] max-w-[1376px] items-center gap-7 rounded-2xl border border-line bg-surface px-7">
        {/* left: logo + language */}
        <div className="flex items-center gap-[22px]">
          <img src="/images/logo.png" alt="UzChess" className="h-10 w-auto" />

          <div className="relative">
            <button
              onClick={() => setOpen((o) => !o)}
              className="flex items-center gap-2 py-2 text-[15px] font-medium text-ink"
            >
              {lang}
              <Chevron
                className={`text-dim transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
              />
            </button>

            {open && (
              <ul className="absolute -left-3 top-[calc(100%+14px)] w-[162px] overflow-hidden rounded-lg border border-line-2 bg-surface shadow-[0_18px_40px_rgba(0,0,0,0.45)]">
                {LANGUAGES.map((l) => (
                  <li key={l}>
                    <button
                      onClick={() => {
                        setLang(l)
                        setOpen(false)
                      }}
                      className={`w-full px-4 py-3 text-left text-[15px] text-ink hover:bg-white/5 ${
                        l === lang ? 'bg-white/5' : ''
                      }`}
                    >
                      {l}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* center: nav links */}
        <nav className="mx-auto hidden items-center gap-9 lg:flex">
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => setActive(link)}
              className={`relative py-1.5 text-[15px] font-medium transition-colors hover:text-ink ${
                active === link
                  ? "text-ink after:absolute after:inset-x-0 after:-bottom-2 after:h-0.5 after:rounded-sm after:bg-blue after:content-['']"
                  : 'text-muted'
              }`}
            >
              {link}
            </button>
          ))}
        </nav>

        {/* right: icons + login */}
        <div className="ml-auto flex items-center gap-[18px] lg:ml-0">
          <button aria-label="Qidirish" className="grid place-items-center opacity-90 transition-opacity hover:opacity-100">
            <img src="/images/search.png" alt="" className="h-5 w-5" />
          </button>
          <button aria-label="Savatcha" className="hidden place-items-center opacity-90 transition-opacity hover:opacity-100 sm:grid">
            <img src="/images/cart.png" alt="" className="h-[18px] w-[21px]" />
          </button>
          <button aria-label="Bildirishnomalar" className="grid place-items-center opacity-90 transition-opacity hover:opacity-100">
            <img src="/images/bell.png" alt="" className="h-[18px] w-[19px]" />
          </button>
          <span className="h-6 w-px bg-[#3d4549]" />
          <button className="flex items-center gap-2 rounded-lg bg-blue px-[18px] py-2.5 text-[15px] font-semibold text-white transition hover:brightness-110">
            Kirish
            <img src="/images/login.png" alt="" className="h-[18px] w-[18px]" />
          </button>
        </div>
      </div>
    </header>
  )
}
