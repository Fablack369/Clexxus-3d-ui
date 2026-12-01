/** Intensidades de desfoque (px) — usadas em backdrop-filter e filter. */
export const blur = {
  none: 0,
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 40,
  '2xl': 64,
} as const;

export type BlurToken = keyof typeof blur;
