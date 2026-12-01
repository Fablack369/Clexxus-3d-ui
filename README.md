# Clexxus 3D UI

Biblioteca pessoal de componentes visuais para React — **Glassmorphism**, **Liquid Glass**,
**Neumorphism** e **componentes 3D** (Three.js / React Three Fiber) — guiada por um design
system centralizado.

> Status: **primeira entrega concluída** (v0.1.0). [![CI](https://github.com/Fablack369/Clexxus-3d-ui/actions/workflows/ci.yml/badge.svg)](https://github.com/Fablack369/Clexxus-3d-ui/actions/workflows/ci.yml)

**Ao vivo:** [playground](https://fablack369.github.io/Clexxus-3d-ui/) ·
[Storybook](https://fablack369.github.io/Clexxus-3d-ui/storybook/) — publicados pelo GitHub Pages a cada push na `main`.

## Estrutura

```
packages/clexxus-ui   → a biblioteca publicável (npm: clexxus-3d-ui) + Storybook
apps/playground       → app de demonstração que consome a biblioteca como um projeto real
tests/consumer        → projeto consumidor que valida o tarball publicado
docs/                 → arquitetura, tokens, guia de componentes e ADRs
```

## Requisitos

- Node.js ≥ 20.19 (recomendado 22)
- pnpm 10 (`corepack enable`)

## Scripts (raiz)

| Comando                | O que faz                                                         |
| ---------------------- | ----------------------------------------------------------------- |
| `pnpm install`         | instala o workspace                                               |
| `pnpm dev`             | playground em modo dev (usa o código-fonte da lib, com HMR)       |
| `pnpm storybook`       | Storybook em http://localhost:6006                                |
| `pnpm build:lib`       | build da biblioteca (`packages/clexxus-ui/dist`)                  |
| `pnpm build`           | build da biblioteca + playground                                  |
| `pnpm test`            | testes (Vitest + Testing Library)                                 |
| `pnpm typecheck`       | checagem de tipos de todos os pacotes                             |
| `pnpm lint` / `format` | ESLint / Prettier                                                 |
| `pnpm verify`          | lint + formato + tipos + testes + todos os builds                 |
| `pnpm verify:package`  | empacota e testa o tarball num projeto consumidor real            |
| `pnpm build:pages`     | monta o site do GitHub Pages em `_site/` (playground + Storybook) |

Para validar o playground contra o pacote **compilado** (como um consumidor externo):
`pnpm build:lib && pnpm --filter playground build:dist`.

## Uso em outro projeto

```bash
pnpm add clexxus-3d-ui
# apenas para componentes 3D:
pnpm add three @react-three/fiber @react-three/drei gsap
```

```tsx
import 'clexxus-3d-ui/styles.css';
import { ClexxusThemeProvider } from 'clexxus-3d-ui';

<ClexxusThemeProvider defaultTheme="system" scope="document">
  <App />
</ClexxusThemeProvider>;
```

Componentes podem ser importados individualmente:

```tsx
import { GlassButton } from 'clexxus-3d-ui/glass-button';
import { GlassSwitch } from 'clexxus-3d-ui/glass-switch';

<GlassButton material="liquid" tone="accent" shape="pill">
  Continuar
</GlassButton>;
<GlassSwitch label="Wi-Fi" defaultChecked />;
```

3D (entry separado — three.js só é baixado quando o canvas aparece):

```tsx
import { lazy } from 'react';
import { ClexxusCanvas } from 'clexxus-3d-ui/three';

const Scene = lazy(() => import('./Scene')); // usa GlassShape, ClexxusMaterial, useTween3D…

<ClexxusCanvas label="Formas de vidro" animate>
  <Scene />
</ClexxusCanvas>;
```

## Documentação

- [Arquitetura](docs/ARCHITECTURE.md) — camadas, materiais, pipeline 3D, desempenho, distribuição
- [Design tokens](docs/TOKENS.md)
- [Como criar um componente](docs/CONTRIBUTING-COMPONENTS.md)
- [Decisões de arquitetura (ADRs)](docs/adr/README.md)
- [README do pacote (npm)](packages/clexxus-ui/README.md)

## Roadmap — primeira entrega

1. ✅ Estrutura, dependências, TypeScript, lint, testes, Storybook base, shell do playground
2. ✅ Design tokens, temas (dark/light/custom), materiais (Glass, Liquid, Neumorphic, Solid) e ThemeProvider
3. ✅ GlassButton (4 materiais, tons, tamanhos, formas, ícones, loading, refração Liquid Glass)
4. ✅ GlassSwitch (4 materiais, controlado/não controlado, label/descrição, ícones, formulários)
5. ✅ Infraestrutura 3D (ClexxusCanvas sob demanda, qualidade por dispositivo, fallback CSS, luzes/ambiente/materiais do tema, GlassShape, useTween3D)
6. ✅ Playground (menu por categorias, galeria, página por componente com controles gerados dos metadados, demos, código gerado, props, acessibilidade, tokens e laboratório de materiais)
7. ✅ Pacote validado (publint, Are The Types Wrong, consumidor real com tree-shaking), CI, arquitetura e ADRs
