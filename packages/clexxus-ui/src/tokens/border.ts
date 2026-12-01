/** Espessuras de borda (px). `hairline` fica nítido em telas de alta densidade. */
export const borderWidth = {
  none: 0,
  hairline: 0.5,
  thin: 1,
  medium: 1.5,
  thick: 2,
} as const;

export type BorderWidthToken = keyof typeof borderWidth;
