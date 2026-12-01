# Clexxus 3D UI

Componentes React com **Glassmorphism**, **Liquid Glass**, **Neumorphism** e **3D**, guiados por um
design system centralizado. CSS primeiro, WebGL só onde agrega.

```bash
pnpm add clexxus-3d-ui
# opcional — apenas para clexxus-3d-ui/three:
pnpm add three @react-three/fiber @react-three/drei gsap
```

Requer React 19. Pacote **ESM-only** (use `import`). Nenhuma biblioteca de animação é necessária:
as micro-interações (incluindo as molas) são CSS puro.

## Configuração

```tsx
import 'clexxus-3d-ui/styles.css';
import { ClexxusThemeProvider } from 'clexxus-3d-ui';

<ClexxusThemeProvider defaultTheme="system" scope="document">
  <App />
</ClexxusThemeProvider>;
```

O provider é opcional (sem ele: tema dark e preferências do sistema). Props: `theme`/`defaultTheme`
(`'dark' | 'light' | 'system' | createTheme(...)`), `speed`, `reducedMotion`, `scope`, `liquidRefraction`.

## Componentes

```tsx
import { GlassButton } from 'clexxus-3d-ui/glass-button';
import { GlassSwitch } from 'clexxus-3d-ui/glass-switch';

<GlassButton material="liquid" tone="accent" shape="pill">Continuar</GlassButton>
<GlassButton material="solid" loading loadingText="Salvando…">Salvar</GlassButton>
<GlassSwitch label="Wi-Fi" description="Conectado" defaultChecked />
```

Materiais: `glass`, `liquid`, `neumorphic`, `solid`. Variações por instância:

```tsx
<GlassButton materialOverrides={{ blur: 32, tint: '#7dd3fc' }}>Vidro fosco</GlassButton>
```

Ou em qualquer elemento:

```tsx
import { materialVars, lightVars } from 'clexxus-3d-ui';

<div
  className="cx-surface"
  data-cx-material="glass"
  style={{ ...materialVars('glass', { blur: 24 }), ...lightVars(45) }}
/>;
```

## 3D

```tsx
import { lazy } from 'react';
import { ClexxusCanvas } from 'clexxus-3d-ui/three';

const Scene = lazy(() => import('./Scene')); // mantém three.js fora do bundle inicial

<ClexxusCanvas label="Formas de vidro" animate>
  <Scene />
</ClexxusCanvas>;
```

```tsx
// Scene.tsx
import { ClexxusMaterial, GlassShape, useTween3D } from 'clexxus-3d-ui/three';

export default function Scene() {
  const tween = useTween3D();
  return (
    <>
      <GlassShape
        shape="knot"
        material="glass"
        float
        onClick={(e) => tween(e.eventObject.rotation, { y: '+=3.14' })}
      />
      <mesh position={[2, 0, 0]}>
        <boxGeometry />
        <ClexxusMaterial kind="solid" />
      </mesh>
    </>
  );
}
```

`ClexxusCanvas` carrega o R3F sob demanda, renderiza só quando necessário, pausa fora da tela,
escolhe a qualidade pelo dispositivo e mostra um pôster CSS sem WebGL.

## Tokens e Tailwind

```ts
import { tokens, spring, gsapEase } from 'clexxus-3d-ui/tokens';
```

```css
/* Tailwind v4 do seu projeto (opcional) */
@import 'tailwindcss';
@import 'clexxus-3d-ui/theme.css'; /* bg-cx-accent, rounded-cx-lg, shadow-cx-3, ease-cx-out… */
```

## Entradas

| Import                       | Conteúdo                                                        |
| ---------------------------- | --------------------------------------------------------------- |
| `clexxus-3d-ui`              | componentes, temas, materiais, hooks, utils                     |
| `clexxus-3d-ui/glass-button` | `GlassButton`                                                   |
| `clexxus-3d-ui/glass-switch` | `GlassSwitch`                                                   |
| `clexxus-3d-ui/three`        | `ClexxusCanvas`, `GlassShape`, `ClexxusMaterial`, `useTween3D`… |
| `clexxus-3d-ui/tokens`       | tokens puros (sem React)                                        |
| `clexxus-3d-ui/meta`         | metadados dos componentes                                       |
| `clexxus-3d-ui/styles.css`   | CSS da biblioteca (obrigatório)                                 |
| `clexxus-3d-ui/theme.css`    | integração com Tailwind v4                                      |

## Navegadores

Navegadores evergreen (Chrome/Edge 111+, Safari 16.4+, Firefox 128+). A refração real do Liquid Glass
é exclusiva do Chromium; nos demais, o efeito usa o vidro CSS automaticamente.

## Licença

MIT
