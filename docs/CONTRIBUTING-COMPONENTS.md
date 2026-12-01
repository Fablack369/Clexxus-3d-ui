# Como criar um novo componente

Receita para adicionar um componente (ex.: `GlassCard`) mantendo o padrão da biblioteca.

## 0. Decida: CSS ou WebGL?

Use **CSS** sempre que o resultado for equivalente (vidro, sombras, hover, transições, profundidade
com `transform`). Use **WebGL** (entry `three`) apenas para geometria real, refração entre objetos 3D,
iluminação física ou cenas. Na dúvida, CSS ([ADR 0002](adr/0002-css-first.md)).

## 1. Arquivos

```
packages/clexxus-ui/src/components/GlassCard/
├─ GlassCard.tsx         componente
├─ GlassCard.css         estilos (data-attributes + tokens)
├─ GlassCard.meta.ts     metadados (playground/docs)
├─ GlassCard.stories.tsx stories
├─ GlassCard.test.tsx    testes
└─ index.ts              exports públicos
```

## 2. Componente

- Elemento nativo adequado; repasse props nativas (`...rest`) e aceite `ref` como prop.
- Aceite `material` + `materialOverrides` e aplique o contrato de superfície:
  `className="cx-surface …" data-cx-material={material} style={materialVars(material, overrides)}`.
- Variantes como `data-*` (`data-size`, `data-tone`), não como classes geradas em JS.
- Estado de formulário: `useControllableState` (controlado + não controlado).
- Animações: **CSS** com as molas dos tokens — `transition: <prop> calc(var(--cx-spring-snappy-duration) *
var(--cx-motion-scale, 1)) var(--cx-spring-snappy)`. Para escala ao pressionar, use `.cx-pressable` +
  `--cx-press-scale`. Nada de biblioteca de animação em componentes DOM ([ADR 0012](adr/0012-molas-css-linear.md)).
- Avise em desenvolvimento quando faltar nome acessível.

## 3. CSS

- Dentro de `@layer components { … }`, classe raiz `cx-<nome>`.
- Somente tokens: `var(--cx-…)`. Nunca a paleta primitiva diretamente.
- Durações: `calc(var(--cx-duration-base) * var(--cx-motion-scale, 1))`.
- Foco: `outline: 2px solid var(--cx-focus); outline-offset: 2px` em `:focus-visible`.
- Trate `forced-colors` quando houver cores de estado.
- Importe em `src/styles/index.css`.

## 4. Exports

1. `src/components/GlassCard/index.ts` → exporte componente e tipos.
2. `src/components/index.ts` → `export * from './GlassCard';`
3. `package.json#exports` → adicione o subpath (o entry do Vite é derivado daqui):

```json
"./glass-card": {
  "clexxus-source": "./src/components/GlassCard/index.ts",
  "types": "./dist/components/GlassCard/index.d.ts",
  "import": "./dist/components/GlassCard/index.js"
}
```

## 5. Metadados e playground

1. `GlassCard.meta.ts` com `ComponentMeta` (props com `control`, exemplos, acessibilidade).
2. Registre em `src/meta/index.ts` (`componentRegistry`).
3. No playground, adicione a entrada em `apps/playground/src/previews/registry.tsx`
   (`render`, `demos`, `thumbnail`). Menu, galeria, controles e documentação são gerados.

## 6. Stories e testes

- Stories: `Playground` (controles), materiais × tons, tamanhos, estados.
- Testes: papel/nome acessível, interação (mouse e teclado), estados, `materialOverrides`, `ref`,
  aviso de acessibilidade.

## 7. Checklist final

- [ ] `pnpm verify` passa (lint, formato, tipos, testes, builds)
- [ ] `pnpm verify:package` passa (tarball em consumidor real + tree-shaking)
- [ ] axe sem violações nas stories (dark e light)
- [ ] Testado com teclado, movimento reduzido e no mobile
- [ ] Contraste AA de textos e ≥ 3:1 de bordas/estados
