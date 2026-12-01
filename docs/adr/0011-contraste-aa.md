# 0011 — Contraste WCAG AA nos tokens

- **Status:** aceita
- **Data:** 2026-12

## Contexto

A auditoria do playground (axe) revelou tokens do tema light abaixo de 4,5:1 (accent com texto branco, success, warning, danger, fgSubtle) e anel de foco abaixo de 3:1.

## Decisão

Tokens ajustados: light `accent`/`focus` `#1666cf`, `success` emerald 700, `warning` amber 800, `danger` rose 700, `fgSubtle` `#5f6a80`; dark `fgSubtle` `#808ba1`. Novos tokens de texto devem ter ≥ 4,5:1 e indicadores ≥ 3:1.

## Consequências

Botões sólidos e textos de destaque no tema light ficaram um pouco mais escuros; axe sem violações em todas as páginas e stories.
