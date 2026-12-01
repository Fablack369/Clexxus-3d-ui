# 0009 — Distribuição ESM-only com subpaths

- **Status:** aceita
- **Data:** 2026-12

## Contexto

Projetos devem importar componentes individualmente, com tipos corretos em qualquer configuração moderna de TypeScript.

## Decisão

Vite Library Mode, ESM-only, `preserveModules`, `sideEffects` só para CSS. Entries derivados de `package.json#exports` (fonte única). `.d.ts` pós-processados com extensões `.js` (compatíveis com `bundler` e `node16/nodenext`). `check:exports` falha se algum export apontar para arquivo inexistente. Peers obrigatórios: react, react-dom, motion; opcionais: three, R3F, drei, gsap.

## Consequências

Validado por publint, Are The Types Wrong e um consumidor real com `skipLibCheck: false`. CommonJS (`require`) não é suportado — apenas `import`/`import()`.
