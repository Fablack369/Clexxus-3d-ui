# 0003 — Tokens em TypeScript como fonte única

- **Status:** aceita
- **Data:** 2026-12

## Contexto

CSS, Tailwind, Motion, GSAP e three.js precisam dos mesmos valores (cores, curvas, luz). Duplicá-los gera divergência.

## Decisão

Tokens e temas são definidos em TypeScript. Um gerador produz o CSS (`tokens.css`, `tailwind-theme.css`); o mesmo objeto alimenta JS e 3D. Os arquivos gerados são versionados e um teste falha se estiverem dessincronizados. Cores em hex (o three.js não interpreta `oklch`).

## Consequências

Mudar um token atualiza CSS, Tailwind e 3D de uma vez. Exige rodar `pnpm tokens` após editar (o build já faz isso).
