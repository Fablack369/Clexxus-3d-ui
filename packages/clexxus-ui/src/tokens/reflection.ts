/**
 * Intensidade de reflexos (0–1).
 * - CSS: opacidade do brilho especular (highlight) das superfícies.
 * - 3D: `envMapIntensity` / `clearcoat` dos materiais físicos.
 */
export const reflection = {
  none: 0,
  subtle: 0.25,
  medium: 0.5,
  strong: 0.8,
  mirror: 1,
} as const;

export type ReflectionToken = keyof typeof reflection;
