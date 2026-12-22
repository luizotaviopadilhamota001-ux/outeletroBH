import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { ProdutoCard } from '@/components/ProdutoCard'
import { categorias, produtos, semAcento } from '@/lib/catalogo'

const campo =
  'h-10 rounded-lg border border-stone-300 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-[#020f26]/30'

export default function Catalogo() {
  const [sp, setSp] = useSearchParams()
  const q = sp.get('q') ?? ''
  const cat = sp.get('categoria') ?? ''
  const ordem = sp.get('ordem') ?? ''

  const set = (k: string, v: string) => {
    const n = new URLSearchParams(sp)
    if (v) n.set(k, v)
    else n.delete(k)
    setSp(n, { replace: true })
  }

  const lista = useMemo(() => {
    const t = semAcento(q.trim())
    const l = produtos.filter(
      (p) => (!cat || p.categoria === cat) && (!t || semAcento(`${p.nome} ${p.sku ?? ''}`).includes(t)),
    )
    if (ordem === 'asc') l.sort((a, b) => a.preco - b.preco)
    if (ordem === 'desc') l.sort((a, b) => b.preco - a.preco)
    return l
  }, [q, cat, ordem])

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-extrabold tracking-tight text-[#020f26]">Catálogo</h1>
      <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_auto_auto]">
        <div className="relative">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-stone-400" />
          <Input
            value={q}
            onChange={(e) => set('q', e.target.value)}
            placeholder="Buscar por nome ou SKU"
            className="h-10 bg-white pl-9"
            aria-label="Buscar por nome ou SKU"
          />
        </div>
        <select className={campo} value={cat} onChange={(e) => set('categoria', e.target.value)} aria-label="Categoria">
          <option value="">Todas as categorias</option>
          {categorias.map((c) => <option key={c.slug} value={c.slug}>{c.nome}</option>)}
        </select>
        <select className={campo} value={ordem} onChange={(e) => set('ordem', e.target.value)} aria-label="Ordenar">
          <option value="">Ordem do catálogo</option>
          <option value="asc">Menor preço</option>
          <option value="desc">Maior preço</option>
        </select>
      </div>
      <p className="mt-4 text-sm text-stone-500">{lista.length} {lista.length === 1 ? 'produto' : 'produtos'}</p>
      {lista.length === 0 ? (
        <p className="py-20 text-center text-stone-500">Nenhum produto encontrado.</p>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {lista.map((p) => <ProdutoCard key={p.id} p={p} />)}
        </div>
      )}
    </div>
  )
}
