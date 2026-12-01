# 0007 — Materiais via contrato `--cx-surface-*`

- **Status:** aceita
- **Data:** 2026-12

## Contexto

Quatro materiais × N componentes × variações tornariam o CSS combinatório.

## Decisão

Cada material (`[data-cx-material]`) produz o mesmo conjunto de variáveis `--cx-surface-*`; `.cx-surface` as aplica. Parâmetros vêm do tema e podem ser sobrescritos por instância (`materialVars`). Sombras normal/pressionada têm a mesma estrutura para interpolar. Uma única direção de luz orienta brilhos e sombras (`lightVars`).

## Consequências

Novos componentes herdam os quatro materiais sem CSS novo; consumidores podem usar `.cx-surface` diretamente.
