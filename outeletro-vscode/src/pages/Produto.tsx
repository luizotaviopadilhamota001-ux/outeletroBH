import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, MessageCircle } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Foto } from '@/components/Foto'
import { brl, nomeCategoria, produtos, zapProduto } from '@/lib/catalogo'

export default function Produto() {
  const { id } = useParams()
  const p = produtos.find((x) => x.id === id)
  const [i, setI] = useState(0)

  if (!p)
    return (
      <div className="mx-auto max-w-6xl px-4 py-20 text-center">
        <p className="text-stone-600">Produto não encontrado.</p>
        <Button className="mt-4" render={<Link to="/catalogo" />}>Voltar ao catálogo</Button>
      </div>
    )

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <Link to={`/catalogo?categoria=${p.categoria}`} className="inline-flex items-center gap-1 text-sm text-stone-600 hover:text-[#020f26]">
        <ArrowLeft className="size-4" /> {nomeCategoria(p.categoria)}
      </Link>
      <div className="mt-4 grid gap-8 md:grid-cols-2">
        <div>
          {p.imagens[i] && <Foto key={p.imagens[i]} src={p.imagens[i]} alt={p.nome} className="aspect-square rounded-xl border border-stone-200" />}
          {p.imagens.length > 1 && (
            <div className="mt-3 flex gap-2">
              {p.imagens.map((src, k) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setI(k)}
                  aria-label={`Ver foto ${k + 1}`}
                  className={`size-16 overflow-hidden rounded-lg border bg-stone-100 ${k === i ? 'border-[#020f26] ring-2 ring-[#020f26]/30' : 'border-stone-200'}`}
                >
                  <img src={src} alt="" loading="lazy" className="size-full object-contain" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div>
          <Badge variant="secondary">{nomeCategoria(p.categoria)}</Badge>
          <h1 className="mt-3 text-2xl leading-snug font-bold text-[#020f26] sm:text-3xl">{p.nome}</h1>
          <p className="mt-5 text-4xl font-extrabold text-[#020f26]">{brl(p.preco)}</p>
          <dl className="mt-5 space-y-2 border-t border-stone-300 pt-5 text-sm">
            {p.sku && <div className="flex gap-2"><dt className="font-semibold">SKU:</dt><dd className="font-mono">{p.sku}</dd></div>}
            {p.dimensoes && <div className="flex gap-2"><dt className="font-semibold">Dimensões:</dt><dd>{p.dimensoes}</dd></div>}
          </dl>
          <Button
            size="lg"
            className="mt-6 h-12 w-full bg-[#020f26] text-base text-white hover:bg-[#0a1f47] sm:w-auto sm:px-8"
            render={<a href={zapProduto(p)} target="_blank" rel="noreferrer" />}
          >
            <MessageCircle /> Chamar no WhatsApp
          </Button>
        </div>
      </div>
    </div>
  )
}
