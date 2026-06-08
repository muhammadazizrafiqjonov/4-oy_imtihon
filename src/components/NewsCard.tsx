import type { NewsItem } from '../data'

export default function NewsCard({ item }: { item: NewsItem }) {
  return (
    <article className="group rounded-lg bg-surface p-3 transition duration-200 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(0,0,0,0.35)]">
      <div className="aspect-[302/130] overflow-hidden rounded-md">
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="px-1 pb-1.5 pt-3.5">
        <span className="text-[13px] text-dim">{item.date}</span>
        <h3 className="my-2 line-clamp-2 text-[15px] font-semibold leading-snug text-ink">
          {item.title}
        </h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-dim">
          {item.description}
        </p>
      </div>
    </article>
  )
}
