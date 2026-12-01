# 0004 — Tailwind v4 com prefixo `cx:` e sem preflight

- **Status:** aceita
- **Data:** 2026-12

## Contexto

A biblioteca usa Tailwind internamente, mas não pode interferir no CSS (ou no Tailwind) do projeto consumidor.

## Decisão

CSS compilado e publicado em `styles.css`, **sem preflight**, com utilities prefixadas (`cx:flex`) e variáveis `--cx-*`. Integração opcional com o Tailwind do consumidor via `clexxus-3d-ui/theme.css` (`bg-cx-accent`, `rounded-cx-lg`…). Estilos de componente em `@layer components`.

## Consequências

Nenhum reset global; sem colisão de classes; utilities do consumidor sobrescrevem componentes.
