# Design Tokens

Fonte única de verdade em TypeScript → CSS, Tailwind, Motion, GSAP e three.js.

```
src/tokens/*.ts    escalas primitivas (independentes de tema)
src/themes/*.ts    valores semânticos por tema (cores, materiais, iluminação, reflexo)
scripts/build-tokens.ts  →  src/styles/generated/tokens.css           (variáveis --cx-*)
                         →  src/styles/generated/tailwind-theme.css   (publicado como theme.css)
```

Os arquivos em `generated/` são versionados e **nunca editados à mão**. Um teste
(`scripts/tokens-css.test.ts`) falha se estiverem dessincronizados — rode `pnpm tokens`.

## Tokens primitivos (`clexxus-3d-ui/tokens`)

| Arquivo           | Token                                                        | CSS                                                                               | Tailwind (lib)                         |
| ----------------- | ------------------------------------------------------------ | --------------------------------------------------------------------------------- | -------------------------------------- |
| `colors.ts`       | `palette`                                                    | `--cx-color-{hue}-{step}`                                                         | `cx:bg-azure-400`                      |
| `radius.ts`       | `radius`                                                     | `--cx-radius-{xs…full}`                                                           | `cx:rounded-lg`                        |
| `border.ts`       | `borderWidth`                                                | `--cx-border-width-{…}`                                                           | —                                      |
| `blur.ts`         | `blur`                                                       | `--cx-blur-{xs…2xl}`                                                              | `cx:backdrop-blur-md`                  |
| `transparency.ts` | `transparency`                                               | `--cx-alpha-{faint…opaque}`                                                       | —                                      |
| `reflection.ts`   | `reflection`                                                 | (tema) `--cx-reflection`                                                          | —                                      |
| `shadow.ts`       | `elevation`, `shadow3d`                                      | `--cx-elevation-{0…5}`                                                            | `cx:shadow-3`                          |
| `depth.ts`        | `depth`, `perspective`, `zIndex`                             | `--cx-depth-*`, `--cx-perspective-*`, `--cx-z-*`                                  | —                                      |
| `motion.ts`       | `duration`, `easing`, `gsapEase`, `spring`, `springToLinear` | `--cx-duration-*`, `--cx-ease-*`, `--cx-spring-*(-duration)`, `--cx-motion-scale` | `cx:ease-out`, `cx:ease-spring-snappy` |
| `lighting.ts`     | `lightingPresets`                                            | (tema) `--cx-light-angle`, `--cx-light-x/y`                                       | —                                      |
| `typography.ts`   | `fontFamily`, `fontWeight`, `letterSpacing`                  | `--cx-font-sans/mono`                                                             | `cx:font-sans`                         |

## Tokens de tema (`ClexxusTheme`)

| Grupo                  | Variáveis                                                                                                                                                                                                       |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `colors`               | `--cx-bg`, `--cx-bg-elevated`, `--cx-fg(-muted/-subtle)`, `--cx-border(-strong)`, `--cx-accent`, `--cx-accent-fg`, `--cx-accent-2`, `--cx-focus`, `--cx-success/warning/danger`, `--cx-highlight`, `--cx-shade` |
| `materials.glass`      | `--cx-glass-{tint,opacity,blur,saturate,border-opacity,highlight,shadow-opacity}`                                                                                                                               |
| `materials.liquid`     | `--cx-liquid-*` (idem) + `--cx-liquid-{refraction,bezel}`                                                                                                                                                       |
| `materials.neumorphic` | `--cx-neu-{base,light,dark,distance,blur,intensity}`                                                                                                                                                            |
| `materials.solid`      | `--cx-solid-{tone,depth,bevel,gloss}`                                                                                                                                                                           |
| `lighting`             | `--cx-light-angle`, `--cx-light-intensity` (+ dados 3D: key, rim, ambient)                                                                                                                                      |
| `reflection`           | `--cx-reflection`                                                                                                                                                                                               |
| `shadowStrength`       | `--cx-shadow-strength`                                                                                                                                                                                          |

## Molas em CSS (`linear()`)

Cada mola de `spring` (`snappy`, `smooth`, `bouncy`, `gentle`) é simulada no gerador e convertida em
uma easing `linear()` + tempo de acomodação:

```css
transition: scale calc(var(--cx-spring-snappy-duration) * var(--cx-motion-scale, 1))
  var(--cx-spring-snappy);
```

Navegadores sem `linear()` recebem uma `cubic-bezier` equivalente (via `@supports`). Em JS,
`springToLinear(spring.snappy)` devolve `{ easing, durationMs }`. Os mesmos objetos `spring.*`
continuam servindo ao Motion, se o seu app o usar.

## Direção da luz local

`--cx-light-x/y` são derivados no escopo do tema. Para mudar a luz só num trecho da página use
`lightVars(ângulo)`, que define o ângulo **e** as componentes já calculadas.

## Regras

1. Componentes consomem **somente** tokens semânticos/materiais (`--cx-accent`, `--cx-surface-*`), nunca a paleta.
2. Durações no CSS sempre multiplicadas: `calc(var(--cx-duration-fast) * var(--cx-motion-scale, 1))`.
3. Valores que dependem de outros (ex.: `--cx-elevation-*` usa `--cx-shade`) são redeclarados em
   `:root, [data-cx-theme]` para recalcularem dentro de temas aninhados.
4. Cores em hex (o three.js não interpreta `oklch`).

## Adicionar um token

1. Edite/crie o arquivo em `src/tokens/` (ou o tipo em `src/themes/types.ts` + `dark.ts`/`light.ts`).
2. Se precisar de CSS, inclua no gerador `scripts/tokens-css.ts`.
3. `pnpm tokens && pnpm test`.
