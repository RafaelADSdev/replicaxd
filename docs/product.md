# Portfólio Litoral — Stüpp por Nogueira

Réplica local 1:1 do catálogo **Portfólio Litoral** (`diy.hubon.tech/litoral`), desenvolvido para consulta de corretores da operação **Stüpp por Nogueira** e **Nogueira Venda de Imóveis**, incluindo empreendimentos com coordenação comercial **Axis Inteligência Imobiliária**.

## Público e Propósito

- **Público-alvo**: Corretores imobiliários da operação comercial no litoral de Pernambuco e Alagoas.
- **Objetivo**: Pesquisar empreendimentos por nome, construtora, praia, região, fase de obra, número de quartos, faixa de valor, proximidade do mar (`Beira-mar`) e selo `Axis`, inspecionar galeria de fotos, plantas, mapas, vídeos, especificações técnicas, links de books no Google Drive e iniciar atendimento com a coordenação comercial via WhatsApp.

## Escopo do Catálogo Espelhado

- **59 registros** no catálogo bruto (`lib/litoral/produtos.json`), dos quais **57 empreendimentos visíveis** (e 2 marcados com `hidden: true` preservados conforme a origem).
- **7 regiões (polos)**: Tamandaré / Carneiros (`TC`), Muro Alto (`MA`), Porto de Galinhas (`PG`), Cupe (`CU`), Alagoas (`AL`), Recife (`RE`) e Outras praias de PE (`OP`).
- **Mídias locais espelhadas**:
  - Fotos de fachada e lazer dos empreendimentos (`public/litoral/assets/<slug>/`)
  - Plantas baixas e mapas de localização/implantação
  - Vídeos MP4 e posters do destaque Antunes (`public/litoral/videos/`)
  - Identidade visual Stüpp, Nogueira e Axis (`public/brand/` e `public/favicon.png`)
- **Books**: 40 links diretos de Google Drive (`f:<id>` para arquivos e `d:<id>` para pastas) distribuídos em 39 empreendimentos.
