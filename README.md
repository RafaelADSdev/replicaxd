<div align="center">

<img src="public/brand/jairo-rocha-logo.webp" alt="Jairo Rocha Imóveis" width="186" height="67" />

# Portfólio Litoral — Jairo Rocha Imóveis

**Catálogo completo de empreendimentos no litoral de Pernambuco e Alagoas, com galeria, plantas, vídeos, books digitais e atendimento direto.**

[Abrir em produção](https://replicaxd.vercel.app/) · [Por dentro do portfólio](#por-dentro-do-portfólio) · [Books e armazenamento](#arquitetura-e-fluxo-dos-books) · [Rodar localmente](#rodar-localmente) · [Onde editar](#onde-editar)

![Next.js 15](https://img.shields.io/badge/Next.js-15-161616?style=flat-square)
![React 19](https://img.shields.io/badge/React-19-c91015?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-161616?style=flat-square)
![Empreendimentos](https://img.shields.io/badge/empreendimentos-57%20vis%C3%ADveis-7a601f?style=flat-square)
![Books PDF](https://img.shields.io/badge/books-37%20espelhados-c91015?style=flat-square)

</div>

---

O **Portfólio Litoral** reúne em uma interface editorial rápida todos os lançamentos, obras e imóveis prontos no litoral de Pernambuco e Alagoas sob a identidade visual da **Jairo Rocha Imóveis (`CRECI 7883-J`)**. Pesquise por praia, construtora, fase ou faixa de valor, abra galerias em tela cheia, compare plantas e lotes e acesse os books oficiais em PDF diretamente pelo navegador.

## Por dentro do portfólio

A vitrine segue a linha visual da Jairo Rocha com papel quente (`#f7f6f4`), tipografia `Manrope`, acentos em vermelho (`#c91015`) e dourado institucional (`#7a601f`), abertura fotográfica com busca sobreposta e barra lateral fixa nas páginas de detalhe.

![Portfólio Litoral na identidade Jairo Rocha Imóveis com herói costeiro, filtros e destaque Antunes](docs/assets/preview-desktop.png)

<details>
<summary><strong>Ficha do empreendimento e abertura de book</strong></summary>

![Detalhe do Alameda Anselmo Beach Residence com galeria principal, miniaturas e botões de atendimento](docs/assets/detail-desktop.png)

Cada empreendimento exibe ficha técnica estruturada, diferenciais das unidades, galeria com miniaturas interativas, card lateral sticky com valor de referência, acesso aos books digitais e recomendações na mesma região.

</details>

<details>
<summary><strong>Destaque em cadastro interno, vídeos e lotes</strong></summary>

![Página do empreendimento Antunes com cadastro de interessados, indicadores tabulares e galeria](docs/assets/antunes-desktop.png)

Empreendimentos em etapa de pré-lançamento trazem bloco dedicado de documentação para cadastro de interessados, botão para copiar o e-mail de envio, tabelas numéricas de metragem dos lotes, mapas de implantação e vídeos com reprodução isolada.

</details>

<details>
<summary><strong>No celular</strong></summary>

<p align="center">
  <img src="docs/assets/preview-mobile.png" width="280" alt="Abertura e barra de filtros do Portfólio Litoral em tela mobile de 390px" />
  <img src="docs/assets/detail-mobile.png" width="280" alt="Detalhe de empreendimento adaptado para navegação mobile" />
</p>

Em telas compactas, o menu colapsa em navegação acessível por `Escape`, os filtros empilham com campos de toque amplos e a coluna lateral de contato passa a compor o fluxo principal de leitura.

</details>

## O que o portal entrega

| Recurso | Como funciona |
| --- | --- |
| **Catálogo completo** | **57 empreendimentos visíveis** (`59` registros brutos em [`produtos.json`](lib/litoral/produtos.json), mantendo os `2` ocultos da origem) e `177` arquivos de mídia verificados localmente. |
| **Busca e 7 filtros** | Filtro instantâneo por termo livre sem acentos (nome, construtora, praia ou tipologia), **Região**, **Fase**, **Quartos**, **Faixa de valor**, **Beira-mar** e **Produtos Axis**. |
| **Destaque editorial** | Faixa escura exclusiva (`#161616`) com métricas tabulares para o empreendimento em destaque (**Antunes**, na Praia de Antunes). |
| **Mídia e Lightbox** | Galeria com troca de foto ativa, ampliação em Lightbox com teclado (`Escape`, `←`, `→` e foco preso), vídeos MP4 com pausa automática entre players, mapas e plantas baixas. |
| **Books digitais** | Acesso em 1 clique aos materiais das construtoras: servidos via streaming local de PDF em desenvolvimento e via bucket público no **Supabase Storage** na Vercel. |
| **Atendimento direto** | Card lateral sticky com acesso rápido ao book/cadastro e rodapé institucional com central telefônica e endereço da Jairo Rocha. |

### Regiões e cobertura

| Código | Polo no catálogo |
| --- | --- |
| `TC` | Tamandaré / Carneiros |
| `MA` | Muro Alto |
| `PG` | Porto de Galinhas |
| `CU` | Cupe |
| `AL` | Alagoas |
| `RE` | Recife |
| `OP` | Outras praias de PE |

## Arquitetura e fluxo dos books

A aplicação roda com **Next.js 15 (App Router)**, **React 19** e **TypeScript** em modo estrito, sem dependências de estilo externas. As rotas [`/`](app/page.tsx) e [`/litoral`](app/litoral/page.tsx) compartilham o catálogo pré-carregado no servidor com navegação SPA por hash (`#busca`, `#destaque`, `#contato` e `#p-<slug>`) e restauração da posição de rolagem ao retornar do detalhe.

```mermaid
flowchart LR
    A["Catálogo (produtos.json + manifest.json)"] --> B["Next.js App Router (/ e /litoral)"]
    B --> C["Filtros e fichas (components/litoral/)"]
    C --> D{"Ambiente"}
    D -->|Local| E["GET /api/books/[slug]/[file] -> PDF em disco (books/)"]
    D -->|Vercel| F["Supabase Storage público (StayCloud VPS)"]
    E -.->|Arquivo ausente no disco| F
    F -.->|3 origens bloqueadas no Drive| G["Fallback Google Drive"]
```

Dos **40 links de books** mapeados em [`books/manifest.json`](books/manifest.json), **37 PDFs (`1.407,16 MB`)** foram baixados e espelhados no Storage público da StayCloud VPS para abrir instantaneamente em produção sem depender do Google Drive. Os outros `3` seguem com link de origem por estarem removidos (`404`) ou restritos (`401`) no Drive — o inventário completo fica em [`books/README.md`](books/README.md).

Os PDFs em `books/**/*.pdf` são ignorados pelo Git e pelo deploy da Vercel ([`.gitignore`](.gitignore) e [`.vercelignore`](.vercelignore)) para manter o repositório leve; o script [`download-books.mjs`](scripts/download-books.mjs) baixa tudo localmente quando necessário.

## Rodar localmente

Requer **Node.js 22 ou superior** e **npm**. No PowerShell do Windows, substitua `npm` por `npm.cmd` se a política de execução de scripts estiver restrita.

```bash
git clone https://github.com/RafaelADSdev/replicaxd.git
cd replicaxd
npm install
npm run dev
```

Abra [http://localhost:3000/litoral](http://localhost:3000/litoral) (ou a raiz [http://localhost:3000/](http://localhost:3000/)).

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Inicia o servidor Next.js em modo de desenvolvimento. |
| `npm run verify:catalog` | Confere os `59` registros, `57` visíveis, `40` referências de book e todos os arquivos em `public/`. |
| `npm run books:download` | Baixa localmente para `books/` os PDFs disponíveis e regenera o manifesto. |
| `npm run typecheck` | Executa checagem estrita de tipos (`tsc --noEmit`). |
| `npm run build` | Gera o build de produção e pré-renderiza as rotas estáticas. |
| `npm start` | Sobe o servidor de produção após o build. |

## Onde editar

| Assunto | Arquivo |
| --- | --- |
| Catálogo de empreendimentos e mídias | [`lib/litoral/produtos.json`](lib/litoral/produtos.json) |
| Marca, contatos, redes sociais e resolução de books | [`lib/litoral/catalog.ts`](lib/litoral/catalog.ts) |
| Regras de busca, faixas de valor e filtros | [`lib/litoral/filters.ts`](lib/litoral/filters.ts) · [`lib/litoral/types.ts`](lib/litoral/types.ts) |
| Design tokens, cores Jairo Rocha e responsividade | [`app/globals.css`](app/globals.css) · [Sistema visual](docs/design.md) |
| Fonte `Manrope` e metadados globais | [`app/layout.tsx`](app/layout.tsx) |
| Componentes da vitrine, cards, detalhe e Lightbox | [`components/litoral/`](components/litoral/) |
| Rota de streaming local / redirect dos PDFs | [`app/api/books/[slug]/[file]/route.ts`](app/api/books/[slug]/[file]/route.ts) |
| Manifesto e inventário dos books | [`books/manifest.json`](books/manifest.json) · [`books/README.md`](books/README.md) |
| Documentação de produto e visual | [`docs/product.md`](docs/product.md) · [`docs/design.md`](docs/design.md) |

---

<div align="center">

[Voltar ao início ↑](#portfólio-litoral--jairo-rocha-imóveis)

</div>
