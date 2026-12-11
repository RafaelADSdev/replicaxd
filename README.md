# Portfólio Litoral — Stüpp por Nogueira (Réplica 1:1)

Réplica local 1:1 do portfólio `https://diy.hubon.tech/litoral#busca` em Next.js App Router, TypeScript e CSS puro, com todos os 57 empreendimentos visíveis, fotos, plantas, mapas, vídeos e links para books espelhados localmente.

## Comandos

```bash
npm install
npm run verify:catalog   # valida os 59 registros, 40 links de book e 100% da mídia em public/
npm run typecheck        # verificação estrita TypeScript
npm run build            # build de produção Next.js
npm run dev              # servidor de desenvolvimento em http://localhost:3000/litoral
```

## Arquitetura em Camadas

- `app/`: rotas Next.js (`/` e `/litoral`), layout com `next/font/google` (`Montserrat` + `Poppins`) e `globals.css`.
- `components/litoral/`: componentes de interface (`SiteNav`, `HeroSearch`, `FeaturedBanner`, `ProductCard`, `ResultsGrid`, `ProductDetail`, `ProductMediaSections`, `LightboxModal`, `ContactFooter`, `LitoralPortfolio`).
- `lib/litoral/`: camada de domínio pura (`types.ts`, `catalog.ts`, `filters.ts`, `produtos.json`).
- `public/`: favicon, logos em `public/brand/`, fotos/plantas/mapas em `public/litoral/assets/` e vídeos em `public/litoral/videos/`.
- `scripts/`: scripts auxiliares de ingestão e verificação do catálogo.
- `docs/`: documentação de produto e sistema visual ([product.md](docs/product.md), [design.md](docs/design.md)).
