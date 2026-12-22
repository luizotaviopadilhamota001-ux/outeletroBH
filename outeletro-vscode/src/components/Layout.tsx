import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { MapPin, Menu, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { loja, zap } from '@/lib/catalogo'

const nav = [
  { to: '/', label: 'Início' },
  { to: '/catalogo', label: 'Catálogo' },
]

function Marca() {
  return (
    <span className="text-lg font-extrabold tracking-tight text-[#020f26]">
      OUTELETRO<span className="ml-1 font-light italic">BH</span>
    </span>
  )
}

export function Layout() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0)
    else setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' }), 50)
  }, [pathname, hash])

  const link = (isActive: boolean) =>
    `rounded-md px-3 py-1.5 text-sm font-medium ${isActive ? 'bg-[#020f26] text-white' : 'text-stone-600 hover:bg-stone-100'}`

  return (
    <div className="flex min-h-screen flex-col bg-[#f6f1e7] text-stone-800">
      <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-4 px-4">
          <Link to="/"><Marca /></Link>
          <nav className="ml-4 hidden items-center gap-1 md:flex">
            {nav.map((n) => (
              <NavLink key={n.to} to={n.to} end className={({ isActive }) => link(isActive)}>{n.label}</NavLink>
            ))}
            <Link to="/#categorias" className={link(false)}>Categorias</Link>
            <Link to="/#contato" className={link(false)}>Contato</Link>
          </nav>
          <Button
            size="sm"
            className="ml-auto hidden bg-[#020f26] text-white hover:bg-[#0a1f47] md:inline-flex"
            render={<a href={zap()} target="_blank" rel="noreferrer" />}
          >
            <MessageCircle /> {loja.telefone}
          </Button>
          <div className="ml-auto md:hidden">
            <Sheet>
              <SheetTrigger render={<Button variant="outline" size="icon" aria-label="Abrir menu" />}>
                <Menu />
              </SheetTrigger>
              <SheetContent side="right">
                <SheetHeader><SheetTitle><Marca /></SheetTitle></SheetHeader>
                <nav className="flex flex-col gap-1 px-3">
                  {[...nav, { to: '/#categorias', label: 'Categorias' }, { to: '/#contato', label: 'Contato' }].map((n) => (
                    <SheetClose key={n.to} render={<Link to={n.to} className="rounded-md px-3 py-3 text-base font-medium hover:bg-stone-100" />}>
                      {n.label}
                    </SheetClose>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main className="flex-1"><Outlet /></main>

      <footer id="contato" className="scroll-mt-14 bg-[#020f26] text-white">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-12 md:grid-cols-2">
          <div>
            <p className="text-3xl font-extrabold">OUTELETRO<span className="ml-1 font-light italic">BH</span></p>
            <p className="mt-2 text-white/70">{loja.slogan}</p>
          </div>
          <ul className="space-y-3">
            <li className="flex gap-3"><MapPin className="mt-1 size-5 shrink-0 text-white/60" />{loja.endereco}</li>
            <li className="flex gap-3">
              <MessageCircle className="mt-1 size-5 shrink-0 text-white/60" />
              <a href={zap()} target="_blank" rel="noreferrer" className="hover:underline">Fale conosco: <strong>{loja.telefone}</strong></a>
            </li>
            <li className="flex gap-3">
              <span className="w-5 shrink-0 text-center text-white/60">@</span>
              <a href={`https://instagram.com/${loja.instagram.replace('@', '')}`} target="_blank" rel="noreferrer" className="hover:underline">{loja.instagram}</a>
            </li>
          </ul>
        </div>
      </footer>
    </div>
  )
}
