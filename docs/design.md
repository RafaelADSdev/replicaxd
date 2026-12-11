# Sistema Visual — Portfólio Litoral (Réplica 1:1)

## Paleta Base (Stüpp por Nogueira)

| Token | Valor | Uso |
|---|---|---|
| `--navy` | `#0A1128` | Fundos institucionais (destaque, faixa de valor, rodapé), títulos e botões escuros |
| `--dark` | `#1A1A1A` | Texto principal |
| `--hero` | `#14202B` | Fundo base dos heróis fotográficos |
| `--sea` | `#7FD1D9` | Eyebrows sobre fundo escuro, CTAs primários, números de destaque |
| `--teal` | `#2c8f9a` | Tags de tipologia, foco de formulário, marcadores de lista e região nos cards |
| `--line` | `rgba(255,255,255,.12)` | Divisores em superfícies escuras |

## Variante Temática Axis (`#prod.axis`, `.card.axis`, `.destaque.axis`)

| Token / Propriedade | Valor | Uso |
|---|---|---|
| `--navy` | `#561270` | Faixas escuras do produto Axis e destaque |
| `--sea` | `#EFE6F5` | Eyebrows claros e fundos de diferenciais `.pv-tipos` |
| `--teal` | `#741A94` | Badges `Axis`, CTAs e acentos |
| Fundo alternado | `#F4F1F7` | Seção `.pv-sec.g` em páginas Axis |

## Tipografia

- **Base (Stüpp)**: `Montserrat` (`100`, `200`, `300`, `400`, `500`, `600`, `700`), títulos com `font-weight: 200`, `text-transform: uppercase` e tracking amplo (`.08em` a `.14em`).
- **Produto Axis**: `Poppins` (`400`, `500`, `600`, `700`) nos títulos e corpo de `#prod.axis`, com `Montserrat` `600` mantida em eyebrows, badges e botões.

## Estrutura e Acessibilidade

- **Rotas**: `/` e `/litoral`, com navegação SPA por hash (`#busca`, `#p-<slug>`) e restauração da posição de rolagem ao retornar do detalhe.
- **Lightbox modal**: foco inicial no botão fechar, armadilha de foco (`Tab` / `Shift+Tab`), navegação por setas (`ArrowLeft` / `ArrowRight`) e fechamento por `Escape` ou clique no backdrop.
- **Responsividade**: grid de filtros adaptável (7 colunas desktop → 2 colunas ≤1000px → 1 coluna ≤560px), grade de resultados (3 → 2 → 1 colunas) e layouts de galeria `.pv-gal.n1` a `.n5`.
