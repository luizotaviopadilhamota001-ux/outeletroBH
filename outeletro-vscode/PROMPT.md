# Prompt para o Claude Code

Crie o site de catálogo da Outeletro BH usando os arquivos que já estão nesta pasta. Não leia o PDF: os dados e as imagens já foram extraídos.

**Dados (não invente nem altere preço, nome ou SKU)**
- `src/data/produtos.json`: 192 anúncios (id, sku, nome, categoria, preco, dimensoes, lote, imagens)
- `src/data/categorias.json`: 8 categorias com fotos de capa
- `src/data/loja.json`: contato e endereço
- `public/`: imagens. Os caminhos do JSON (`/produtos/...`) já funcionam direto no `src`

**Stack**
- React + Vite + TypeScript + Tailwind + shadcn/ui
- Use o MCP shadcn para consultar os componentes antes de escrever o código
- A pasta não está vazia: crie o projeto sem apagar `public/`, `src/data/` nem este arquivo

**Páginas e funções**
- Início com destaque, categorias e contato
- Catálogo com busca por nome ou SKU, filtro por categoria e ordenação por preço
- Produto com galeria, preço, SKU, dimensões (só quando existirem) e botão de WhatsApp com nome e SKU na mensagem
- Use `id` como chave e na URL, nunca `sku`, porque há SKUs repetidos

**Imagens**
- A primeira de cada produto costuma ser quadrada, com uma dobra de papel no canto inferior direito
- As outras costumam ser recortes com fundo transparente. Use `object-contain` e fundo neutro
- Use `loading="lazy"`

**Visual**
- Bege claro, azul-marinho (#020f26) e cinza, fonte Montserrat, como no catálogo
- Pensado primeiro para celular, textos em português, preços em R$

Antes de codar, me mostre o plano. No final, rode o projeto e me passe o link local.
