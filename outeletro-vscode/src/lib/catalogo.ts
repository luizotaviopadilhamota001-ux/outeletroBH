import produtosJson from '@/data/produtos.json'
import categoriasJson from '@/data/categorias.json'
import lojaJson from '@/data/loja.json'

export type Produto = {
  id: string
  pagina: number
  sku: string | null
  nome: string
  categoria: string
  preco: number
  dimensoes: string | null
  lote: string | null
  imagens: string[]
}
export type Categoria = { slug: string; nome: string; imagens: string[] }

export const produtos = produtosJson as Produto[]
export const categorias = categoriasJson as Categoria[]
export const loja = lojaJson as {
  nome: string
  slogan: string
  whatsapp: string
  telefone: string
  instagram: string
  endereco: string
}

export const brl = (v: number) =>
  v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

export const semAcento = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

export const nomeCategoria = (slug: string) =>
  categorias.find((c) => c.slug === slug)?.nome ?? slug

export const zap = (texto?: string) =>
  `https://wa.me/${loja.whatsapp}${texto ? `?text=${encodeURIComponent(texto)}` : ''}`

export const zapProduto = (p: Produto) =>
  zap(`Olá! Tenho interesse no produto: ${p.nome}${p.sku ? ` (SKU ${p.sku})` : ''}`)
