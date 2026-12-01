# 0006 — Entry 3D isolado e carregado sob demanda

- **Status:** aceita
- **Data:** 2026-12

## Contexto

three.js + R3F + drei somam ~240 kB gzip; não podem entrar no bundle de quem só usa componentes DOM.

## Decisão

`clexxus-3d-ui/three` é um entry separado. `ClexxusCanvas` não importa three.js: a implementação (`CanvasImpl`) é `React.lazy` e só monta perto da viewport. Render sob demanda por padrão, pausa fora da tela, qualidade por dispositivo, DPR adaptativo, pôster CSS como carregamento e fallback.

## Consequências

Medido: com a cena abaixo da dobra, só o chunk principal é baixado até o scroll. Consumidores devem carregar suas cenas com `React.lazy`.
