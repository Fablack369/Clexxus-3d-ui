# 0001 — Monorepo pnpm com biblioteca e playground separados

- **Status:** aceita
- **Data:** 2026-12

## Contexto

A biblioteca precisa ser publicada de forma independente e, ao mesmo tempo, ter um ambiente de demonstração que reflita o uso real.

## Decisão

Workspace pnpm com `packages/clexxus-ui` (publicável) e `apps/playground`. O playground importa a biblioteca **pelo nome do pacote**. Uma condição de export própria (`clexxus-source`) aponta para o código-fonte em desenvolvimento (HMR); `build:dist` usa o pacote compilado.

## Consequências

Exports quebrados aparecem no playground antes de chegar aos projetos. Há uma fixture de consumidor fora do workspace (`tests/consumer`) para validar o tarball. Custo: um pouco mais de configuração (workspace, condição de export).
