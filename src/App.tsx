import Layout from './components/Layout'
import NewsCard from './components/NewsCard'
import Sidebar from './components/Sidebar'
import { Home, Search } from './components/icons'
import { NEWS } from './data'

function App() {
  return (
    <Layout>
      <nav className="mt-7 mb-[22px] flex items-center gap-2.5 text-sm text-dim">
        <Home className="text-blue" />
        <a href="#" className="hover:text-ink">
          Asosiy
        </a>
        <span className="text-dimmer">›</span>
        <span className="text-ink">Yangiliklar</span>
      </nav>

      <div className="grid grid-cols-1 items-start gap-6 pb-16 lg:grid-cols-[1fr_326px]">
        <section>
          <div className="mb-7 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <h1 className="text-[38px] font-extrabold">Yangiliklar</h1>
            <label className="flex h-[52px] w-full items-center gap-3 rounded-lg border border-line-2 bg-surface-2 px-[18px] md:w-[326px]">
              <Search className="shrink-0 text-dim" />
              <input
                type="text"
                placeholder="Izlash"
                className="flex-1 border-none bg-transparent text-[15px] text-ink outline-none placeholder:text-dim"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {NEWS.map((item) => (
              <NewsCard key={item.id} item={item} />
            ))}
          </div>

          <div className="mt-9 flex justify-center">
            <button className="min-w-[131px] rounded-lg border border-line bg-surface px-7 py-[11px] text-[15px] font-medium text-ink transition-colors hover:bg-[#20262a]">
              Ko'proq
            </button>
          </div>
        </section>

        <Sidebar />
      </div>
    </Layout>
  )
}

export default App
