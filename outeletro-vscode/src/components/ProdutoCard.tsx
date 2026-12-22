import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/badge'
import { Foto } from '@/components/Foto'
import { brl, nomeCategoria, type Produto } from '@/lib/catalogo'

export function ProdutoCard({ p }: { p: Produto }) {
  const capa = p.imagens[1] ?? p.imagens[0]
  return (
    <Link
      to={`/produto/${p.id}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-stone-200 bg-white transition-shadow hover:shadow-md"
    >
      {capa && <Foto src={capa} alt={p.nome} className="aspect-square" />}
      <div className="flex flex-1 flex-col gap-2 p-3.5">
        <Badge variant="secondary" className="w-fit">{nomeCategoria(p.categoria)}</Badge>
        <h3 className="line-clamp-3 text-sm leading-snug font-semibold text-[#020f26]">{p.nome}</h3>
        <div className="mt-auto pt-1">
          <p className="text-xl font-extrabold text-[#020f26]">{brl(p.preco)}</p>
          {p.sku && <p className="text-xs text-stone-500">SKU {p.sku}</p>}
        </div>
      </div>
    </Link>
  )
}
