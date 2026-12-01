/** Escala de transparência (0–1) — opacidade de tintas, véus e superfícies. */
export const transparency = {
  clear: 0,
  faint: 0.04,
  subtle: 0.08,
  soft: 0.14,
  medium: 0.24,
  strong: 0.4,
  dense: 0.72,
  opaque: 1,
} as const;

export type TransparencyToken = keyof typeof transparency;
