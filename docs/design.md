# Sistema Visual — Jairo Rocha Imóveis (Portfólio Litoral)

Sistema visual editorial baseado na identidade oficial da **Jairo Rocha Imóveis** (`https://site-jairo-rocha.vercel.app/`), combinando papel arquitetônico quente, tipografia humanista `Manrope`, acentos em vermelho carmim e dourado institucional dos 40 anos.

## Paleta Base (Jairo Rocha Imóveis)

| Token | Valor | Uso |
|---|---|---|
| `--red` | `#e4141a` | Acento editorial do emblema, sublinhado do herói, foco e seleção de texto |
| `--red-ink` | `#c91015` | Botões primários, links ativos, ícones de destaque e botão flutuante |
| `--red-dark` | `#a60d12` | Estado `:hover` de botões vermelhos com alto contraste |
| `--gold-ink` | `#7a601f` | Lockup dos 40 anos e rótulos institucionais sobre fundo claro |
| `--gold-soft` | `#d4bc6a` | Acentos editoriais sobre fundo escuro (`#161616`) e ponto de presença online |
| `--paper` | `#f7f6f4` | Fundo base do catálogo |
| `--paper-alt` | `#f0efeb` | Rodapé, cabeçalhos de tabela e painéis de book |
| `--surface` | `#ffffff` | Cartões de filtro, fichas técnicas e card lateral sticky de contato |
| `--ink` | `#1a1a1a` | Texto principal |
| `--muted` | `#5c5c5c` | Metadados, legendas e descrições |
| `--night` | `#161616` | Seção de destaque escuro, herói editorial, players e Lightbox |
| `--sand` | `#f3ead0` | Chips de fase, avisos e contrastes suaves quentes |
| `--line` | `#e6e2dc` | Divisores editoriais sutis |

## Tipografia

- **Principal**: `Manrope` (`400`, `500`, `600`, `700`, `800`) via `next/font/google`, aplicada em caixa de frase (sentence case) com tracking contido (`-0.035em` a `-0.04em`) em títulos e `font-variant-numeric: tabular-nums` em preços, contagens e tabelas.
- **Acento editorial**: `Georgia, "Times New Roman", serif` em itálico no subtítulo geográfico do destaque escuro.

## Estrutura e Acessibilidade

- **Rotas**: `/` e `/litoral`, com navegação SPA por hash (`#busca`, `#destaque`, `#contato`, `#p-<slug>`) e restauração da posição de rolagem ao retornar do detalhe.
- **Cabeçalho e Marca**: `.brand-emblem` reunindo o símbolo concêntrico vetorial (`#f30716`), a wordmark oficial (`public/brand/jairo-rocha-logo.webp`) e o marcador comemorativo de 40 anos, acompanhados de navegação principal e menu mobile acessível (`Escape`).
- **Superfície de Busca**: Painel sobreposto ao herói editorial com alternadores acessíveis (`aria-pressed`) para **Beira-mar** e **Produtos Axis**, além de busca textual e filtros por região, fase, quartos e valor.
- **Detalhe Sticky & Lightbox**: Coluna lateral sticky (`.contact-card`) com referência de valor, WhatsApp e abertura de books; Lightbox modal com armadilha de foco (`Tab` / `Shift+Tab`), navegação por teclado (`ArrowLeft` / `ArrowRight`) e fechamento via `Escape` ou clique no backdrop.
