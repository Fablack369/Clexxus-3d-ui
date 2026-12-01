# Arquitetura — Clexxus 3D UI

Biblioteca de componentes visuais para React (Glassmorphism, Liquid Glass, Neumorphism e 3D)
guiada por um design system centralizado. Este documento descreve **como o projeto está
organizado, por que, e como estendê-lo**. As decisões estão registradas em [`adr/`](adr/).

---

## 1. Visão geral

```
┌──────────────────────────── monorepo pnpm ────────────────────────────┐
│                                                                        │
│  packages/clexxus-ui   (npm: clexxus-3d-ui)                            │
│  ├─ tokens  ──► themes ──► CSS gerado (--cx-*) ──► materiais CSS       │
│  │                 │                                   │               │
│  │                 └──► objeto do tema (JS) ──► 3D / GSAP / seu app     │
│  ├─ components (DOM, CSS-first)      ← GlassButton, GlassSwitch        │
│  ├─ three      (entry separado, sob demanda) ← ClexxusCanvas, ...      │
│  ├─ meta       (metadados → playground/docs)                           │
│  └─ Storybook  (documentação técnica)                                  │
│                                                                        │
│  apps/playground  — consome o pacote pelo nome, como um projeto real   │
│  tests/consumer   — fixture fora do workspace: valida o tarball        │
└────────────────────────────────────────────────────────────────────────┘
```

**Princípios**

1. **CSS primeiro.** WebGL só onde o 3D agrega; vidro, sombras e micro-interações em CSS.
2. **Uma fonte de verdade.** Tokens em TypeScript geram CSS, Tailwind e valores para JS/3D.
3. **Pague só pelo que usa.** Subpaths por componente, `preserveModules`, three.js sob demanda.
4. **Acessível por padrão.** Elementos nativos, foco visível, contraste AA, movimento reduzido.
5. **Verificável.** Testes, axe, checagem de exports e um consumidor real no CI.

---

## 2. Estrutura de pastas

```
packages/clexxus-ui/
├─ src/
│  ├─ tokens/        escalas primitivas: cores, raio, borda, desfoque, transparência,
│  │                 reflexo, elevação, profundidade, movimento, luz, tipografia
│  ├─ themes/        ClexxusTheme (dark/light), createTheme, themeToCssVars,
│  │                 ClexxusThemeProvider, useClexxusTheme
│  ├─ materials/     materiais de superfície (glass/liquid/neumorphic/solid),
│  │                 materialVars, lightVars, presets físicos 3D, filtro SVG de refração
│  ├─ animations/    withSpeed (molas), motionTransitions, useMotionPreferences
│  ├─ hooks/         mídia, estado controlável, WebGL, nível do dispositivo, viewport
│  ├─ utils/         cn (tailwind-merge com prefixo), deepMerge, probeWebGL, deviceTier
│  ├─ components/    um diretório por componente:
│  │                 Nome.tsx · Nome.css · Nome.meta.ts · Nome.stories.tsx · Nome.test.tsx · index.ts
│  ├─ three/         ClexxusCanvas (+ CanvasImpl lazy), qualidade, luzes, ambiente,
│  │                 ClexxusMaterial, GlassShape, useTween3D
│  ├─ meta/          tipos e registro dos metadados de componentes
│  ├─ styles/        index.css (entrada), base.css, materials.css, generated/*
│  └─ docs/          páginas do Storybook (não publicadas)
├─ scripts/          build-tokens, check-exports, fix-dts-extensions
└─ .storybook/       configuração, tema da marca, palco
apps/playground/     galeria, páginas de componente, tokens, laboratório
tests/consumer/      projeto consumidor usado por `pnpm verify:package`
docs/                ARCHITECTURE, TOKENS, CONTRIBUTING-COMPONENTS, adr/
```

---

## 3. Design tokens e temas

Detalhes completos em [`TOKENS.md`](TOKENS.md).

```
src/tokens/*.ts ─┐
                 ├─► scripts/tokens-css.ts ─► styles/generated/tokens.css        (variáveis + @theme)
src/themes/*.ts ─┘                          └► styles/generated/tailwind-theme.css (clexxus-3d-ui/theme.css)
```

| Camada     | Exemplo                                      | Varia com o tema |
| ---------- | -------------------------------------------- | ---------------- |
| Primitivos | `--cx-radius-lg`, `--cx-ease-out`            | não              |
| Semânticos | `--cx-accent`, `--cx-fg-muted`, `--cx-shade` | sim              |
| Materiais  | `--cx-glass-blur`, `--cx-neu-distance`       | sim              |
| Superfície | `--cx-surface-bg`, `--cx-surface-shadow`     | por elemento     |

- **Temas embutidos** (`dark`, `light`) vivem no CSS gerado, sob `[data-cx-theme]`.
- **Temas customizados** (`createTheme`) são aplicados pelo provider como variáveis inline.
- **Valores derivados** (`--cx-elevation-*`, `--cx-light-x/y`) são redeclarados em cada escopo
  de tema para recalcular corretamente em temas aninhados.
- Um teste garante que o CSS gerado está sincronizado com os tokens.

### Provider

`ClexxusThemeProvider` resolve o tema (`dark | light | system | objeto`), aplica
`data-cx-theme`, define `--cx-motion-scale` (velocidade global; 0 com movimento reduzido),
configura o `MotionConfig` e ativa a refração do Liquid Glass onde suportada.
`scope="local"` usa um wrapper `display: contents` (temas aninhados); `scope="document"` aplica no `<html>`.
Componentes funcionam sem provider (tema dark + preferências do sistema).

---

## 4. Sistema de materiais

Todos os materiais implementam o mesmo **contrato de superfície**:

```html
<div class="cx-surface cx-pressable" data-cx-material="glass | liquid | neumorphic | solid"></div>
```

- `[data-cx-material]` define `--cx-surface-{bg,fg,border,backdrop,highlight,shadow,shadow-pressed,press-offset}`
  a partir dos parâmetros do tema (`--cx-glass-*`, `--cx-liquid-*`, `--cx-neu-*`, `--cx-solid-*`).
- `.cx-surface` aplica o contrato; `.cx-pressable` adiciona o estado pressionado.
- Sombras normal/pressionada têm **a mesma estrutura de camadas** → transição interpolável
  (inclusive neumorphism outset → inset).
- **Luz única:** `--cx-light-angle` orienta brilhos especulares, sombras neumórficas e o key light 3D.
  `lightVars(ângulo)` muda a luz localmente.
- **Variações por instância:** `materialVars(kind, params)` → variáveis inline; todos os
  componentes aceitam `materialOverrides`.
- **Liquid Glass:** refração real com filtro SVG em `backdrop-filter` **apenas no Chromium**
  (detectado pelo provider); demais navegadores usam o vidro CSS ([ADR 0008](adr/0008-liquid-glass-refracao-svg.md)).
- **Fallbacks:** sem `backdrop-filter`, `prefers-reduced-transparency`, `forced-colors`.

Os presets físicos (`physicalMaterialPresets`) espelham os quatro materiais para o 3D.

---

## 5. Componentes DOM

Padrão de cada componente (ver [`CONTRIBUTING-COMPONENTS.md`](CONTRIBUTING-COMPONENTS.md)):

- Elemento nativo (`<button>`, `role="switch"`), `ref` como prop (React 19), props nativas repassadas.
- Estilos em CSS próprio com atributos `data-*` (`data-size`, `data-tone`, `data-state`…), na camada
  `@layer components` — utilities `cx:` ou do Tailwind do consumidor sobrescrevem.
- Estado controlado/não controlado via `useControllableState`.
- Micro-interações **100% CSS**: molas físicas convertidas em `linear()` a partir dos tokens
  (`--cx-spring-*`, `--cx-spring-*-duration`), escaladas pela velocidade global e anuladas com
  movimento reduzido ([ADR 0012](adr/0012-molas-css-linear.md)). Nenhuma biblioteca de animação.
- Durações CSS sempre `calc(var(--cx-duration-*) * var(--cx-motion-scale, 1))`.

---

## 6. Pipeline 3D (`clexxus-3d-ui/three`)

```
ClexxusCanvas (sem three.js)
 ├─ useWebGLSupport / useDeviceTier / useInViewport / usePageVisible
 ├─ pôster CSS (carregamento e fallback)
 └─ React.lazy ─► CanvasImpl (R3F Canvas)
                   ├─ CanvasQualityContext (low | medium | high)
                   ├─ PerformanceMonitor → DPR adaptativo (quando animando)
                   ├─ ClexxusLights / ClexxusEnvironment (do tema, sem HDRI)
                   └─ cena do usuário (GlassShape, ClexxusMaterial, useTween3D…)
```

| Situação                                         | Comportamento                               |
| ------------------------------------------------ | ------------------------------------------- |
| Longe da viewport (`mount="visible"`)            | não baixa three.js; mostra o pôster         |
| Fora da tela / aba oculta                        | `frameloop="never"`                         |
| Padrão                                           | `frameloop="demand"` (renderiza ao mudar)   |
| `animate`                                        | `frameloop="always"` + DPR adaptativo       |
| Movimento reduzido                               | quadro estático ou pôster (`reducedMotion`) |
| Sem WebGL / contexto perdido / `enabled={false}` | pôster CSS ou `fallback`                    |

**Qualidade por dispositivo** (`QUALITY_PRESETS`): DPR, antialias, técnica de transmissão
(transparência simples → `MeshPhysicalMaterial` → `MeshTransmissionMaterial`), resolução do
ambiente e densidade de geometria. A aparência do vidro é mantida consistente entre os níveis.

**GSAP** anima objetos 3D via `useTween3D` (tokens de duração/curva, `invalidate()` automático).
A UI DOM anima só com CSS (molas `linear()`). Ambos leem as mesmas curvas e durações dos tokens.

---

## 7. Desempenho

| Técnica                                       | Onde                                   |
| --------------------------------------------- | -------------------------------------- |
| Subpaths + `preserveModules` + `sideEffects`  | tree-shaking real por componente       |
| three.js/R3F em chunk separado e `lazy`       | `ClexxusCanvas`                        |
| Montagem só perto da viewport                 | `useInViewport` (200px)                |
| Render sob demanda, pausa fora da tela        | `frameloop`                            |
| DPR adaptativo e qualidade por dispositivo    | `PerformanceMonitor`, `useDeviceTier`  |
| Ambiente procedural renderizado uma vez       | `ClexxusEnvironment` (`frames={1}`)    |
| Molas em CSS `linear()` (sem lib de animação) | componentes DOM                        |
| CSS no lugar de JS                            | vidro, sombras, hover, brilho, spinner |

Medido no consumidor de teste (Vite, produção): importar só o `GlassButton` não inclui switch,
canvas, three.js nem provider, e custa **~1,8 kB gzip de JS** sobre o React (botão + switch: ~2,6 kB),
mais o CSS compartilhado da biblioteca (~6,8 kB gzip). Antes da troca do Motion por molas CSS o
botão custava ~42 kB ([ADR 0012](adr/0012-molas-css-linear.md)). `pnpm verify:package` falha se o
entry "só botão" (React incluso) passar de 75 kB gzip.

---

## 8. Acessibilidade

- Elementos nativos e papéis ARIA corretos; `aria-busy`/`aria-disabled` em loading.
- Foco visível (`--cx-focus`, ≥ 3:1); contraste AA dos tokens nos dois temas.
- Avisos em desenvolvimento para controles sem nome acessível.
- `prefers-reduced-motion` → `--cx-motion-scale: 0`, molas instantâneas, 3D estático.
- `prefers-reduced-transparency` e `forced-colors` tratados no CSS.
- axe sem violações nas stories e em todas as páginas do playground (dark e light).

---

## 9. Build e distribuição

- **Vite Library Mode**, ESM-only, `preserveModules`; entries **derivados de `package.json#exports`**.
- `peerDependencies`: `react`, `react-dom` (obrigatórias); `three`, `@react-three/*`,
  `gsap` (opcionais — só para `/three`). Nenhuma biblioteca de animação para a UI DOM.
- CSS compilado pela CLI do Tailwind (`dist/styles.css`), sem preflight, utilities `cx:`.
- `.d.ts` via `vite-plugin-dts` + pós-processamento que adiciona extensões `.js`
  (compatível com `moduleResolution` `bundler` e `node16/nodenext`).
- Condição de export `clexxus-source` permite ao playground usar o código-fonte com HMR.

```
pnpm build = clean → tokens → vite build → fix-dts-extensions → tailwind css → check-exports
```

| Subpath                      | Conteúdo                                     |
| ---------------------------- | -------------------------------------------- |
| `clexxus-3d-ui`              | componentes, temas, materiais, hooks, utils  |
| `clexxus-3d-ui/glass-button` | `GlassButton`                                |
| `clexxus-3d-ui/glass-switch` | `GlassSwitch`                                |
| `clexxus-3d-ui/three`        | `ClexxusCanvas`, `GlassShape`, materiais 3D… |
| `clexxus-3d-ui/tokens`       | tokens puros (sem React)                     |
| `clexxus-3d-ui/meta`         | metadados de componentes                     |
| `clexxus-3d-ui/styles.css`   | CSS da biblioteca                            |
| `clexxus-3d-ui/theme.css`    | integração com o Tailwind do consumidor      |

---

## 10. Qualidade

| Verificação                          | Comando                              |
| ------------------------------------ | ------------------------------------ |
| Lint (ESLint + React Compiler rules) | `pnpm lint`                          |
| Formatação                           | `pnpm format:check`                  |
| Tipos                                | `pnpm typecheck`                     |
| Testes unitários (Vitest + RTL)      | `pnpm test`                          |
| Builds (lib, playground, Storybook)  | `pnpm build`, `pnpm build-storybook` |
| Pacote como consumidor real          | `pnpm verify:package`                |
| Tudo                                 | `pnpm verify`                        |

O CI (`.github/workflows/ci.yml`) executa qualidade, builds e a verificação do pacote.
