# 0008 — Liquid Glass: refração SVG apenas no Chromium

- **Status:** aceita
- **Data:** 2026-12

## Contexto

Refração real exige `backdrop-filter: url(#filtro)`, suportado só no Chromium. Em outros motores a declaração inteira (incluindo o blur) é descartada.

## Decisão

O provider detecta o Chromium (`userAgentData`) e ativa `data-cx-liquid="refract"`; só então o material usa o filtro SVG (mapa de deslocamento com centro neutro). Nos demais navegadores, o Liquid Glass usa a versão CSS (bordas lenticulares, brilho, pouco desfoque).

## Consequências

Melhor efeito onde possível, sem quebrar o vidro nos demais. A força da refração por instância cria um filtro próprio.
