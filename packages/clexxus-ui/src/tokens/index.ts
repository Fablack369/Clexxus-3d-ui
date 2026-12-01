/**
 * Design tokens primitivos — `import { tokens } from 'clexxus-3d-ui/tokens'`.
 *
 * Sem React e sem CSS: podem ser usados em qualquer ambiente (3D, Node, scripts).
 * Valores dependentes de tema (cores semânticas, materiais, luz) ficam em `themes/`.
 */
import { blur } from './blur';
import { borderWidth } from './border';
import { palette } from './colors';
import { depth, perspective, zIndex } from './depth';
import { lightingPresets } from './lighting';
import { duration, easing, gsapEase, spring } from './motion';
import { radius } from './radius';
import { reflection } from './reflection';
import { elevation, shadow3d } from './shadow';
import { transparency } from './transparency';
import { fontFamily, fontWeight, letterSpacing } from './typography';

export * from './blur';
export * from './border';
export * from './colors';
export * from './depth';
export * from './lighting';
export * from './motion';
export * from './radius';
export * from './reflection';
export * from './shadow';
export * from './transparency';
export * from './typography';

export const tokens = {
  palette,
  radius,
  borderWidth,
  blur,
  transparency,
  reflection,
  elevation,
  shadow3d,
  depth,
  perspective,
  zIndex,
  duration,
  easing,
  gsapEase,
  spring,
  lighting: lightingPresets,
  fontFamily,
  fontWeight,
  letterSpacing,
} as const;

export type Tokens = typeof tokens;
