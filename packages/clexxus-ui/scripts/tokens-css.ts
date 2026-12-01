/**
 * Gera o CSS de tokens a partir da fonte única em TypeScript.
 * Funções puras — usadas pelo script build-tokens.ts e pelo teste de sincronia.
 */
import { blur } from '../src/tokens/blur';
import { borderWidth } from '../src/tokens/border';
import { palette } from '../src/tokens/colors';
import { depth, perspective, zIndex } from '../src/tokens/depth';
import { duration, easing, spring, springToLinear, toCssBezier } from '../src/tokens/motion';
import { radius } from '../src/tokens/radius';
import { elevation, shadowLayersToCss } from '../src/tokens/shadow';
import { transparency } from '../src/tokens/transparency';
import { fontFamily } from '../src/tokens/typography';
import { COLOR_VARS, themeToCssVars } from '../src/themes/cssVars';
import { darkTheme } from '../src/themes/dark';
import { lightTheme } from '../src/themes/light';

const HEADER = `/*
 * ⚠️  ARQUIVO GERADO — não edite manualmente.
 * Fonte: src/tokens/*.ts e src/themes/*.ts · Gerador: scripts/build-tokens.ts (pnpm tokens)
 */`;

const kebab = (s: string) => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
const px = (n: number) => (n === 0 ? '0px' : `${n}px`);
const decl = (name: string, value: string | number, indent = '  ') => `${indent}${name}: ${value};`;
const block = (selector: string, lines: string[], indent = '  ') =>
  `${indent}${selector} {\n${lines.map((l) => indent + l).join('\n')}\n${indent}}`;

const ELEVATION_LEVELS = Object.keys(elevation) as unknown as (keyof typeof elevation)[];

/** Escalas independentes de tema → `@theme static` do Tailwind (emitidas como --cx-*). */
function tailwindStaticTheme(): string {
  const lines: string[] = [];
  lines.push(decl('--color-*', 'initial'));
  lines.push(decl('--color-white', palette.white), decl('--color-black', palette.black));
  for (const [hue, scale] of Object.entries(palette)) {
    if (typeof scale === 'string') continue;
    for (const [step, value] of Object.entries(scale))
      lines.push(decl(`--color-${hue}-${step}`, value));
  }
  lines.push(decl('--radius-*', 'initial'));
  for (const [k, v] of Object.entries(radius)) lines.push(decl(`--radius-${k}`, px(v)));
  lines.push(decl('--blur-*', 'initial'));
  for (const [k, v] of Object.entries(blur)) lines.push(decl(`--blur-${k}`, px(v)));
  lines.push(decl('--ease-*', 'initial'));
  for (const [k, v] of Object.entries(easing))
    lines.push(decl(`--ease-${kebab(k)}`, toCssBezier(v)));
  lines.push(decl('--font-sans', fontFamily.sans), decl('--font-mono', fontFamily.mono));
  return `@theme static {\n${lines.join('\n')}\n}`;
}

/** Valores semânticos (dependentes de tema) → utilities referenciam a variável em runtime. */
function tailwindInlineTheme(): string {
  const lines: string[] = [];
  for (const name of Object.values(COLOR_VARS)) {
    lines.push(decl(`--color-${name.replace('--cx-', '')}`, `var(${name})`));
  }
  lines.push(decl('--shadow-*', 'initial'));
  for (const level of ELEVATION_LEVELS)
    lines.push(decl(`--shadow-${level}`, `var(--cx-elevation-${level})`));
  for (const k of Object.keys(spring))
    lines.push(decl(`--ease-spring-${k}`, `var(--cx-spring-${k})`));
  return `@theme inline {\n${lines.join('\n')}\n}`;
}

function staticVars(): string[] {
  const lines: string[] = [];
  lines.push(decl('--cx-motion-scale', 1, ''));
  for (const [k, v] of Object.entries(duration))
    lines.push(decl(`--cx-duration-${k}`, `${v}ms`, ''));
  // Molas físicas como easing CSS linear() + tempo de acomodação.
  for (const [k, s] of Object.entries(spring)) {
    const { easing: curve, durationMs } = springToLinear(s);
    lines.push(
      decl(`--cx-spring-${k}`, curve, ''),
      decl(`--cx-spring-${k}-duration`, `${durationMs}ms`, ''),
    );
  }
  for (const [k, v] of Object.entries(depth)) lines.push(decl(`--cx-depth-${k}`, px(v), ''));
  for (const [k, v] of Object.entries(perspective))
    lines.push(decl(`--cx-perspective-${k}`, px(v), ''));
  for (const [k, v] of Object.entries(borderWidth))
    lines.push(decl(`--cx-border-width-${k}`, px(v), ''));
  for (const [k, v] of Object.entries(transparency)) lines.push(decl(`--cx-alpha-${k}`, v, ''));
  for (const [k, v] of Object.entries(zIndex)) lines.push(decl(`--cx-z-${k}`, v, ''));
  return lines;
}

/** Variáveis derivadas — redeclaradas em cada escopo de tema para recalcular com os valores locais. */
function derivedVars(): string[] {
  const lines: string[] = [
    decl('--cx-light-x', 'sin(var(--cx-light-angle))', ''),
    decl('--cx-light-y', 'calc(cos(var(--cx-light-angle)) * -1)', ''),
  ];
  for (const level of ELEVATION_LEVELS) {
    lines.push(decl(`--cx-elevation-${level}`, shadowLayersToCss(elevation[level]), ''));
  }
  return lines;
}

const themeVars = (theme: typeof darkTheme) =>
  Object.entries(themeToCssVars(theme)).map(([k, v]) => decl(k, v as string, ''));

export function generateTokensCss(): string {
  const layer = [
    block(':root', staticVars()),
    block(":root,\n  [data-cx-theme='dark']", themeVars(darkTheme)),
    block("[data-cx-theme='light']", themeVars(lightTheme)),
    block("[data-cx-theme='dark']", [decl('color-scheme', 'dark', '')]),
    block("[data-cx-theme='light']", [decl('color-scheme', 'light', '')]),
    block(':root,\n  [data-cx-theme]', derivedVars()),
    // Navegadores sem linear(): curva com ultrapassagem equivalente.
    `  @supports not (transition-timing-function: linear(0, 1)) {\n${block(
      ':root',
      Object.keys(spring).map((k) =>
        decl(
          `--cx-spring-${k}`,
          k === 'bouncy' || k === 'snappy' ? 'var(--cx-ease-overshoot)' : 'var(--cx-ease-out)',
          '',
        ),
      ),
      '    ',
    )}\n  }`,
    `  @media (prefers-reduced-motion: reduce) {\n${block(':root', [decl('--cx-motion-scale', 0, '')], '    ')}\n  }`,
  ].join('\n\n');

  return [
    HEADER,
    tailwindStaticTheme(),
    tailwindInlineTheme(),
    `@layer theme {\n${layer}\n}`,
    '',
  ].join('\n\n');
}

/** `clexxus-3d-ui/theme.css` — integração opcional com o Tailwind v4 do projeto consumidor. */
export function generateTailwindThemeCss(): string {
  const lines: string[] = [];
  for (const name of Object.values(COLOR_VARS)) {
    lines.push(decl(`--color-cx-${name.replace('--cx-', '')}`, `var(${name})`));
  }
  for (const [hue, scale] of Object.entries(palette)) {
    if (typeof scale === 'string') continue;
    for (const step of Object.keys(scale)) {
      lines.push(decl(`--color-cx-${hue}-${step}`, `var(--cx-color-${hue}-${step})`));
    }
  }
  for (const k of Object.keys(radius))
    lines.push(decl(`--radius-cx-${k}`, `var(--cx-radius-${k})`));
  for (const k of Object.keys(blur)) lines.push(decl(`--blur-cx-${k}`, `var(--cx-blur-${k})`));
  for (const level of ELEVATION_LEVELS)
    lines.push(decl(`--shadow-cx-${level}`, `var(--cx-elevation-${level})`));
  for (const k of Object.keys(easing))
    lines.push(decl(`--ease-cx-${kebab(k)}`, `var(--cx-ease-${kebab(k)})`));
  for (const k of Object.keys(spring))
    lines.push(decl(`--ease-cx-spring-${k}`, `var(--cx-spring-${k})`));

  const usage = `/*
 * Uso (Tailwind v4 do seu projeto):
 *   @import 'tailwindcss';
 *   @import 'clexxus-3d-ui/theme.css';
 * e importe 'clexxus-3d-ui/styles.css' na aplicação.
 * Classes disponíveis: bg-cx-accent, text-cx-fg-muted, rounded-cx-lg, shadow-cx-3, ease-cx-out...
 */`;
  return [HEADER, usage, `@theme inline {\n${lines.join('\n')}\n}`, ''].join('\n\n');
}

export const GENERATED_FILES = {
  tokens: 'src/styles/generated/tokens.css',
  tailwindTheme: 'src/styles/generated/tailwind-theme.css',
} as const;
