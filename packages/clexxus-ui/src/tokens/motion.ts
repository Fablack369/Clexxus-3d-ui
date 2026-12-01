/** Curva cúbica de Bézier [x1, y1, x2, y2]. */
export type CubicBezier = readonly [number, number, number, number];

/** Durações (ms). No CSS, são multiplicadas por `--cx-motion-scale` (velocidade global). */
export const duration = {
  instant: 80,
  fast: 150,
  base: 240,
  slow: 400,
  slower: 640,
  ambient: 1200,
} as const;

export type DurationToken = keyof typeof duration;

/** Curvas de movimento — fonte única para CSS, Motion e GSAP. */
export const easing = {
  /** Uso geral em transições de estado. */
  standard: [0.4, 0, 0.2, 1],
  /** Entradas: começa rápido, assenta suave (expo out). */
  out: [0.16, 1, 0.3, 1],
  /** Saídas: começa suave, termina rápido. */
  in: [0.7, 0, 0.84, 0],
  /** Movimentos de A→B na tela. */
  inOut: [0.65, 0, 0.35, 1],
  /** Leve ultrapassagem — feedback tátil, toggles. */
  overshoot: [0.34, 1.56, 0.64, 1],
  /** Deslizamento longo e macio — elementos grandes, cenas 3D. */
  glide: [0.22, 1, 0.36, 1],
} as const satisfies Record<string, CubicBezier>;

export type EasingToken = keyof typeof easing;

/** Equivalentes GSAP (eases nativos mais próximos — sem plugin). */
export const gsapEase: Record<EasingToken, string> = {
  standard: 'power2.inOut',
  out: 'expo.out',
  in: 'expo.in',
  inOut: 'power3.inOut',
  overshoot: 'back.out(1.6)',
  glide: 'power4.out',
};

/** Molas para Motion (`transition={spring.snappy}`). */
export const spring = {
  /** Resposta imediata, sem oscilação perceptível — switches, botões. */
  snappy: { type: 'spring', stiffness: 520, damping: 34, mass: 1 },
  /** Padrão para movimentos de layout. */
  smooth: { type: 'spring', stiffness: 300, damping: 30, mass: 1 },
  /** Elástica — uso pontual para encanto. */
  bouncy: { type: 'spring', stiffness: 380, damping: 16, mass: 1 },
  /** Lenta e suave — elementos grandes. */
  gentle: { type: 'spring', stiffness: 160, damping: 22, mass: 1 },
} as const;

export type SpringToken = keyof typeof spring;

/** `[0.4, 0, 0.2, 1]` → `cubic-bezier(0.4, 0, 0.2, 1)` */
export const toCssBezier = (curve: CubicBezier): string => `cubic-bezier(${curve.join(', ')})`;

/** ms → segundos (Motion e GSAP trabalham em segundos). */
export const msToS = (ms: number): number => ms / 1000;

export interface SpringParams {
  stiffness: number;
  damping: number;
  mass: number;
}

export interface CssSpring {
  /** Função `linear(...)` que reproduz a curva da mola (inclui ultrapassagem). */
  easing: string;
  /** Tempo até a mola se acomodar (ms) — use como duração da transição. */
  durationMs: number;
}

/**
 * Converte uma mola física em uma easing CSS `linear()` + duração.
 *
 * Simula o oscilador amortecido (0 → 1, velocidade inicial 0) em passos de 1 ms até
 * a posição e a velocidade se acomodarem, e amostra a trajetória em pontos uniformes.
 * Resultado: a mesma sensação das molas do Motion, só com CSS (sem JavaScript por quadro).
 *
 * @example
 * const { easing, durationMs } = springToLinear(spring.snappy);
 * el.style.transition = `scale ${durationMs}ms ${easing}`;
 */
export function springToLinear(
  { stiffness, damping, mass }: SpringParams,
  { precision = 0.001, maxMs = 3000 }: { precision?: number; maxMs?: number } = {},
): CssSpring {
  const dt = 1 / 1000;
  const trajectory: number[] = [0];
  let x = 0;
  let v = 0;
  for (let ms = 1; ms <= maxMs; ms++) {
    // Euler semi-implícito: estável para os parâmetros de UI.
    const a = (-stiffness * (x - 1) - damping * v) / mass;
    v += a * dt;
    x += v * dt;
    trajectory.push(x);
    if (Math.abs(x - 1) < precision && Math.abs(v) < precision * 10) break;
  }

  const durationMs = trajectory.length - 1;
  // ~1 ponto a cada 8 ms (entre 24 e 64): suave sem inflar o CSS.
  const points = Math.min(64, Math.max(24, Math.round(durationMs / 8)));
  const samples = Array.from({ length: points + 1 }, (_, i) => {
    if (i === 0) return 0;
    if (i === points) return 1;
    return trajectory[Math.round((i / points) * durationMs)]!;
  });

  return {
    easing: `linear(${samples.map((s) => +s.toFixed(4)).join(', ')})`,
    durationMs,
  };
}
