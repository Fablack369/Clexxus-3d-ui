import { palette } from '../tokens/colors';
import { lightingPresets } from '../tokens/lighting';
import { reflection } from '../tokens/reflection';
import type { ClexxusTheme } from './types';

export const darkTheme: ClexxusTheme = {
  name: 'dark',
  scheme: 'dark',
  colors: {
    bg: '#070a12',
    bgElevated: '#0e1320',
    fg: '#eef2fa',
    fgMuted: '#a9b3c7',
    // Contraste AA (≥ 4,5:1) sobre o fundo e superfícies elevadas.
    fgSubtle: '#808ba1',
    border: '#ffffff1f',
    borderStrong: '#ffffff3d',
    accent: palette.azure[400],
    accentFg: '#04101f',
    accentSecondary: palette.violet[400],
    focus: palette.azure[300],
    success: palette.emerald[400],
    warning: palette.amber[400],
    danger: palette.rose[400],
    highlight: '#ffffff',
    shade: '#000000',
  },
  materials: {
    glass: {
      tint: '#ffffff',
      opacity: 0.08,
      blur: 18,
      saturate: 1.6,
      borderOpacity: 0.18,
      highlight: 0.35,
      shadowOpacity: 0.35,
    },
    liquid: {
      tint: '#ffffff',
      opacity: 0.04,
      blur: 6,
      saturate: 1.9,
      borderOpacity: 0.28,
      highlight: 0.6,
      shadowOpacity: 0.3,
      refraction: 28,
      bezel: 14,
    },
    neumorphic: {
      base: '#121826',
      light: '#222c42',
      dark: '#03050a',
      distance: 6,
      blur: 16,
      intensity: 0.9,
    },
    solid: {
      depth: 4,
      bevel: 0.45,
      gloss: 0.3,
    },
  },
  lighting: lightingPresets.studio,
  reflection: reflection.medium,
  shadowStrength: 1.4,
};
