import type { MaterialParamsMap } from '../materials/surface';
import type { LightingParams } from '../tokens/lighting';

export type ThemeScheme = 'dark' | 'light';

/** Cores semânticas — o que os componentes realmente consomem. */
export interface SemanticColors {
  /** Fundo da aplicação. */
  bg: string;
  /** Fundo de superfícies opacas (cartões, menus). */
  bgElevated: string;
  /** Texto principal. */
  fg: string;
  /** Texto secundário. */
  fgMuted: string;
  /** Texto terciário / placeholders. */
  fgSubtle: string;
  /** Bordas e divisores. */
  border: string;
  /** Bordas com mais contraste (hover, inputs). */
  borderStrong: string;
  /** Cor de destaque (ações primárias, estados ativos). */
  accent: string;
  /** Texto/ícones sobre a cor de destaque. */
  accentFg: string;
  /** Destaque secundário (gradientes, rim light). */
  accentSecondary: string;
  /** Anel de foco. */
  focus: string;
  success: string;
  warning: string;
  danger: string;
  /** Cor da luz especular (highlights). */
  highlight: string;
  /** Cor base das sombras. */
  shade: string;
}

export interface ClexxusTheme {
  name: string;
  scheme: ThemeScheme;
  colors: SemanticColors;
  /** Parâmetros padrão de cada material de superfície. */
  materials: MaterialParamsMap;
  lighting: LightingParams;
  /** Intensidade global de reflexos (0–1). */
  reflection: number;
  /** Multiplicador global da opacidade das sombras. */
  shadowStrength: number;
}

/** Temas embutidos. */
export type BuiltInThemeName = 'dark' | 'light';

/** O que o provider aceita: nome embutido, preferência do sistema ou um tema customizado. */
export type ThemeInput = BuiltInThemeName | 'system' | ClexxusTheme;
