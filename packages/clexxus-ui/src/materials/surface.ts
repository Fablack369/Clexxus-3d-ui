import type { CssVarName, CssVars } from '../utils/types';

/**
 * Materiais de superfície (camada CSS).
 *
 * Cada material é um conjunto de parâmetros numéricos/cores. O tema define os valores
 * padrão; qualquer componente pode sobrescrevê-los por instância (`materialVars`).
 * As receitas visuais ficam em `styles/materials.css`, aplicadas via
 * `class="cx-surface" data-cx-material="glass|liquid|neumorphic|solid"`.
 */
export type MaterialKind = 'glass' | 'liquid' | 'neumorphic' | 'solid';

export const MATERIAL_KINDS = [
  'glass',
  'liquid',
  'neumorphic',
  'solid',
] as const satisfies readonly MaterialKind[];

/** Glassmorphism clássico: véu translúcido + desfoque do fundo. */
export interface GlassParams {
  /** Cor da tinta do vidro. */
  tint: string;
  /** Opacidade da tinta (0–1). */
  opacity: number;
  /** Desfoque do fundo (px). */
  blur: number;
  /** Saturação do fundo (1 = neutro). */
  saturate: number;
  /** Opacidade da borda luminosa (0–1). */
  borderOpacity: number;
  /** Intensidade do brilho especular (0–1). */
  highlight: number;
  /** Opacidade da sombra projetada (0–1). */
  shadowOpacity: number;
}

/** Liquid Glass: vidro espesso, pouco desfoque, bordas que refratam a luz. */
export interface LiquidParams extends GlassParams {
  /** Força da refração (escala do deslocamento SVG; navegadores Chromium). */
  refraction: number;
  /** Largura da borda lenticular (px). */
  bezel: number;
}

/** Neumorphism: superfície extrudada do próprio fundo, com luz e sombra suaves. */
export interface NeumorphicParams {
  /** Cor base (deve ser igual/próxima ao fundo onde o elemento está). */
  base: string;
  /** Cor do lado iluminado. */
  light: string;
  /** Cor do lado sombreado. */
  dark: string;
  /** Distância das sombras (px). */
  distance: number;
  /** Desfoque das sombras (px). */
  blur: number;
  /** Intensidade (0–1). */
  intensity: number;
}

/** Sólido tátil 3D: corpo colorido com bisel e espessura visível. */
export interface SolidParams {
  /** Cor do corpo. Padrão: cor de destaque do tema. */
  tone?: string;
  /** Espessura visível (px) — afunda ao pressionar. */
  depth: number;
  /** Intensidade do bisel superior (0–1). */
  bevel: number;
  /** Brilho/verniz da superfície (0–1). */
  gloss: number;
}

export interface MaterialParamsMap {
  glass: GlassParams;
  liquid: LiquidParams;
  neumorphic: NeumorphicParams;
  solid: SolidParams;
}

export type MaterialOverrides<K extends MaterialKind> = Partial<MaterialParamsMap[K]>;

type Unit = '' | 'px';
type VarSpec<P> = { [K in keyof P]-?: readonly [CssVarName, Unit] };

const glassSpec = (prefix: 'glass' | 'liquid'): VarSpec<GlassParams> => ({
  tint: [`--cx-${prefix}-tint`, ''],
  opacity: [`--cx-${prefix}-opacity`, ''],
  blur: [`--cx-${prefix}-blur`, 'px'],
  saturate: [`--cx-${prefix}-saturate`, ''],
  borderOpacity: [`--cx-${prefix}-border-opacity`, ''],
  highlight: [`--cx-${prefix}-highlight`, ''],
  shadowOpacity: [`--cx-${prefix}-shadow-opacity`, ''],
});

/** Mapa parâmetro → variável CSS de cada material. Fonte única para tema, gerador e overrides. */
export const MATERIAL_VAR_SPEC: { [K in MaterialKind]: VarSpec<MaterialParamsMap[K]> } = {
  glass: glassSpec('glass'),
  liquid: {
    ...glassSpec('liquid'),
    refraction: ['--cx-liquid-refraction', ''],
    bezel: ['--cx-liquid-bezel', 'px'],
  },
  neumorphic: {
    base: ['--cx-neu-base', ''],
    light: ['--cx-neu-light', ''],
    dark: ['--cx-neu-dark', ''],
    distance: ['--cx-neu-distance', 'px'],
    blur: ['--cx-neu-blur', 'px'],
    intensity: ['--cx-neu-intensity', ''],
  },
  solid: {
    tone: ['--cx-solid-tone', ''],
    depth: ['--cx-solid-depth', 'px'],
    bevel: ['--cx-solid-bevel', ''],
    gloss: ['--cx-solid-gloss', ''],
  },
};

const formatValue = (value: string | number, unit: Unit): string =>
  typeof value === 'number' ? `${+value.toFixed(4)}${unit}` : value;

/**
 * Converte parâmetros de material em variáveis CSS.
 * Use para criar variações por instância:
 * `<div className="cx-surface" data-cx-material="glass" style={materialVars('glass', { blur: 32 })} />`
 */
export function materialVars<K extends MaterialKind>(
  kind: K,
  params: MaterialOverrides<K> | undefined,
): CssVars {
  const out: CssVars = {};
  if (!params) return out;
  const spec = MATERIAL_VAR_SPEC[kind] as Record<string, readonly [CssVarName, Unit]>;
  for (const [key, value] of Object.entries(params)) {
    const entry = spec[key];
    if (entry && (typeof value === 'number' || typeof value === 'string')) {
      out[entry[0]] = formatValue(value, entry[1]);
    }
  }
  return out;
}

/**
 * Direção da luz para um elemento específico (sobrescreve o tema localmente).
 * Inclui as componentes `--cx-light-x/y` já calculadas, pois elas são derivadas no
 * escopo do tema e não recalculam sozinhas quando só o ângulo muda num descendente.
 *
 * @example <div style={lightVars(45)}>…</div>
 */
export function lightVars(angleDeg: number): CssVars {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    '--cx-light-angle': `${angleDeg}deg`,
    '--cx-light-x': `${+Math.sin(rad).toFixed(4)}`,
    '--cx-light-y': `${+(-Math.cos(rad)).toFixed(4)}`,
  };
}
