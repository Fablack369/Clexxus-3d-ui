/**
 * Paleta primitiva (hex). Hex é usado em vez de oklch porque os mesmos valores
 * alimentam o three.js (THREE.Color não interpreta oklch).
 *
 * Componentes NÃO devem usar a paleta diretamente — use as cores semânticas do tema.
 */
export const palette = {
  white: '#ffffff',
  black: '#000000',
  neutral: {
    50: '#f4f6fb',
    100: '#e9edf5',
    200: '#d5dbe7',
    300: '#b4bdcf',
    400: '#8a95ab',
    500: '#646f86',
    600: '#4a5368',
    700: '#353c4e',
    800: '#222838',
    900: '#141926',
    950: '#0a0d16',
  },
  azure: {
    100: '#e0f2ff',
    200: '#bfe4ff',
    300: '#8fd3ff',
    400: '#5cbcff',
    500: '#2f9bff',
    600: '#1a7ae6',
    700: '#155fb8',
    800: '#134a8c',
    900: '#0f3563',
  },
  violet: {
    100: '#ede9fe',
    200: '#ddd6fe',
    300: '#c4b5fd',
    400: '#a78bfa',
    500: '#8b5cf6',
    600: '#7c3aed',
    700: '#6d28d9',
    800: '#5b21b6',
    900: '#4c1d95',
  },
  emerald: { 300: '#6ee7b7', 400: '#34d399', 500: '#10b981', 600: '#059669', 700: '#047857' },
  amber: {
    300: '#fcd34d',
    400: '#fbbf24',
    500: '#f59e0b',
    600: '#d97706',
    700: '#b45309',
    800: '#92400e',
  },
  rose: { 300: '#fda4af', 400: '#fb7185', 500: '#f43f5e', 600: '#e11d48', 700: '#be123c' },
} as const;

export type Palette = typeof palette;
