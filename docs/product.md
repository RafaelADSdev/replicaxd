# Portfólio Litoral — Jairo Rocha Imóveis

Catálogo imobiliário **Portfólio Litoral** construído em Next.js App Router com a identidade visual oficial da **Jairo Rocha Imóveis** (`CRECI 7883-J`, 40 anos no mercado imobiliário de Pernambuco), preservando integralmente os 57 empreendimentos visíveis, mídias e books oficiais das construtoras.

## Público e Propósito

- **Público-alvo**: Clientes, investidores e consultores comerciais atuantes no litoral de Pernambuco e Alagoas.
- **Objetivo**: Pesquisar empreendimentos por nome, construtora, praia, região, fase de obra, número de quartos, faixa de valor, proximidade do mar (`Beira-mar`) e selo `Axis`; inspecionar galerias de fotos, plantas, mapas, vídeos, especificações técnicas e tabela de lotes; abrir books oficiais (servidos localmente via `/api/books/...`, via Supabase Storage em produção na Vercel ou fallback original); e iniciar atendimento direto com a equipe **Jairo Rocha Imóveis**.

## Escopo do Catálogo

- **59 registros** no catálogo bruto (`lib/litoral/produtos.json`), dos quais **57 empreendimentos visíveis** (e 2 marcados com `hidden: true` preservados conforme a origem).
- **7 regiões (polos)**: Tamandaré / Carneiros (`TC`), Muro Alto (`MA`), Porto de Galinhas (`PG`), Cupe (`CU`), Alagoas (`AL`), Recife (`RE`) e Outras praias de PE (`OP`).
- **Mídias espelhadas**:
  - Fotos de fachada e lazer dos empreendimentos (`public/litoral/assets/<slug>/`)
  - Plantas baixas e mapas de localização/implantação
  - Vídeos MP4 e posters do destaque Antunes (`public/litoral/videos/`)
  - Identidade visual **Jairo Rocha Imóveis** e selo **Axis** (`public/brand/jairo-rocha-logo.webp`, `public/brand/axis-mark.png`, `public/brand/axis-logo-branca.svg` e `public/favicon.svg`)
- **Books**: 40 links cadastrados (`books/manifest.json`), com 37 PDFs baixados localmente em `books/<slug>/` e espelhados no Supabase Storage público para entrega instantânea na Vercel.
