/**
 * Profundidade (px). Usada como translateZ/parallax no DOM e convertida para
 * unidades de mundo no 3D (1 unidade = 100px — ver `pxToWorld`).
 */
export const depth = {
  flat: 0,
  raised: 2,
  floating: 8,
  elevated: 16,
  overlay: 32,
} as const;

export type DepthToken = keyof typeof depth;

/** Perspectiva CSS (px) para inclinações 3D de elementos DOM. */
export const perspective = {
  near: 600,
  base: 1000,
  far: 1600,
} as const;

/** Camadas de empilhamento. */
export const zIndex = {
  base: 0,
  raised: 10,
  dropdown: 1000,
  sticky: 1100,
  overlay: 1300,
  modal: 1400,
  toast: 1500,
  tooltip: 1600,
} as const;

/** Conversão px → unidades de mundo three.js. */
export const PX_PER_WORLD_UNIT = 100;
export const pxToWorld = (px: number): number => px / PX_PER_WORLD_UNIT;
