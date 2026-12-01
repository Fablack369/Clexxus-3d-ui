import { palette } from '../tokens/colors';
import { lightingPresets } from '../tokens/lighting';
import { reflection } from '../tokens/reflection';
import type { ClexxusTheme } from './types';

export const lightTheme: ClexxusTheme = {
  name: 'light',
  scheme: 'light',
  colors: {
    bg: '#e9edf5',
    bgElevated: '#ffffff',
    fg: '#0e1320',
    fgMuted: '#4a5368',
    fgSubtle: '#8a95ab',
    border: '#0e13201a',
    borderStrong: '#0e132038',
    accent: palette.azure[600],
    accentFg: '#ffffff',
    accentSecondary: palette.violet[600],
    focus: palette.azure[500],
    success: palette.emerald[600],
    warning: palette.amber[600],
    danger: palette.rose[600],
    highlight: '#ffffff',
    shade: '#1b2440',
  },
  materials: {
    glass: {
      tint: '#ffffff',
      opacity: 0.42,
      blur: 18,
      saturate: 1.8,
      borderOpacity: 0.7,
      highlight: 0.9,
      shadowOpacity: 0.14,
    },
    liquid: {
      tint: '#ffffff',
      opacity: 0.18,
      blur: 4,
      saturate: 2,
      borderOpacity: 0.8,
      highlight: 1,
      shadowOpacity: 0.12,
      refraction: 28,
      bezel: 14,
    },
    neumorphic: {
      base: '#e9edf5',
      light: '#ffffff',
      dark: '#b8c1d3',
      distance: 6,
      blur: 14,
      intensity: 0.95,
    },
    solid: {
      depth: 4,
      bevel: 0.6,
      gloss: 0.35,
    },
  },
  lighting: lightingPresets.soft,
  reflection: reflection.medium,
  shadowStrength: 0.6,
};
