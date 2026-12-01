# 0005 — Motion para UI, GSAP para 3D

- **Status:** substituída por [0012](0012-molas-css-linear.md) na parte de UI DOM (GSAP para 3D permanece)
- **Data:** 2026-12

## Contexto

Duas bibliotecas de animação foram solicitadas; sem papéis claros elas se sobrepõem.

## Decisão

**Motion** (`LazyMotion` + `domAnimation`) para micro-interações DOM (molas, gestos). **GSAP** para timelines e objetos 3D (`useTween3D`). Ambas leem as mesmas curvas e durações dos tokens; molas são reescaladas pela velocidade global preservando o amortecimento (`withSpeed`).

## Consequências

Comportamento consistente e respeito a `speed`/movimento reduzido nas duas. Custo medido do Motion: ~42 kB gzip no primeiro componente que o usa (compartilhado). Alternativa futura avaliada: molas via CSS `linear()` para tornar o Motion opcional.
