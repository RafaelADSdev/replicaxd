# Portfólio Litoral — Jairo Rocha Imóveis

Aplicação web do **Portfólio Litoral** em Next.js App Router, TypeScript e CSS puro com a identidade visual oficial da **Jairo Rocha Imóveis** (`CRECI 7883-J`), preservando todos os 57 empreendimentos visíveis, fotos, plantas, mapas, vídeos e books digitais.

## Comandos

```bash
npm install
npm run verify:catalog   # valida os 59 registros, 40 links de book e 100% da mídia em public/
npm run typecheck        # verificação estrita TypeScript
npm run build            # build de produção Next.js
npm run dev              # servidor de desenvolvimento em http://localhost:3000/litoral
```

## Arquitetura em Camadas

- `app/`: rotas Next.js (`/` e `/litoral`), API de books (`/api/books/[slug]/[file]`), layout com `next/font/google` (`Manrope`) e design system em `globals.css`.
- `components/litoral/`: componentes de interface (`BrandIcons`, `SiteNav`, `HeroSearch`, `FeaturedBanner`, `ProductCard`, `ResultsGrid`, `ProductDetail`, `ProductMediaSections`, `LightboxModal`, `ContactFooter`, `LitoralPortfolio`).
- `lib/litoral/`: camada de domínio pura (`types.ts`, `catalog.ts`, `filters.ts`, `produtos.json`).
- `public/`: `favicon.svg`, identidade em `public/brand/` (`jairo-rocha-logo.webp`, `axis-mark.png`, `axis-logo-branca.svg`), fotos/plantas/mapas em `public/litoral/assets/` e vídeos em `public/litoral/videos/`.
- `scripts/`: scripts auxiliares de ingestão, download/upload de books e verificação do catálogo.
- `docs/`: documentação de produto e sistema visual ([product.md](docs/product.md), [design.md](docs/design.md)).
