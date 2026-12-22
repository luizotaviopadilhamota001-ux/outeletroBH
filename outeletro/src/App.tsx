import { useEffect, useMemo, useState } from 'react'
import {
  AlertTriangle,
  AtSign,
  MapPin,
  Menu,
  MessageCircle,
  Search,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { contato, secoes, type Produto } from '@/data/catalogo'
import imagens from '@/data/imagens.json'

const fotosDe = (pagina: number): string[] =>
  (imagens as Record<string, string[]>)[String(pagina)] ?? []

function Galeria({ fotos, alt }: { fotos: string[]; alt: string }) {
  const [i, setI] = useState(0)
  if (!fotos.length) return null
  return (
    <div className="px-5">
      <div className="flex aspect-square items-center justify-center overflow-hidden rounded-lg bg-stone-100">
        <img
          src={`/img/${fotos[i]}`}
          alt={alt}
          loading="lazy"
          className="size-full object-contain"
        />
      </div>
      {fotos.length > 1 && (
        <div className="mt-2 flex gap-2">
          {fotos.map((f, k) => (
            <button
              key={f}
              type="button"
              onClick={() => setI(k)}
              aria-label={`Ver foto ${k + 1}`}
              className={`size-12 overflow-hidden rounded-md border bg-stone-100 ${k === i ? 'border-[#0b1530] ring-1 ring-[#0b1530]' : 'border-stone-200'}`}
            >
              <img src={`/img/${f}`} alt="" loading="lazy" className="size-full object-contain" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

const normaliza = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

const totalProdutos = secoes.reduce((n, s) => n + s.produtos.length, 0)
const itensComObs = secoes.flatMap((s) =>
  s.produtos.filter((p) => p.obs).map((p) => ({ ...p, secao: s.titulo })),
)

const links = [
  { id: 'inicio', label: 'Início' },
  ...secoes.map((s) => ({ id: s.id, label: s.titulo })),
  { id: 'conferir', label: 'A conferir' },
  { id: 'contato', label: 'Contato' },
]

function Marca({ className = '' }: { className?: string }) {
  return (
    <span className={`font-extrabold tracking-tight ${className}`}>
      OUTELETRO<span className="ml-1 font-light italic">BH</span>
    </span>
  )
}

function ProdutoCard({ produto }: { produto: Produto }) {
  return (
    <Card className="gap-4 border-stone-200 bg-white py-5 transition-shadow hover:shadow-md">
      <Galeria fotos={fotosDe(produto.pagina)} alt={produto.nome} />
      <CardHeader className="gap-3 px-5">
        <div className="flex flex-wrap items-center gap-1.5">
          {produto.codigo && (
            <Badge variant="secondary" className="font-mono">
              {produto.codigo}
            </Badge>
          )}
          <Badge variant="outline" className="text-stone-500">
            PDF p. {produto.pagina}
          </Badge>
        </div>
        <h3 className="text-[15px] leading-snug font-semibold text-slate-900">
          {produto.nome}
        </h3>
      </CardHeader>
      <CardContent className="space-y-3 px-5">
        <div className="flex items-end gap-2">
          <span className="rounded-full bg-[#0b1530] px-2.5 py-0.5 text-xs font-bold text-white">
            Apenas
          </span>
          <p className="text-[#0b1530]">
            <span className="mr-1 text-sm font-bold">R$</span>
            <span className="text-3xl font-extrabold tracking-tight">
              {produto.preco}
            </span>
          </p>
        </div>
        <dl className="space-y-1 text-sm text-stone-600">
          {produto.sku && (
            <div className="flex gap-2">
              <dt className="font-medium text-stone-800">SKU:</dt>
              <dd className="font-mono">{produto.sku}</dd>
            </div>
          )}
          {produto.dimensoes && (
            <div className="flex gap-2">
              <dt className="shrink-0 font-medium text-stone-800">Dimensões:</dt>
              <dd>{produto.dimensoes}</dd>
            </div>
          )}
        </dl>
        {produto.obs && (
          <p className="flex gap-1.5 rounded-md bg-amber-50 p-2 text-xs leading-relaxed text-amber-900">
            <AlertTriangle className="mt-0.5 size-3.5 shrink-0" />
            <span>{produto.obs}</span>
          </p>
        )}
      </CardContent>
      <CardFooter className="px-5">
        <Button
          size="sm"
          className="w-full bg-[#0b1530] text-white hover:bg-[#16244d]"
          render={
            <a
            href={`${contato.whatsappLink}?text=${encodeURIComponent(
              `Olá! Tenho interesse em: ${produto.nome}${produto.sku ? ` (SKU ${produto.sku})` : ''}`,
            )}`}
            target="_blank"
            rel="noreferrer"
            />
          }
        >
            <MessageCircle /> Fale conosco: {contato.whatsapp}
        </Button>
      </CardFooter>
    </Card>
  )
}

export default function App() {
  const [busca, setBusca] = useState('')
  const [ativo, setAtivo] = useState('inicio')

  const termo = normaliza(busca.trim())
  const filtradas = useMemo(
    () =>
      secoes
        .map((s) => ({
          ...s,
          produtos: termo
            ? s.produtos.filter((p) =>
                normaliza(
                  [p.nome, p.sku, p.codigo, p.dimensoes].filter(Boolean).join(' '),
                ).includes(termo),
              )
            : s.produtos,
        }))
        .filter((s) => s.produtos.length > 0),
    [termo],
  )
  const achados = filtradas.reduce((n, s) => n + s.produtos.length, 0)

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting)
        if (vis.length) setAtivo(vis[0].target.id)
      },
      { rootMargin: '-30% 0px -60% 0px' },
    )
    links.forEach((l) => {
      const el = document.getElementById(l.id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [filtradas])

  return (
    <div className="min-h-screen bg-[#f7f3ec] text-slate-900 antialiased">
      {/* Menu */}
      <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-7xl items-center gap-3 px-4">
          <a href="#inicio" className="text-lg text-[#0b1530]">
            <Marca />
          </a>
          <nav className="ml-4 hidden flex-1 items-center gap-0.5 overflow-x-auto xl:flex">
            {links.slice(1).map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                className={`rounded-md px-2.5 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors ${
                  ativo === l.id
                    ? 'bg-[#0b1530] text-white'
                    : 'text-stone-600 hover:bg-stone-100'
                }`}
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="ml-auto xl:hidden">
            <Sheet>
              <SheetTrigger render={<Button variant="outline" size="icon" aria-label="Abrir menu" />}>
                <Menu />
              </SheetTrigger>
              <SheetContent side="right">
                <SheetHeader>
                  <SheetTitle>
                    <Marca className="text-lg" />
                  </SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col gap-1 overflow-y-auto px-3 pb-6">
                  {links.map((l) => (
                    <SheetClose key={l.id} render={
                      <a
                        href={`#${l.id}`}
                        className={`rounded-md px-3 py-2.5 text-sm font-medium ${
                          ativo === l.id
                            ? 'bg-[#0b1530] text-white'
                            : 'text-stone-700 hover:bg-stone-100'
                        }`}
                      />
                    }>
                      {l.label}
                    </SheetClose>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Início */}
      <section id="inicio" className="scroll-mt-14 bg-[#0b1530] text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:py-20">
          <p className="text-sm tracking-wide text-white/70">
            {contato.descricao}
          </p>
          <h1 className="mt-3 text-5xl sm:text-7xl">
            <Marca />
          </h1>
          <p className="mt-4 text-xl font-medium sm:text-2xl">
            Catálogo Geral 2026
          </p>
          <p className="mt-2 text-sm text-white/70">
            {totalProdutos} produtos · {secoes.length} categorias
          </p>

          <div className="relative mt-8 max-w-xl">
            <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-stone-400" />
            <Input
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar por nome, SKU, código ou dimensão"
              className="h-12 border-0 bg-white pl-10 text-base text-slate-900"
              aria-label="Buscar produtos"
            />
          </div>
          {termo && (
            <p className="mt-3 text-sm text-white/80">
              {achados} {achados === 1 ? 'produto encontrado' : 'produtos encontrados'}
            </p>
          )}

          <div className="mt-8 flex flex-wrap gap-2">
            {secoes.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="rounded-full border border-white/25 px-3.5 py-1.5 text-sm hover:bg-white/10"
              >
                {s.titulo}{' '}
                <span className="text-white/50">({s.produtos.length})</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Categorias */}
      <main className="mx-auto max-w-7xl space-y-16 px-4 py-12">
        {filtradas.length === 0 && (
          <p className="py-20 text-center text-stone-500">
            Nenhum produto encontrado para “{busca}”.
          </p>
        )}
        {filtradas.map((s) => (
          <section key={s.id} id={s.id} className="scroll-mt-20">
            <div className="mb-6 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-stone-300 pb-3">
              <h2 className="text-3xl font-extrabold tracking-tight text-[#0b1530]">
                {s.titulo}
              </h2>
              <span className="text-sm text-stone-500">
                {s.produtos.length} produtos · PDF {s.paginas}
              </span>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {s.produtos.map((p) => (
                <ProdutoCard key={`${p.pagina}-${p.sku}`} produto={p} />
              ))}
            </div>
          </section>
        ))}

        {/* A conferir */}
        <section id="conferir" className="scroll-mt-20">
          <Alert className="border-amber-300 bg-amber-50 text-amber-950">
            <AlertTriangle />
            <AlertTitle>Pontos do PDF a conferir</AlertTitle>
            <AlertDescription className="text-amber-900/80">
              <p>
                Tudo no site vem do PDF. Os itens abaixo estão ilegíveis,
                incompletos ou inconsistentes no original e foram mantidos como
                impressos. Os mesmos avisos aparecem nos cartões dos produtos.
              </p>
              <ul className="mt-3 w-full space-y-2">
                {itensComObs.map((i) => (
                  <li
                    key={`${i.pagina}-${i.sku}`}
                    className="rounded-md bg-white/70 p-2.5 text-sm"
                  >
                    <span className="font-semibold text-amber-950">
                      p. {i.pagina} · {i.nome}
                    </span>
                    <br />
                    {i.obs}
                  </li>
                ))}
              </ul>
            </AlertDescription>
          </Alert>
        </section>
      </main>

      {/* Contato */}
      <footer id="contato" className="scroll-mt-14 bg-[#0b1530] text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 md:grid-cols-2">
          <div>
            <h2 className="text-4xl">
              <Marca />
            </h2>
            <p className="mt-2 text-white/70">{contato.descricao}</p>
          </div>
          <ul className="space-y-4 text-base">
            <li className="flex gap-3">
              <MapPin className="mt-1 size-5 shrink-0 text-white/60" />
              <span>
                {contato.endereco}
                <br />
                {contato.cep}
              </span>
            </li>
            <li className="flex gap-3">
              <MessageCircle className="mt-1 size-5 shrink-0 text-white/60" />
              <a
                href={contato.whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="underline-offset-4 hover:underline"
              >
                Fale conosco: <strong>{contato.whatsapp}</strong>
              </a>
            </li>
            <li className="flex gap-3">
              <AtSign className="mt-1 size-5 shrink-0 text-white/60" />
              <a
                href={contato.instagramLink}
                target="_blank"
                rel="noreferrer"
                className="underline-offset-4 hover:underline"
              >
                {contato.instagram}
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </div>
  )
}
