# 0010 — Metadados de componentes alimentam o playground

- **Status:** aceita
- **Data:** 2026-12

## Contexto

Controles, documentação e exemplos do playground tenderiam a divergir dos componentes se escritos à mão.

## Decisão

Cada componente tem um `*.meta.ts` (`ComponentMeta`: props com controles, exemplos, notas de acessibilidade), publicado em `clexxus-3d-ui/meta`. O playground gera menu, galeria, painel de propriedades, código JSX e tabela de props a partir dele. O Storybook mantém o autodocs próprio.

## Consequências

Adicionar um componente ao playground é registrar metadados + previews. O entry `meta` não pesa para quem não o importa.
