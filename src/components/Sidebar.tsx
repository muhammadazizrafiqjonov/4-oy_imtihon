import { BOOKS } from '../data'
import { ArrowRight, ChevronRight, YoshlarLogo } from './icons'

export default function Sidebar() {
  return (
    <aside className="flex flex-col gap-6 max-lg:flex-row max-lg:flex-wrap">
      {/* promo banner */}
      <div className="relative h-[192px] overflow-hidden rounded-lg border border-line bg-blue-dark bg-[radial-gradient(120%_140%_at_100%_0%,#1463a6_0%,#0b4789_55%)] p-[18px] max-lg:flex-1 max-lg:basis-80">
        {/* gold folded corner */}
        <span
          className="absolute right-0 top-0 h-16 w-16 bg-gold opacity-95"
          style={{ clipPath: 'polygon(100% 0, 100% 100%, 60% 60%, 0 0)' }}
        />
        <div className="inline-flex items-center gap-1.5 text-[11px] font-bold leading-tight text-white">
          <YoshlarLogo />
          <span>
            Yoshlar
            <br />
            portali
          </span>
        </div>
        <h3 className="mt-3.5 max-w-[240px] text-xl font-extrabold leading-tight text-white">
          Aynan <span className="text-gold">siz</span> uchun qanday imtiyozlar
          borligini bilib oling
        </h3>
        <button className="absolute bottom-[18px] left-[18px] flex items-center gap-2.5 rounded-lg bg-blue px-[18px] py-2.5 text-sm font-semibold text-white transition hover:brightness-110">
          Batafsil
          <ArrowRight />
        </button>
      </div>

      {/* top books */}
      <div className="rounded-lg bg-surface px-4 py-[18px] max-lg:flex-1 max-lg:basis-80">
        <div className="mb-1.5 flex items-center justify-between">
          <h3 className="text-lg">Top kitoblar</h3>
          <button className="flex items-center gap-1 text-sm text-dim hover:text-ink">
            Barchasi
            <ChevronRight />
          </button>
        </div>

        <ul>
          {BOOKS.map((book) => (
            <li
              key={book.id}
              className="flex items-center gap-3.5 border-b border-line py-[18px] last:border-none last:pb-1"
            >
              <img
                src={book.cover}
                alt={book.title}
                className="h-20 w-[54px] shrink-0 rounded-md object-cover"
              />
              <div>
                <h4 className="mb-2 text-[15px] font-semibold leading-snug text-ink">
                  {book.title}
                </h4>
                <span className="text-[13px] text-dim">{book.author}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  )
}
