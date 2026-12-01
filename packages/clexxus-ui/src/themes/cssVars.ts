import { materialVars, MATERIAL_KINDS } from '../materials/surface';
import type { CssVarName, CssVars } from '../utils/types';
import type { ClexxusTheme, SemanticColors } from './types';

/** Cor semântica → variável CSS. */
export const COLOR_VARS: Record<keyof SemanticColors, CssVarName> = {
  bg: '--cx-bg',
  bgElevated: '--cx-bg-elevated',
  fg: '--cx-fg',
  fgMuted: '--cx-fg-muted',
  fgSubtle: '--cx-fg-subtle',
  border: '--cx-border',
  borderStrong: '--cx-border-strong',
  accent: '--cx-accent',
  accentFg: '--cx-accent-fg',
  accentSecondary: '--cx-accent-2',
  focus: '--cx-focus',
  success: '--cx-success',
  warning: '--cx-warning',
  danger: '--cx-danger',
  highlight: '--cx-highlight',
  shade: '--cx-shade',
};

/**
 * Converte um tema em variáveis CSS `--cx-*`.
 * Usado pelo gerador de CSS (temas embutidos) e pelo provider (temas customizados em runtime).
 */
export function themeToCssVars(theme: ClexxusTheme): CssVars {
  const vars: CssVars = {};

  for (const [key, name] of Object.entries(COLOR_VARS) as [keyof SemanticColors, CssVarName][]) {
    vars[name] = theme.colors[key];
  }

  for (const kind of MATERIAL_KINDS) {
    Object.assign(vars, materialVars(kind, theme.materials[kind]));
  }
  // Sólido sem tom definido herda o destaque do tema.
  vars['--cx-solid-tone'] ??= 'var(--cx-accent)';

  vars['--cx-light-angle'] = `${theme.lighting.angle}deg`;
  vars['--cx-light-intensity'] = String(theme.lighting.intensity);
  vars['--cx-reflection'] = String(theme.reflection);
  vars['--cx-shadow-strength'] = String(theme.shadowStrength);

  return vars;
}
