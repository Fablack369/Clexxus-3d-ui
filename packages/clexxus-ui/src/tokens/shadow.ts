/** Uma camada de sombra. Offsets/blur em px, opacity 0–1 (multiplicada pela força do tema). */
export interface ShadowLayer {
  x?: number;
  y: number;
  blur: number;
  spread?: number;
  opacity: number;
}

/**
 * Elevação (0–5): sombras em camadas (contato + ambiente), mais realistas que uma só.
 * A cor vem de `--cx-shade` e a força de `--cx-shadow-strength` (definidos pelo tema).
 */
export const elevation = {
  0: [],
  1: [
    { y: 1, blur: 2, opacity: 0.18 },
    { y: 2, blur: 6, opacity: 0.1 },
  ],
  2: [
    { y: 2, blur: 4, opacity: 0.16 },
    { y: 8, blur: 20, spread: -4, opacity: 0.2 },
  ],
  3: [
    { y: 4, blur: 8, opacity: 0.14 },
    { y: 16, blur: 40, spread: -8, opacity: 0.28 },
  ],
  4: [
    { y: 8, blur: 16, opacity: 0.14 },
    { y: 28, blur: 64, spread: -12, opacity: 0.34 },
  ],
  5: [
    { y: 12, blur: 24, opacity: 0.16 },
    { y: 40, blur: 96, spread: -16, opacity: 0.42 },
  ],
} as const satisfies Record<number, readonly ShadowLayer[]>;

export type ElevationToken = keyof typeof elevation;

/** Converte camadas em `box-shadow`. A cor e a força são resolvidas no elemento (tema local). */
export function shadowLayersToCss(
  layers: readonly ShadowLayer[],
  color = 'var(--cx-shade)',
  strength = 'var(--cx-shadow-strength, 1)',
): string {
  if (layers.length === 0) return 'none';
  return layers
    .map(({ x = 0, y, blur, spread = 0, opacity }) => {
      const pct = +(opacity * 100).toFixed(2);
      return `${x}px ${y}px ${blur}px ${spread}px color-mix(in srgb, ${color} calc(${pct}% * ${strength}), transparent)`;
    })
    .join(', ');
}

/** Sombras em cenas 3D. */
export const shadow3d = {
  /** Resolução do shadow map por nível de qualidade. */
  mapSize: { low: 512, medium: 1024, high: 2048 },
  /** Sombra de contato (drei ContactShadows) — barata e bonita, preferida a shadow maps. */
  contact: { opacity: 0.45, blur: 2.4, far: 3.5, resolution: 256 },
} as const;
