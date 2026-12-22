import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { categorias, loja, produtos } from '@/lib/catalogo'

export default function Home() {
  return (
    <>
      <section className="bg-[#020f26] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 md:grid-cols-2 md:py-20">
          <div>
            <p className="text-sm text-white/70">{loja.slogan}</p>
            <h1 className="mt-3 text-5xl font-extrabold tracking-tight sm:text-6xl">
              OUTELETRO<span className="ml-2 font-light italic">BH</span>
            </h1>
            <p className="mt-4 text-xl font-medium">Catálogo Geral 2026</p>
            <p className="mt-1 text-sm text-white/70">{produtos.length} anúncios em {categorias.length} categorias</p>
            <Button
              size="lg"
              className="mt-7 h-12 bg-[#f6f1e7] px-6 text-[#020f26] hover:bg-white"
              render={<Link to="/catalogo" />}
            >
              Ver catálogo <ArrowRight />
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <img src="/geral/capa-1.webp" alt="Capa do catálogo Outeletro BH" className="aspect-square w-full rounded-xl bg-white object-contain p-2" />
            <img src="/geral/capa-2.webp" alt="Móveis do catálogo Outeletro BH" className="aspect-square w-full rounded-xl bg-white object-contain p-2" />
          </div>
        </div>
      </section>

      <section id="categorias" className="mx-auto max-w-6xl scroll-mt-16 px-4 py-14">
        <h2 className="text-3xl font-extrabold tracking-tight text-[#020f26]">Categorias</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {categorias.map((c) => {
            const n = produtos.filter((p) => p.categoria === c.slug).length
            return (
              <Link
                key={c.slug}
                to={`/catalogo?categoria=${c.slug}`}
                className="group overflow-hidden rounded-xl border border-stone-200 bg-white transition-shadow hover:shadow-md"
              >
                <img src={c.imagens[0]} alt={c.nome} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                <div className="p-3.5">
                  <h3 className="font-semibold text-[#020f26]">{c.nome}</h3>
                  <p className="text-xs text-stone-500">{n} produtos</p>
                </div>
              </Link>
            )
          })}
        </div>
      </section>
    </>
  )
}
